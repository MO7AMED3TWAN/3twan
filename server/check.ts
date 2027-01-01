import { apiKey, gemini } from './gemini.js'
import { instructions } from './knowledge.js'
import { speechPayload } from './speech.js'
import { languageOf } from '../src/conversation.js'
import { vettedReply } from './knowledge.js'

// Opt-in connectivity test. No visitor data, model text or audio in build logs.
export async function checkAtwan() {
  if (!apiKey) {
    console.warn('atwan.check KEY_MISSING')
    return
  }
  const question = 'ما هي وظيفة محمد الحالية؟'
  const chat = async (input: object[]) =>
    gemini(
      'chat',
      {
        input,
        system_instruction: instructions(''),
        generation_config: { max_output_tokens: 500 },
      },
      'build',
    )
  const speech = (input: string) =>
    gemini('voice', speechPayload(input, languageOf(input)), 'build')
  const typed = await chat([
    { type: 'text', text: JSON.stringify({ history: [], question }) },
  ]).catch(() => null)
  console.log(
    'atwan.check Arabic text',
    !!typed?.answer && /[\u0600-\u06ff]/.test(typed.answer),
    'employer',
    /Huawei|هواوي|هواوى/i.test(typed?.answer || ''),
  )
  if (typed?.answer)
    console.log(
      'atwan.check grounded answer',
      vettedReply(
        question,
        {
          answer: typed.answer,
          target: typed.target,
          evidence: typed.evidence,
        },
        false,
      ).answer === typed.answer,
    )
  const spoken = await speech('What services do you offer?').catch(() => null)
  const wav = spoken?.audio
  console.log(
    'atwan.check English WAV',
    !!wav && wav.startsWith('UklGR'),
    wav?.length || 0,
  )
  if (wav && typed?.answer) {
    const response = await chat([
      {
        type: 'text',
        text: JSON.stringify({
          history: ['ازيك → أهلا بيك'],
          question: 'Transcribe and answer the recorded question.',
        }),
      },
      { type: 'audio', mime_type: 'audio/wav', data: wav },
    ]).catch(() => null)
    console.log(
      'atwan.check audio input',
      !!response?.transcript,
      'English answer',
      !!response?.answer && /speech|cloud|assistant/i.test(response.answer),
    )
    const reply = await speech(typed.answer).catch(() => null)
    console.log(
      'atwan.check Arabic WAV',
      !!reply?.audio?.startsWith('UklGR'),
      reply?.audio?.length || 0,
    )
  }
}
