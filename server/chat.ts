import { config, fallback, regionBlock } from './config.js'
import { apiKey, Failure, gemini, parseReply } from './gemini.js'

export function providers(country: string, header?: string | string[]) {
  const region = regionBlock(country)
  const primary = !!apiKey && !region
  const token =
    fallback.enabled && process.env.VERCEL_ENV === 'production'
      ? (typeof header === 'string' && header) || process.env.VERCEL_OIDC_TOKEN
      : undefined
  return { primary, token, region, enabled: primary || !!token }
}

let retryAt = 0
const calls: number[] = []
async function gateway(
  token: string,
  system: string,
  message: string,
  id: string,
) {
  const now = Date.now()
  while (calls.length && calls[0] <= now - 60000) calls.shift()
  const wait = Math.ceil(
    (Math.max(retryAt, calls.length >= config.rpm ? calls[0] + 60000 : 0) -
      now) /
      1000,
  )
  try {
    if (wait > 0) throw new Failure(429, 'LOCAL_COOLDOWN', wait)
    calls.push(now)
    const res = await fetch(fallback.endpoint, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(fallback.timeout),
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: fallback.model,
        messages: [
          { role: 'system', content: system },
          { role: 'user', content: message },
        ],
        response_format: { type: 'json_object' },
        ...(fallback.model.startsWith('openai/gpt-oss-')
          ? { reasoning_effort: 'low' }
          : {}),
        max_tokens: 950,
      }),
    })
    if (!res.ok) {
      const delay = Math.min(
        3600,
        Math.max(
          1,
          Number(res.headers.get('retry-after')) ||
            (res.status === 402 ? 300 : res.status === 429 ? 60 : 12),
        ),
      )
      retryAt = Date.now() + delay * 1000
      throw new Failure(res.status, 'GATEWAY_HTTP', delay)
    }
    const data = await res.json()
    const raw = data?.choices?.[0]?.message?.content
    if (typeof raw !== 'string') throw new Failure(502, 'EMPTY')
    const reply = parseReply(raw)
    console.info(
      JSON.stringify({
        event: 'atwan.gateway',
        id,
        model: fallback.model,
        status: 200,
      }),
    )
    return reply
  } catch (e) {
    const err =
      e instanceof Failure ? e : new Failure(503, 'GATEWAY_NETWORK', 10)
    console.warn(
      JSON.stringify({
        event: 'atwan.error',
        kind: 'fallback',
        id,
        model: fallback.model,
        status: err.status,
        code: err.message,
        retryAfter: err.delay,
      }),
    )
    throw err
  }
}

// One router per request. A correction stays on the provider that answered.
export function chatRouter(access: ReturnType<typeof providers>, id: string) {
  let primary = access.primary
  return async (system: string, message: string, audio?: string) => {
    if (primary) {
      const input: object[] = [{ type: 'text', text: message }]
      if (audio)
        input.push({ type: 'audio', mime_type: 'audio/wav', data: audio })
      try {
        return await gemini(
          'chat',
          {
            input,
            system_instruction: system,
            generation_config: { max_output_tokens: 500 },
          },
          id,
        )
      } catch (e) {
        if (!access.token) throw e
        if (audio) throw new Failure(422, 'TYPE_INSTEAD')
        primary = false
      }
    }
    if (!access.token || audio) throw new Failure(422, 'TYPE_INSTEAD')
    return gateway(access.token, system, message, id)
  }
}
