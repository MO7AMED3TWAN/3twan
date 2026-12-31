import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUp, Mic, Volume2, Square, VolumeX, ArrowUpRight, GraduationCap, AudioLines, Cloud, RotateCcw, Play } from 'lucide-react'
import { profile, experience, services } from './portfolio'
import './Guide.css'
import { skillGroups } from './skillsData'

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
      /who are you|your name|what can you do|انت مين|مين انت|اسمك|بتعمل ايه/,
      '',
      t(intro, 'أنا عطوان، مساعد محمد عطوان الرقمي. أقدر أعرّفك على شغله ومشاريعه بالعربي أو الإنجليزي.'),
    ],
    [
      /education|university|degree|جامعة|جامعه|دراس|درس/,
      'about',
      t('Mohamed earned a degree in Artificial Intelligence at Kafr Elsheikh University. His graduation project focused on retrieving and explaining authenticated hadiths.', 'محمد درس الذكاء الاصطناعي في جامعة كفر الشيخ. مشروع تخرجه كان مساعد لاسترجاع الأحاديث الصحيحة وشرحها.'),
    ],
    [
      /award|competition|spark|مسابق|انجاز/,
      'about',
      t('Mohamed led teams to fifth place at MTC-AIC2 for Arabic speech recognition and the top eight at Huawei Spark Infinity North Africa for a supply chain solution.', 'محمد قاد فريق للمركز الخامس في مسابقة التعرّف على الكلام العربي، وفريق تاني ضمن أفضل ٨ في مسابقة هواوي لشمال أفريقيا بحل لسلاسل الإمداد.'),
    ],
    [
      /hadith|graduation|تخرج|حديث|احاديث|qwen|\brag\b/,
      'projects/hadith-ai',
      t(
        'For his graduation project, Mohamed led a team building a chatbot that retrieves authenticated hadiths and explains them. They used LangChain and Qdrant for retrieval and fine-tuned Qwen 2.5 for generation.',
        'محمد قاد فريق مشروع التخرج لبناء مساعد بيسترجع الأحاديث الصحيحة ويشرحها. الفريق استخدم LangChain وQdrant للاسترجاع ودرّب نموذج Qwen 2.5 على توليد الشرح.',
      ),
    ],
    [
      /speech|recognition|asr|mtc|تفريغ|صوت|كلام|نطق|لهج/,
      'projects/arabic-asr',
      t(
        'How do you transcribe Egyptian and formal Arabic in a noisy room? Mohamed led a team that tackled this with DeepSpeech 2. They placed fifth at MTC-AIC2.',
        'نظام محمد للتعرف على الفصحى واللهجة المصرية حصل على المركز الخامس في مسابقة MTC-AIC2.',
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
      /service|offer|consult|خدمات|خدمة|استشار/,
      'services',
      t(
        services.map((s) => s.title).join(' · '),
        'محمد بيبني مساعدين بيجاوبوا من مستنداتك، وبيطوّر أنظمة للتعرّف على الكلام العربي، وبيصمّم حلول الذكاء الاصطناعي على الكلاود.',
      ),
    ],
    [
      /contact|reach|hire|email|call|book|اتصل|تواصل|ايميل|احجز/,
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
      /experience|career|current role|huawei|job|where does|work at|خبر|هواوي|هواوى|وظيف|بيشتغل فين|شغال فين/,
      'experience',
      t(
        'Mohamed works as a ' + experience[0].role + ' at Huawei Cloud in Egypt. He helps enterprise teams plan cloud infrastructure for language models and test their ideas through proofs of concept.',
        'محمد شغال في فريق مصر بهواوي كلاود من أكتوبر ٢٠٢٦ كمهندس حلول سحابية وذكاء اصطناعي لمرحلة ما قبل البيع.',
      ),
    ],
    [
      /project|portfolio|his work|your work|^work$|مشروع|مشاريع|اعمال|شغل/,
      'projects',
      t(
        'Two good starting points are his Hadith retrieval assistant and his Arabic speech recognition system. Which one interests you?',
        'مساعد الأحاديث ونظام التعرّف على الكلام العربي.',
      ),
    ],
    [
      /skill|stack|tool|nlp|مهار|ادوات|تقني|تكنولوجي/,
      'skills',
      t(
        skillGroups.map((s) => s.title).join(' · '),
        'مهارات محمد بتشمل الذكاء الاصطناعي والبرمجة وحلول الكلاود.',
      ),
    ],
    [
      /\bcv\b|resume|سيرته|السيره|السيرة|سي في/,
      'cv',
      t(
        'Here’s Mohamed’s CV, with his work history, projects and certifications.',
        'ده رابط السيرة الذاتية لمحمد، وفيها تفاصيل خبراته ومشاريعه وشهاداته.',
      ),
    ],
    [
      /hello|ازيك|السلام عليكم|^hi\b|مرحبا|اهلا|who|about|mohamed|atwan|مين|محمد|عطوان|عرفني/,
      'about',
      t(
        'Mohamed is an AI engineer and NLP specialist based in New Cairo. He designs cloud and AI solutions at Huawei Cloud and works as a freelance NLP engineer.',
        'محمد عطوان مهندس ذكاء اصطناعي متخصص في معالجة اللغة الطبيعية. شغله بيجمع بين تصميم حلول الكلاود في هواوي ومشاريع زي التعرّف على الكلام العربي.',
      ),
    ],
  ]
  const match = topics.find(([test], index) => index < topics.length - 1 && test.test(words))
  if (match) return { target: match[1], answer: match[2] }
  const skill = skillGroups
    .flatMap((c) => c.items)
    .find(([name]) => (' ' + words.replace(/[?!،؟.,]/g, ' ') + ' ').includes(' ' + name.toLowerCase() + ' '))
  if (skill)
    return {
      target: 'skills',
      answer: t("Mohamed’s CV lists " + skill[0] + " among his skills.", skill[0] + ' من أدوات محمد.'),
    }
  const introTopic = topics[topics.length - 1]
  if (introTopic[0].test(words)) return { target: introTopic[1], answer: introTopic[2] }
  return {
    target: '',
    answer: t(
      'I couldn’t match that to Mohamed’s profile. Try “What did he build for his graduation project?”',
      'ملقتش إجابة مؤكدة في ملف محمد. ممكن تسأل مثلًا عن مشروع التخرج أو شغله في هواوي.',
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
export type ChatProps = {
  turns: Turn[]
  setTurns: (turns: Turn[]) => void
  greet: React.RefObject<boolean>
}
const intro = "Hi, I’m Atwan, Mohamed’s digital assistant. Ask me about his work in English or Arabic."
const suggestions = [
  [Cloud, "What does Mohamed do at Huawei Cloud?"],
  [AudioLines, "How does his Arabic speech project work?"],
  [GraduationCap, "What did he build for his graduation project?"],
] as const
const synth = window.speechSynthesis
export default function Guide({ turns, setTurns, greet }: ChatProps) {
  const [query, setQuery] = useState('')
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [spoken, setSpoken] = useState(!!synth)
  const [voiceLang, setVoiceLang] = useState(turns.at(-1)?.arabic ? 'ar-EG' : 'en-US')
  const [warning, setWarning] = useState('')
  const mic = useRef<Dictation | null>(null)
  const voice = useRef<SpeechSynthesisUtterance | null>(null)
  const thread = useRef<HTMLDivElement>(null)
  const stop = useCallback(() => {
    if (voice.current) {
      voice.current = null
      synth.cancel()
    }
    setSpeaking(false)
  }, [])
  const speak = useCallback((text: string, arabic = false) => {
    if (!synth) return
    stop()
    setWarning('')
    const line = new SpeechSynthesisUtterance(text)
    line.lang = arabic ? 'ar-EG' : 'en-US'
    voice.current = line
    line.onstart = () => { if (voice.current === line) setSpeaking(true) }
    line.onend = () => {
      if (voice.current !== line) return
      voice.current = null
      setSpeaking(false)
    }
    line.onerror = () => {
      if (voice.current !== line) return
      voice.current = null
      setSpeaking(false)
      setWarning('Audio unavailable. You can still chat by text.')
    }
    synth.speak(line)
  }, [stop])
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (greet.current) speak(intro)
      greet.current = false
    }, 0)
    return () => {
      clearTimeout(timer)
      const current = mic.current
      mic.current = null
      current?.abort()
      if (voice.current) {
        voice.current = null
        synth.cancel()
      }
    }
  }, [greet, speak])
  useEffect(() => {
    if (thread.current) thread.current.scrollTop = thread.current.scrollHeight
  }, [turns])
  function cancelMic() {
    const audio = mic.current
    mic.current = null
    audio?.abort()
    setListening(false)
  }
  function ask(raw: string) {
    const input = raw.trim()
    if (!input) return
    cancelMic()
    stop()
    const arabic = /\p{Script=Arabic}/u.test(input)
    const reply = lookup(input, arabic)
    setTurns([...turns.slice(-19), { input, ...reply, arabic }])
    setQuery('')
    setVoiceLang(arabic ? 'ar-EG' : 'en-US')
    setWarning('')
    if (spoken) speak(reply.answer, arabic)
  }
  function dictate() {
    if (!recognition) return
    if (listening) return cancelMic()
    stop()
    setWarning('')
    const audio = new recognition()
    mic.current = audio
    audio.lang = voiceLang
    audio.onresult = (e) => {
      if (mic.current === audio) ask(e.results[0][0].transcript)
    }
    audio.onerror = () => {
      if (mic.current === audio) {
        cancelMic()
        setWarning('Voice unavailable. Type your question instead.')
      }
    }
    audio.onend = () => {
      if (mic.current === audio) {
        mic.current = null
        setListening(false)
      }
    }
    try {
      setListening(true)
      audio.start()
    } catch {
      audio.onerror()
    }
  }
  const last = turns.at(-1)
  const state = listening ? 'Listening' : speaking ? 'Speaking' : 'Ready'
  return <div className="atwanGuide" data-state={state}>
    <aside className="atwanGuideStage">
      <div className="atwanGuideOrbit" aria-hidden="true">
        <svg viewBox="-150 -150 300 300">
          <circle r="137" strokeDasharray="1 6"/>
          <circle r="109" />
          <ellipse rx="146" ry="76" transform="rotate(-32)" />
          <ellipse rx="146" ry="76" transform="rotate(32)" opacity=".42"/>
          <circle r="122" stroke="var(--accent)" strokeDasharray="66 317" transform="rotate(-65)" />
          <g fill="var(--accent)" stroke="none"><circle cx="124" cy="-77" r="3"/><circle cx="-124" cy="77" r="3"/></g>
        </svg>
        <div><img src="/about.jpg" alt="" /></div>
      </div>
      <div className="atwanGuideIdentity">
        <strong>Atwan</strong>
        <span>Mohamed Atwan’s digital assistant</span>
      </div>
      <div className="atwanGuideStatus" role="status">
        <div aria-hidden="true">{Array.from({ length: 19 }, (_, i) =>
          <i key={i} style={{height: (4 + Math.sin(i * 1.86) ** 2 * 18 * Math.sin(i * Math.PI / 18)) + 'px', animationDelay: -i*.19 + 's'}} />
        )}</div>{state}
      </div>
    </aside>
    <div className="atwanGuideChat">
      <div className="atwanGuideBar">
        <span>English &amp; Arabic</span>
        {synth && <button aria-pressed={spoken} onClick={() => {
          stop()
          setSpoken(!spoken)
        }}>{spoken ? <Volume2/> : <VolumeX/>} Voice {spoken ? 'on' : 'off'}</button>}
      </div>
      {!last ? <div className="atwanGuideWelcome">
        <h3>Where should we <em>start?</em></h3>
        <p>Ask me about Mohamed’s work, or pick a question.</p>
        {suggestions.map(([Icon, text]) => <button key={text} onClick={() => ask(text)}>
          <Icon/>{text}<ArrowUpRight/>
        </button>)}
      </div> : <div className="atwanGuideLog" ref={thread} role="log" aria-label="Conversation">
        {turns.map(({input, answer, arabic, target}, i) =>
          <div key={i}>
            <p className="atwanGuideUser" dir="auto">{input}</p>
            <b>Atwan</b>
            <p dir={arabic ? 'rtl' : 'ltr'} lang={arabic ? 'ar' : 'en'}>{answer}</p>
            {target==='cv' && <a href={profile.resume} target="_blank" rel="noreferrer">View CV <ArrowUpRight/></a>}
            {target==='contact' && <a href={'mailto:' + profile.email}>Email Mohamed <ArrowUpRight/></a>}
          </div>)}
      </div>}
      <div className="atwanGuideDock">
        <div className="atwanGuideActions">
          {synth && <button disabled={listening} onClick={() => speaking ? stop() : speak(last?.answer ?? intro, last?.arabic)}>
            {speaking ? <Square/> : <Play/>}{speaking ? 'Stop audio' : last ? 'Replay answer' : 'Play intro'}
          </button>}
          {last && <button onClick={() => {
            cancelMic()
            stop()
            setTurns([])
            setQuery('')
            setWarning('')
          }}><RotateCcw/>New chat</button>}
        </div>
        <form onSubmit={e => {e.preventDefault();ask(query)}}>
          <input dir="auto" aria-label="Question" placeholder={listening ? 'Listening…' : 'Ask Atwan…'} value={query} onChange={e => setQuery(e.target.value)} maxLength={700} required />
          {recognition && <>
            <select aria-label="Microphone language" disabled={listening} value={voiceLang} onChange={e => setVoiceLang(e.target.value)}>
              <option value="en-US">EN</option>
              <option value="ar-EG">AR</option>
            </select>
            <button type="button" aria-label={listening ? 'Stop listening' : 'Use microphone'} aria-pressed={listening} onClick={dictate}>{listening ? <Square/> : <Mic/>}</button>
          </>}
          <button aria-label="Send question" disabled={!query.trim()}><ArrowUp/></button>
        </form>
        {warning && <p role="status">{warning}</p>}
        <p>Profile search by keyword.{recognition && ' Your browser may process voice input online.'}</p>
      </div>
    </div>
  </div>
}
