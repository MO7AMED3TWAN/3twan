import { backupAudio, config } from './config.js'
import { Failure, gemini, voiceRetrySeconds } from './gemini.js'
import { speechPayload } from './speech.js'
import type { Language } from '../src/conversation.js'

const cooldown = { stt: 0, ar: 0, en: 0 }
const calls = { stt: [] as number[], ar: [] as number[], en: [] as number[] }

async function request(
  token: string,
  kind: keyof typeof cooldown,
  body: string | FormData,
  id: string,
) {
  const now = Date.now()
  const queue = calls[kind]
  while (queue.length && queue[0] <= now - 60000) queue.shift()
  const wait = Math.ceil(
    (Math.max(
      cooldown[kind],
      queue.length >= config.rpm ? queue[0] + 60000 : 0,
    ) -
      now) /
      1000,
  )
  if (wait > 0) throw new Failure(429, 'AUDIO_COOLDOWN', wait)
  queue.push(now)
  try {
    const res = await fetch(
      'https://api.groq.com/openai/v1/audio/' +
        (kind === 'stt' ? 'transcriptions' : 'speech'),
      {
        method: 'POST',
        redirect: 'error',
        signal: AbortSignal.timeout(9000),
        headers: {
          Authorization: 'Bearer ' + token,
          ...(typeof body === 'string'
            ? { 'Content-Type': 'application/json' }
            : {}),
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
    if (err.status !== 400) cooldown[kind] = Date.now() + err.delay * 1000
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
  form.set('model', backupAudio.stt)
  form.set(
    'file',
    new Blob([new Uint8Array(bytes)], { type: 'audio/wav' }),
    'turn.wav',
  )
  form.set('response_format', 'verbose_json')
  const result = await (await request(token, 'stt', form, id)).json()
  if (
    result.segments?.length &&
    result.segments.every(
      (s: { no_speech_prob: number }) => s.no_speech_prob > 0.8,
    )
  )
    return ''
  return typeof result.text === 'string' ? result.text.trim().slice(0, 700) : ''
}

// Orpheus accepts at most 200 characters. Keep the complete validated answer.
function chunks(text: string) {
  const parts: string[] = []
  while (text.length > 200) {
    let split = text.lastIndexOf(' ', 199)
    if (split < 100) split = 199
    parts.push(text.slice(0, split))
    text = text.slice(split).trim()
  }
  parts.push(text)
  return parts
}
function combine(files: Buffer[]) {
  if (
    files.some(
      (f) =>
        f.toString('ascii', 0, 4) !== 'RIFF' ||
        f.toString('ascii', 8, 12) !== 'WAVE' ||
        f.indexOf('data', 12) < 12,
    )
  )
    throw new Failure(502, 'INVALID_WAV')
  const first = files[0],
    start = first.indexOf('data', 12) + 8
  const wav = Buffer.concat([
    first.subarray(0, start),
    ...files.map((f) => f.subarray(f.indexOf('data', 12) + 8)),
  ])
  if (wav.length > 2600000 || wav.length < start + 800)
    throw new Failure(502, 'INVALID_SIZE')
  wav.writeUInt32LE(wav.length - 8, 4)
  wav.writeUInt32LE(wav.length - start, start - 4)
  return wav.toString('base64')
}
export async function synthesize(
  access: { primary: boolean; token?: string },
  answer: string,
  lang: Language,
  id: string,
  egyptian: boolean,
) {
  let primaryWait = voiceRetrySeconds()
  if (access.primary && !primaryWait) {
    try {
      return await gemini('voice', speechPayload(answer, lang), id)
    } catch (e) {
      if (!access.token && !egyptian) throw e
      primaryWait = voiceRetrySeconds() || 12
    }
  }
  if (egyptian && lang === 'ar') return { device: true }
  if (!access.token) throw new Failure(429, 'LIMIT', primaryWait || 12)
  try {
    const files: Buffer[] = []
    for (const input of chunks(answer)) {
      const res = await request(
        access.token,
        lang,
        JSON.stringify({ ...backupAudio[lang], input, response_format: 'wav' }),
        id,
      )
      files.push(Buffer.from(await res.arrayBuffer()))
    }
    return { audio: combine(files) }
  } catch (e) {
    const delay = e instanceof Failure ? e.delay || 12 : 12
    throw new Failure(
      503,
      'AUDIO_UNAVAILABLE',
      Math.min(delay, primaryWait || delay, 30),
    )
  }
}
