import { transcriptionModel, config } from './config.js'
import { Failure } from './gemini.js'
let cooldown = 0
const queue: number[] = []
const kind = 'stt'

async function request(
  token: string,
  body: FormData,
  id: string,
) {
  const now = Date.now()
  while (queue.length && queue[0] <= now - 60000) queue.shift()
  const wait = Math.ceil(
    (Math.max(
      cooldown,
      queue.length >= config.rpm ? queue[0] + 60000 : 0,
    ) -
      now) /
      1000,
  )
  if (wait > 0) throw new Failure(429, 'AUDIO_COOLDOWN', wait)
  queue.push(now)
  try {
    const res = await fetch(
      'https://api.groq.com/openai/v1/audio/transcriptions',
      {
        method: 'POST',
        redirect: 'error',
        signal: AbortSignal.timeout(9000),
        headers: {
          Authorization: 'Bearer ' + token,
        },
        body,
      },
    )
    if (!res.ok) {
      const delay = Math.min(
        86400,
        Math.max(
          1,
          Math.ceil(
            Number(res.headers.get('retry-after')) ||
              (res.status === 429 ? 60 : 15),
          ),
        ),
      )
      const code = (await res.json().catch(() => null))?.error?.code
      throw new Failure(
        res.status,
        typeof code === 'string' && /^[a-z_]{2,65}$/i.test(code)
          ? code
          : 'GROQ_AUDIO',
        delay,
      )
    }
    console.info(
      JSON.stringify({
        event: 'atwan.audio',
        provider: 'groq',
        id,
        kind,
        status: res.status,
      }),
    )
    return res
  } catch (e) {
    const err = e instanceof Failure ? e : new Failure(503, 'AUDIO_NETWORK', 10)
    if (err.status !== 400) cooldown = Date.now() + err.delay * 1000
    console.warn(
      JSON.stringify({
        event: 'atwan.error',
        provider: 'groq',
        id,
        kind,
        status: err.status,
        code: err.message,
        retryAfter: err.delay,
      }),
    )
    throw err
  }
}

export async function transcribe(token: string, data: string, id: string) {
  const bytes = Buffer.from(data, 'base64')
  if (
    bytes.length < 44 ||
    bytes.toString('ascii', 0, 4) !== 'RIFF' ||
    bytes.toString('ascii', 8, 12) !== 'WAVE' ||
    bytes.readUInt32LE(24) !== 16000 ||
    bytes.readUInt16LE(22) !== 1 ||
    bytes.readUInt16LE(34) !== 16 ||
    bytes.length > 960044
  )
    throw new Failure(400, 'AUDIO')
  const form = new FormData()
  form.set('model', transcriptionModel)
  form.set(
    'file',
    new Blob([new Uint8Array(bytes)], { type: 'audio/wav' }),
    'turn.wav',
  )
  form.set('response_format', 'verbose_json')
  const result = await (await request(token, form, id)).json()
  if (
    result.segments?.length &&
    result.segments.every(
      (s: { no_speech_prob: number }) => s.no_speech_prob > 0.8,
    )
  )
    return ''
  return typeof result.text === 'string' ? result.text.trim().slice(0, 700) : ''
}
