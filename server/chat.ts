import { fallback, regionBlock } from './config.js'
import { apiKey, Failure, parseReply } from './gemini.js'

export function providers(country: string) {
  const region = regionBlock(country)
  const voiceEnabled = !!apiKey && !region
  const token = fallback.enabled ? process.env.GROQ_API_KEY?.trim() : undefined
  return { voiceEnabled: voiceEnabled && !!token, token, enabled: !!token }
}

let retryAt = 0
// Gemini RPM is independent. Only back off when Groq reports a limit.
export async function groq(
  token: string,
  system: string,
  message: string,
  id: string,
) {
  const wait = Math.ceil((retryAt - Date.now()) / 1000)
  try {
    if (wait > 0) throw new Failure(429, 'GROQ_COOLDOWN', wait)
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
        max_completion_tokens: 950,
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
      if (res.status === 429) retryAt = Date.now() + delay * 1000
      throw new Failure(res.status, 'GROQ_HTTP', delay)
    }
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[]
    }
    const raw = data?.choices?.[0]?.message?.content
    if (typeof raw !== 'string') throw new Failure(502, 'EMPTY')
    const reply = parseReply(raw)
    console.info(
      JSON.stringify({
        event: 'atwan.groq',
        id,
        model: fallback.model,
        status: 200,
      }),
    )
    return reply
  } catch (e) {
    const err = e instanceof Failure ? e : new Failure(503, 'GROQ_NETWORK', 10)
    console.warn(
      JSON.stringify({
        event: 'atwan.error',
        kind: 'groq-chat',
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
