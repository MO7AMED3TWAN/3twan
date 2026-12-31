import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Mic, Volume2, Square } from 'lucide-react'
import {
  profile,
  projects,
  experience,
  services,
  skillCategories,
} from './portfolio'

interface Dictation {
  lang: string
  start(): void
  abort(): void
  onresult: (event: { results: SpeechRecognitionResultList }) => void
  onerror: () => void
  onend: () => void
}
type SpeechWindow = Window & {
  SpeechRecognition?: new () => Dictation
  webkitSpeechRecognition?: new () => Dictation
}
const recognition =
  (window as SpeechWindow).SpeechRecognition ??
  (window as SpeechWindow).webkitSpeechRecognition
// Deterministic preview. Only navigate to known portfolio sections and slugs.
function lookup(input: string, ar: boolean) {
  const words = input.toLowerCase().replace(/[أإآ]/g, 'ا')
  const t = (en: string, arabic: string) => (ar ? arabic : en)
  const topics: [RegExp, string, string][] = [
    [
      /hadith|حديث|احاديث|qwen|\brag\b/,
      'projects/hadith-ai',
      t(
        projects[0].description,
        'المساعد بيسترجع الأحاديث وشروحها باستخدام LangChain وQdrant.',
      ),
    ],
    [
      /speech|recognition|asr|arabic|صوت|كلام|نطق|لهج/,
      'projects/arabic-asr',
      t(
        projects[1].description,
        'نظام محمد للتعرف على الفصحى واللهجة المصرية حصل على المركز الخامس في مسابقة MTC-AIC2.',
      ),
    ],
    [
      /supply|chain|توريد|مخزون/,
      'projects/supply-chain',
      t(
        projects[2].description,
        'مشروع التنبؤ بالطلب وإدارة المخزون كان ضمن أفضل ٨ بمسابقة هواوي.',
      ),
    ],
    [
      /certif|شهاد/,
      'certificates',
      t(
        'Mohamed has six Huawei certifications across AI and cloud services.',
        'محمد معاه ٦ شهادات من هواوي في الذكاء الاصطناعي والخدمات السحابية، منها HCIP-AI وHCIA-AI.',
      ),
    ],
    [
      /service|offer|consult|خدم|خدمات|استشار/,
      'services',
      t(
        services.map((s) => s.title).join(' · '),
        'استشارات الذكاء الاصطناعي ومعالجة اللغة والأتمتة.',
      ),
    ],
    [
      /contact|hire|email|call|book|اتصل|تواصل|ايميل|احجز/,
      'contact',
      t(
        'Email Mohamed at ' +
          profile.email +
          ' or reach him on WhatsApp at ' +
          profile.phone +
          '.',
        'تقدر تبعت لمحمد على ' +
          profile.email +
          ' أو تكلمه على واتساب من صفحة التواصل.',
      ),
    ],
    [
      /testimonial|recommend|توصي|اراء/,
      'testimonials',
      t(
        'Read four recommendations from mentors and collaborators.',
        'اقرأ أربع توصيات من مشرفين وزملاء.',
      ),
    ],
    [
      /blog|article|مقال|مدون/,
      'blog',
      t(
        'Explore articles about NLP, automation and AI agents.',
        'مقالات عن معالجة اللغة والأتمتة ووكلاء الذكاء الاصطناعي.',
      ),
    ],
    [
      /experience|huawei|job|career|where does|work at|خبر|هواوي|هواوى|وظيف|بيشتغل فين|شغال فين/,
      'experience',
      t(
        experience[0].description,
        'محمد مهندس حلول ذكاء اصطناعي في هواوي كلاود، وبيصمّم أنظمة لمعالجة اللغة للشركات.',
      ),
    ],
    [
      /project|portfolio|his work|your work|^work$|مشروع|مشاريع|اعمال|شغل/,
      'projects',
      t(
        projects.map((p) => p.title).join(' · '),
        'التعرف على الكلام العربي ومساعد الأحاديث وتوقع الطلب.',
      ),
    ],
    [
      /skill|stack|tool|nlp|مهار|ادوات|تقني|تكنولوجي/,
      'skills',
      t(
        skillCategories.map((s) => s.title).join(' · '),
        'مهارات محمد بتشمل الذكاء الاصطناعي والبرمجة وحلول الكلاود.',
      ),
    ],
    [
      /\bcv\b|resume|سيرته|السيره|السيرة|سي في/,
      'certificates',
      t(
        'You can open Mohamed’s CV from the certifications panel.',
        'تقدر تفتح السيرة الذاتية لمحمد من قسم الشهادات.',
      ),
    ],
    [
      /hello|^hi\b|مرحبا|اهلا|who|about|mohamed|atwan|مين|محمد|عطوان|عرفني/,
      'about',
      t(
        profile.bio[0],
        'محمد عطوان مهندس ذكاء اصطناعي متخصص في معالجة اللغات الطبيعية.',
      ),
    ],
  ]
  const match = topics.find(([test]) => test.test(words))
  if (match) return { target: match[1], answer: match[2] }
  const skill = skillCategories
    .flatMap((c) => c.skills)
    .find((s) => words.includes(s.toLowerCase()))
  if (skill)
    return {
      target: 'skills',
      answer: t(skill + ' is in Mohamed’s toolkit.', skill + ' من أدوات محمد.'),
    }
  return {
    target: '',
    answer: t(
      'Try a section name, a tool or a project like Arabic speech recognition.',
      'جرّب اسم قسم أو أداة أو مشروع زي التعرف على الكلام.',
    ),
  }
}
export type Turn = {
  input: string
  answer: string
  target: string
  arabic: boolean
}
// Keep context across hash navigation only. No chat data is persisted.
export type ChatProps = { turns: Turn[]; setTurns: (turns: Turn[]) => void }
export default function Guide({ turns, setTurns }: ChatProps) {
  const [query, setQuery] = useState('')
  const [listening, setListening] = useState(false)
  const [spoken, setSpoken] = useState(false)
  const [voiceLang, setVoiceLang] = useState(
    turns.at(-1)?.arabic ? 'ar-EG' : 'en-US',
  )
  const [warning, setWarning] = useState('')
  const mic = useRef<Dictation | null>(null)
  const thread = useRef<HTMLDivElement>(null)
  useEffect(
    () => () => {
      const current = mic.current
      mic.current = null
      current?.abort()
      window.speechSynthesis?.cancel()
    },
    [],
  )
  useEffect(() => {
    if (thread.current) thread.current.scrollTop = thread.current.scrollHeight
  }, [turns])
  function ask(raw: string, voice = false) {
    const input = raw.trim()
    if (!input) return
    const arabic = /\p{Script=Arabic}/u.test(input)
    const lang = arabic ? 'ar-EG' : 'en-US'
    const reply = lookup(input, arabic)
    setTurns([...turns.slice(-19), { input, ...reply, arabic }])
    setQuery('')
    setVoiceLang(lang)
    setWarning('')
    if ((voice || spoken) && window.speechSynthesis) {
      speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(reply.answer)
      utterance.lang = lang
      speechSynthesis.speak(utterance)
    }
    if (
      reply.target &&
      /^(?:open |go to |take me to |افتح |وديني )/i.test(input)
    )
      window.location.assign('#' + reply.target)
  }
  function dictate() {
    if (!recognition) return
    if (listening) {
      mic.current?.abort()
      mic.current = null
      setListening(false)
      return
    }
    window.speechSynthesis?.cancel()
    setWarning('')
    const audio = new recognition()
    mic.current = audio
    audio.lang = voiceLang
    audio.onresult = (e) => {
      if (mic.current === audio) ask(e.results[0][0].transcript, true)
    }
    audio.onerror = () => {
      if (mic.current === audio) {
        setListening(false)
        setWarning('Voice unavailable. Type your question instead.')
      }
    }
    audio.onend = () => {
      if (mic.current === audio) setListening(false)
    }
    try {
      setListening(true)
      audio.start()
    } catch {
      audio.onerror()
    }
  }
  return (
    <div className="guide">
      <small>English &amp; Arabic · Portfolio search</small>
      {!turns.length && <h3>What would you like to know about Mohamed?</h3>}
      <div className="thread" ref={thread} role="log" aria-label="Conversation">
        {turns.map(({ input, answer, target, arabic }, i) => (
          <div key={i} lang={arabic ? 'ar' : 'en'}>
            <p className="question" dir="auto">
              {input}
            </p>
            <p dir={arabic ? 'rtl' : 'ltr'}>{answer}</p>
            {target && (
              <a href={'#' + target} className="back" lang="en">
                View {target.includes('/') ? 'project' : target} ↗
              </a>
            )}
          </div>
        ))}
      </div>
      {!turns.length && (
        <div className="prompts">
          {['Arabic speech project', 'Huawei certifications', 'Services'].map(
            (p) => (
              <button key={p} onClick={() => ask(p)}>
                {p}
              </button>
            ),
          )}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          ask(query)
        }}
      >
        <input
          dir="auto"
          aria-label="Question"
          placeholder="Ask in English or Arabic…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          maxLength={700}
          required
        />
        <button className="pill" aria-label="Ask">
          <ArrowRight />
        </button>
      </form>
      <div className="links">
        {recognition && (
          <>
            <button onClick={dictate}>
              {listening ? <Square /> : <Mic />}
              {listening ? 'Listening…' : 'Use mic'}
            </button>
            <select
              aria-label="Microphone language"
              disabled={listening}
              value={voiceLang}
              onChange={(e) => setVoiceLang(e.target.value)}
            >
              <option value="en-US">English</option>
              <option value="ar-EG">Arabic</option>
            </select>
          </>
        )}
        {'speechSynthesis' in window && (
          <button
            onClick={() => {
              speechSynthesis.cancel()
              setSpoken(!spoken)
            }}
            aria-pressed={spoken}
          >
            <Volume2 />
            Read aloud {spoken ? 'on' : 'off'}
          </button>
        )}
      </div>
      {warning && <p role="status">{warning}</p>}
      <p className="hint">
        Preview uses keyword search. Voice input may send audio to your
        browser’s speech service.
      </p>
    </div>
  )
}
