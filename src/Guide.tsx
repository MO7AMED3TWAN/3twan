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
      /hadith|حديث|احاديث|qwen|rag\b/,
      'projects/hadith-ai',
      t(
        projects[0].description,
        'المساعد بيسترجع الأحاديث وشروحها باستخدام LangChain وQdrant.',
      ),
    ],
    [
      /speech|recognition|asr|arabic|صوت|كلام|عربي|نطق|لهج/,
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
        'محمد عنده ست شهادات من هواوي في الذكاء الاصطناعي والكلاود.',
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
        'You can contact Mohamed by email or WhatsApp, or request a consultation.',
        'تقدر تتواصل مع محمد بالإيميل أو واتساب أو تطلب استشارة.',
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
      /experience|huawei|job|career|خبر|هواوي|وظيف/,
      'experience',
      t(
        experience[0].description,
        'محمد بيصمم حلول ذكاء اصطناعي للشركات في هواوي كلاود.',
      ),
    ],
    [
      /project|work|مشروع|مشاريع|شغل/,
      'projects',
      t(
        projects.map((p) => p.title).join(' · '),
        'التعرف على الكلام العربي ومساعد الأحاديث وتوقع الطلب.',
      ),
    ],
    [
      /skill|stack|tool|nlp|مهار|ادوات|تقني/,
      'skills',
      t(
        skillCategories.map((s) => s.title).join(' · '),
        'مهارات محمد بتشمل الذكاء الاصطناعي والبرمجة وحلول الكلاود.',
      ),
    ],
    [
      /who|about|mohamed|atwan|مين|محمد|عطوان/,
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
export default function Guide({ ar }: { ar: boolean }) {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState({ answer: '', target: '' })
  const [listening, setListening] = useState(false)
  const [spoken, setSpoken] = useState(false)
  const mic = useRef<Dictation | null>(null)
  const timer = useRef<number>(0)
  const t = (en: string, arabic: string) => (ar ? arabic : en)
  useEffect(
    () => () => {
      window.clearTimeout(timer.current)
      mic.current?.abort()
      window.speechSynthesis?.cancel()
    },
    [],
  )
  function ask(input: string, voice = false) {
    if (!input.trim()) return
    window.clearTimeout(timer.current)
    const reply = lookup(input, ar)
    setQuery(input)
    setResult(reply)
    const play = voice || spoken
    if (play && window.speechSynthesis) {
      speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(reply.answer)
      utterance.lang = ar ? 'ar-EG' : 'en-US'
      speechSynthesis.speak(utterance)
    }
    if (reply.target)
      timer.current = window.setTimeout(
        () => {
          location.hash = reply.target
        },
        play ? 6500 : 2000,
      )
  }
  function dictate() {
    if (!recognition) return
    if (listening) {
      mic.current?.abort()
      return
    }
    window.clearTimeout(timer.current)
    const audio = new recognition()
    mic.current = audio
    audio.lang = ar ? 'ar-EG' : 'en-US'
    audio.onresult = (e) => ask(e.results[0][0].transcript, true)
    audio.onerror = () => {
      setListening(false)
      setResult({
        answer: t(
          'Voice unavailable. Type your question below.',
          'الصوت غير متاح. اكتب سؤالك.',
        ),
        target: '',
      })
    }
    audio.onend = () => setListening(false)
    try {
      setListening(true)
      audio.start()
    } catch {
      audio.onerror()
    }
  }
  return (
    <div dir={ar ? 'rtl' : 'ltr'} className="guide">
      <small>
        {t(
          'Interactive preview · keyword search',
          'معاينة تفاعلية · بحث بالكلمات',
        )}
      </small>
      <h3>{t('What would you like to explore?', 'تحب تعرف إيه عن محمد؟')}</h3>
      <div className="prompts">
        {(ar
          ? ['مشروع الكلام العربي', 'شهادات هواوي', 'خدمات محمد']
          : ['Arabic speech project', 'Huawei certifications', 'Services']
        ).map((p) => (
          <button key={p} onClick={() => ask(p)}>
            {p}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          ask(query)
        }}
      >
        <input
          aria-label={t('Question', 'سؤال')}
          placeholder={t('Ask about Mohamed…', 'اسأل عن محمد…')}
          onChange={(e) => {
            clearTimeout(timer.current)
            setQuery(e.target.value)
          }}
          value={query}
          required
        />
        <button className="pill" aria-label={t('Ask', 'اسأل')}>
          <ArrowRight />
        </button>
      </form>
      <div className="links">
        {recognition && (
          <button onClick={dictate}>
            {listening ? <Square /> : <Mic />}
            {listening
              ? t('Listening…', 'بسمعك…')
              : t('Use microphone', 'استخدم الميكروفون')}
          </button>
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
            {spoken
              ? t('Read aloud on', 'القراءة مفعلة')
              : t('Read aloud off', 'القراءة متوقفة')}
          </button>
        )}
      </div>
      <div role="status">
        <p>{result.answer}</p>
        {result.target && (
          <a href={'#' + result.target} className="back">
            {t('Open now', 'افتح الآن')} ↗
          </a>
        )}
      </div>
      <p className="hint">
        {t(
          'Searches this portfolio without Gemini. Matching sections open automatically. Voice input, where supported, may send audio to your browser’s speech service.',
          'البحث داخل الموقع بدون Gemini. يفتح القسم المطابق تلقائيًا. استخدام الميكروفون قد يرسل الصوت لخدمة التعرّف على الكلام الخاصة بالمتصفح.',
        )}
      </p>
    </div>
  )
}
