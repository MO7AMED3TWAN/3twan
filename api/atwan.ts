const apiKey = process.env.GEMINI_API_KEY || process.env.Gemini_API_Key
import { randomUUID } from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { allowed, config } from '../server/config.js'
import { instructions, routes } from '../server/knowledge.js'

type Req = IncomingMessage & { body?: unknown }
type Part = { type: string; text?: string; data?: string }
type Result = {
  steps?: { type: string; content?: Part[] }[]
  outputs?: Part[]
  error?: {
    status?: string
    details?: { retryDelay?: string; reason?: string }[]
  }
}
const deadlines = { chat: 0, voice: 0 }
const calls = { chat: [] as number[], voice: [] as number[] }
class Failure extends Error {
  constructor(
    public status: number,
    code: string,
    public delay = 0,
  ) {
    super(code)
  }
}
function safeCode(s: string | undefined) {
  return s && /^[A-Z_]{2,64}$/.test(s) ? s : 'UPSTREAM'
}
// Best effort per warm instance. Google enforces project-wide quotas.
async function gemini(kind: 'chat' | 'voice', payload: object, id: string) {
  const model = config[kind],
    now = Date.now()
  const times = calls[kind]
  while (times.length && times[0] <= now - 60000) times.shift()
  const wait = Math.ceil(
    (Math.max(
      deadlines[kind],
      times.length >= config.rpm ? times[0] + 60000 : 0,
    ) -
      now) /
      1000,
  )
  try {
    if (wait > 0) throw new Failure(429, 'LOCAL_COOLDOWN', wait)
    times.push(now)
    const res = await fetch(config.endpoint, {
      method: 'POST',
      signal: AbortSignal.timeout(config.timeout),
      headers: {
        'x-goog-api-key': apiKey!,
        'Content-Type': 'application/json',
        'Api-Revision': '2026-05-20',
      },
      body: JSON.stringify({ model, store: false, ...payload }),
    })
    const data = (await res.json().catch(() => ({}))) as Result
    if (!res.ok || data.error) {
      const details = data.error?.details || []
      const retry =
        Number(res.headers.get('retry-after')) ||
        parseFloat(details.find((d) => d.retryDelay)?.retryDelay || '') ||
        60
      const delay =
        res.status === 429
          ? Math.min(86400, Math.max(1, Math.ceil(retry)))
          : res.status >= 500
            ? 15
            : 60
      deadlines[kind] = Date.now() + delay * 1000
      throw new Failure(
        res.status,
        safeCode(details.find((d) => d.reason)?.reason || data.error?.status),
        delay,
      )
    }
    const parts =
      data.steps
        ?.filter((s) => s.type === 'model_output')
        .flatMap((s) => s.content || []) ||
      data.outputs ||
      []
    if (kind === 'voice') {
      const audio = parts.find((p) => p.type === 'audio')?.data
      if (!audio || audio.length > 3500000)
        throw new Failure(502, 'INVALID_AUDIO')
      return { audio }
    }
    const raw = parts
      .filter((p) => p.type === 'text')
      .map((p) => p.text)
      .join('')
      .trim()
      .replace(/^\x60{3}(?:json)?\s*|\s*\x60{3}$/g, '')
    let result
    try {
      result = JSON.parse(raw)
    } catch {
      throw new Failure(502, 'INVALID_JSON')
    }
    if (
      !result ||
      typeof result.answer !== 'string' ||
      !result.answer.trim() ||
      result.answer.length > 900
    )
      throw new Failure(502, 'EMPTY_OR_LONG_ANSWER')
    return {
      answer: result.answer.trim(),
      transcript:
        typeof result.transcript === 'string'
          ? result.transcript.slice(0, 700)
          : '',
      target: routes.has(result.target) ? result.target : '',
    }
  } catch (e) {
    const error =
      e instanceof Failure
        ? e
        : new Failure(
            503,
            e instanceof Error && e.name === 'TimeoutError'
              ? 'TIMEOUT'
              : 'CONNECTION',
            15,
          )
    console.warn(
      JSON.stringify({
        event: 'atwan.error',
        id,
        kind,
        model,
        status: error.status,
        code: error.message,
        retryAfter: error.delay,
      }),
    )
    throw error
  }
}
export default async function handler(req: Req, res: ServerResponse) {
  const id = randomUUID().slice(0, 8)
  res.setHeader('Cache-Control', 'private, no-store')
  res.setHeader('Content-Type', 'application/json')
  function end(status: number, data: object) {
    res.statusCode = status
    res.end(JSON.stringify(data))
  }
  const country = String(req.headers['x-vercel-ip-country'] || '')
  const enabled = !!apiKey && allowed(country)
  if (req.method === 'GET') return end(200, { enabled })
  if (req.method !== 'POST') return end(405, { error: 'METHOD' })
  if (
    !req.headers.origin ||
    req.headers.origin !== 'https://' + req.headers.host ||
    !req.headers['content-type']?.startsWith('application/json')
  )
    return end(403, { error: 'ORIGIN' })
  if (!enabled) {
    if (!apiKey)
      console.warn(
        JSON.stringify({ event: 'atwan.error', id, code: 'KEY_MISSING' }),
      )
    return end(503, { error: 'LOCAL_ONLY', id })
  }
  if (Number(req.headers['content-length']) > 1500000)
    return end(413, { error: 'SIZE' })
  const b = req.body
  if (!b || typeof b !== 'object') return end(400, { error: 'INPUT' })
  const { question, audio, history, voice, consent } = b as Record<
    string,
    unknown
  >
  if (
    consent !== true ||
    typeof question !== 'string' ||
    question.length > 700 ||
    (!question.trim() && !audio) ||
    !Array.isArray(history) ||
    history.length > 3 ||
    history.some((h) => typeof h !== 'string' || h.length > 1700)
  )
    return end(400, { error: 'INPUT' })
  if (
    audio !== undefined &&
    (typeof audio !== 'string' ||
      question ||
      audio.length > 1400000 ||
      !/^UklGR[A-Za-z0-9+/]+=*$/.test(audio))
  )
    return end(400, { error: 'AUDIO' })
  const input: object[] = [
    {
      type: 'text',
      text: JSON.stringify({
        history,
        question: audio
          ? 'Transcribe and answer the recorded question.'
          : question,
      }),
    },
  ]
  if (audio) input.push({ type: 'audio', mime_type: 'audio/wav', data: audio })
  res.setHeader('Content-Type', 'application/x-ndjson')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  try {
    const reply = await gemini(
      'chat',
      {
        input,
        system_instruction: instructions(question),
        generation_config: { max_output_tokens: 500 },
      },
      id,
    )
    if (!reply.answer || (audio && !reply.transcript))
      return end(422, { error: 'UNCLEAR', id })
    res.write(JSON.stringify({ ...reply, id }) + '\n')
    if (voice === true && !res.destroyed) {
      const clip = await gemini(
        'voice',
        {
          input: reply.answer,
          response_format: { type: 'audio' },
          generation_config: { speech_config: [{ voice: config.speaker }] },
        },
        id,
      )
      res.write(JSON.stringify(clip) + '\n')
    }
    res.end()
  } catch (e) {
    const err = e instanceof Failure ? e : new Failure(502, 'FAILED')
    if (!res.headersSent) {
      res.statusCode = err.status === 429 ? 429 : 502
      if (err.delay) res.setHeader('Retry-After', err.delay)
    }
    res.end(
      JSON.stringify({
        id,
        error: err.status === 429 ? 'LIMIT' : 'UNAVAILABLE',
        retryAfter: err.delay,
      }) + '\n',
    )
  }
}
