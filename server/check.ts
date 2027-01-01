import { apiKey, gemini } from './gemini.js'
import { instructions, retrieve, validationIssue } from './knowledge.js'
import { groq, providers } from './chat.js'
import { speechPayload } from './speech.js'
import { languageOf } from '../src/conversation.js'

// Explicit production smoke only. All inputs are synthetic. No visitor data.
export async function checkAtwan() {
  const { token } = providers('')
  if (!token) return console.warn('atwan.check KEY_MISSING')
  const textOnly =
    process.env.VERCEL_GIT_COMMIT_MESSAGE?.includes('[text-test]')
  if (!textOnly) {
    const exchanges: string[] = []
    let topic = ''
    for (const question of [
      'بتشتغل إيه في هواوي؟',
      'اديني مثال عملي من شغلك مع عميل',
      'ازاي بتقلل تكلفة الكلاود؟',
      'عملت إيه في مشروع التخرج؟',
      'What was your role in that team?',
    ]) {
      const context = retrieve(
        question,
        topic,
        exchanges[exchanges.length - 1] || '',
      )
      const result = await groq(
        token,
        instructions(question, languageOf(question), context),
        JSON.stringify({
          history: exchanges.slice(-3),
          topic,
          question,
          voiceRequested: false,
        }),
        'build',
      ).catch(() => null)
      if (!result?.answer) break
      const issue = validationIssue(
        question,
        {
          answer: result.answer,
          target: result.target,
          evidence: result.evidence,
        },
        exchanges.map((t) => t.split(' → ')[1]),
        context,
      )
      console.log(
        'atwan.check synthetic',
        JSON.stringify({
          lang: languageOf(question),
          issue,
          route: result.target,
          reply: result.answer.slice(0, 200),
        }),
      )
      if (issue) continue
      topic = result.target
      exchanges.push(question + ' → ' + result.answer)
    }
    if (!process.env.VERCEL_GIT_COMMIT_MESSAGE?.includes('[live-client]'))
      return
  }
  // Requests hit the currently serving production deployment, before promotion.
  const origin = 'https://www.3twan.com'
  const history: string[] = []
  let offeredContact = false
  async function visit(q: string, voice: boolean) {
    const lang = languageOf(q)
    let audio
    if (voice && apiKey) {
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
        answered: !!first.answer,
        id: first.id,
        wav:
          !!wav && wav.startsWith('UklGR') && wav.length > 12000 && peak > 100,
      }),
    )
  }
  if (textOnly) {
    for (const q of ['بتشتغل إيه؟', 'What services do you offer?']) {
      const count = history.length
      await visit(q, false).catch(() =>
        console.warn('atwan.check network failure'),
      )
      if (history.length === count) break
    }
    return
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
