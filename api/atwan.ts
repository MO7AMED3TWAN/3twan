import { apiKey, gemini, Failure, voiceRetrySeconds } from '../server/gemini.js'
import { randomUUID } from 'node:crypto'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { allowed } from '../server/config.js'
import { standardReply, isBusiness, languageOf } from '../src/conversation.js'
import { speechPayload } from '../server/speech.js'
import { instructions, vettedReply } from '../server/knowledge.js'

// Only fixed public replies can enter this bounded, per-instance cache.
// Never cache visitor recordings, transcripts or free-form generated replies.
const clips = new Map<string, Promise<{ audio: string }>>()
function renderVoice(
  text: string,
  lang: 'en' | 'ar',
  id: string,
  fixed: boolean,
) {
  const key = lang + ':' + text
  const hit = fixed && clips.get(key)
  if (hit) return hit
  const job = gemini('voice', speechPayload(text, lang), id).then((clip) => {
    if (!clip.audio) throw new Failure(502, 'INVALID_AUDIO')
    return { audio: clip.audio }
  })
  if (fixed) {
    if (clips.size >= 12) clips.delete(clips.keys().next().value!)
    clips.set(key, job)
    void job.catch(() => {
      if (clips.get(key) === job) clips.delete(key)
    })
  }
  return job
}

type Req = IncomingMessage & { body?: unknown }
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
  if (req.method === 'GET')
    return end(200, {
      enabled,
      regional: !allowed(country),
      voiceRetry: enabled ? voiceRetrySeconds() : 0,
    })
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
  const { question, audio, history, voice, consent, offeredContact } =
    b as Record<string, unknown>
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
    const context = {
      voice: voice === true,
      previousAnswers: history.map((h) => h.split(' → ')[1] || ''),
      recent: history.map((h) => h.split(' → ')[0]),
      offered: offeredContact === true,
    }
    const previousLead = context.recent.some(isBusiness)
    const followUp = previousLead && offeredContact !== true
    const fixed = audio
      ? undefined
      : standardReply(
          question,
          languageOf(question) === 'ar',
          followUp,
          context,
        )
    const result = fixed
      ? undefined
      : await gemini(
          'chat',
          {
            input,
            system_instruction: instructions(
              question,
              audio ? undefined : languageOf(question),
            ),
            generation_config: { max_output_tokens: 500 },
          },
          id,
        )
    const transcript = audio ? result?.transcript?.trim() || '' : ''
    if (audio && !transcript) return end(422, { error: 'UNCLEAR', id })
    const current = question || transcript
    const preset =
      fixed ||
      (audio
        ? standardReply(
            current,
            languageOf(current) === 'ar',
            followUp,
            context,
          )
        : undefined)
    const reply =
      preset ||
      (result?.answer
        ? vettedReply(
            current,
            {
              answer: result.answer,
              target: result.target,
              evidence: result.evidence,
            },
            followUp,
            context,
          )
        : null)
    if (!reply) return end(502, { error: 'UNAVAILABLE', id })
    res.write(JSON.stringify({ ...reply, transcript, id }) + '\n')
    if (voice === true && !res.destroyed) {
      const clip = await renderVoice(
        reply.answer,
        languageOf(current),
        id,
        !!preset,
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
