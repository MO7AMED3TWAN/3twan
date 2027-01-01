import { apiKey, gemini } from './gemini.js'
import { instructions, vettedReply } from './knowledge.js'
import { speechPayload } from './speech.js'
import { languageOf } from '../src/conversation.js'

// Explicit production smoke only. All inputs are synthetic. No visitor data.
export async function checkAtwan() {
  if (!apiKey) return console.warn('atwan.check KEY_MISSING')
  const question = 'دورك الحالي في هواوي كلاود إيه؟'
  const result = await gemini(
    'chat',
    {
      input: [
        { type: 'text', text: JSON.stringify({ history: [], question }) },
      ],
      system_instruction: instructions(question, 'ar'),
      generation_config: { max_output_tokens: 500 },
    },
    'build',
  ).catch(() => null)
  if (result?.answer) {
    const actual = vettedReply(
      question,
      {
        answer: result.answer,
        target: result.target,
        evidence: result.evidence,
      },
      false,
    )
    console.log(
      'atwan.check role',
      JSON.stringify({
        route: result.target,
        kept: actual.answer.startsWith(result.answer.replace(/[.! ]+$/, '')),
        employer: /Huawei|هواوي|هواوى/i.test(actual.answer),
        proofLength: result.evidence.length,
      }),
    )
  }
  if (!process.env.VERCEL_GIT_COMMIT_MESSAGE?.includes('[live-client]')) return
  // Requests hit the currently serving production deployment, before promotion.
  const origin = 'https://www.3twan.com'
  const history: string[] = []
  let offeredContact = false
  async function visit(q: string, voice: boolean) {
    const lang = languageOf(q)
    let audio
    if (voice) {
      const generated = await gemini('voice', speechPayload(q, lang), 'build')
      audio = generated.audio
      if (!audio) throw new Error('No fixture')
    }
    const res = await fetch(origin + '/api/atwan', {
      method: 'POST',
      headers: { origin, 'content-type': 'application/json' },
      body: JSON.stringify({
        question: voice ? '' : q,
        audio,
        history: history.slice(-3),
        consent: true,
        offeredContact,
        voice,
      }),
      signal: AbortSignal.timeout(32000),
    })
    const parts = (await res.text())
      .trim()
      .split('\n')
      .map((line) => JSON.parse(line))
    const first = parts[0]
    if (first.answer) history.push(q + ' → ' + first.answer)
    if (first.target === 'contact') offeredContact = true
    const wav = parts.find((p) => p.audio)?.audio
    const bytes = Buffer.from(wav || '', 'base64')
    const offset = bytes.indexOf('data') + 8
    let peak = 0
    if (offset >= 8)
      for (let i = offset; i < bytes.length - 1; i += 2)
        peak = Math.max(peak, Math.abs(bytes.readInt16LE(i)))
    console.log(
      'atwan.check live',
      JSON.stringify({
        lang,
        voice,
        status: res.status,
        error: parts.find((p) => p.error)?.error,
        heard:
          voice &&
          languageOf(first.transcript || '', 'en') === lang &&
          !!first.transcript,
        language: first.answer && languageOf(first.answer) === lang,
        route: first.target,
        reply: first.answer?.slice(0, 160),
        wav:
          !!wav && wav.startsWith('UklGR') && wav.length > 12000 && peak > 100,
      }),
    )
  }
  for (const [q, voice] of [
    ['ايه شغلك في هواوي كلاود؟', false],
    ['What services do you offer?', false],
    ['عايز أحول تسجيلات مكالمات لنص', true],
    ['I need a chatbot for PDF documents', true],
    ['What will it cost?', false],
    ['هياخد وقت قد إيه؟', false],
    ['Thanks', false],
  ] as const) {
    await visit(q, voice).catch(() =>
      console.warn('atwan.check client failed', languageOf(q), voice),
    )
  }
}
