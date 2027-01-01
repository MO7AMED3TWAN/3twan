import { config } from './config.js'
import { routes } from './knowledge.js'
export const apiKey = process.env.GEMINI_API_KEY || process.env.Gemini_API_Key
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
export function voiceRetrySeconds() {
  return Math.max(0, Math.ceil((deadlines.voice - Date.now()) / 1000))
}
const calls = { chat: [] as number[], voice: [] as number[] }
export class Failure extends Error {
  status: number
  delay: number
  constructor(status: number, code: string, delay = 0) {
    super(code)
    this.status = status
    this.delay = delay
  }
}
function safeCode(s: string | undefined) {
  return s && /^[A-Z_]{2,64}$/.test(s) ? s : 'UPSTREAM'
}
// Best effort per warm instance. Google enforces project-wide quotas.
export function gemini(
  kind: 'chat',
  payload: object,
  id: string,
): Promise<ReturnType<typeof parseReply>>
export function gemini(
  kind: 'voice',
  payload: object,
  id: string,
): Promise<{ audio: string }>
export async function gemini(
  kind: 'chat' | 'voice',
  payload: object,
  id: string,
) {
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
    return parseReply(raw)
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

export function parseReply(raw: string) {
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
    evidence: typeof result.evidence === 'string' ? result.evidence : '',
    transcript:
      typeof result.transcript === 'string'
        ? result.transcript.slice(0, 700)
        : '',
    target: routes.has(result.target) ? result.target : '',
  }
}
