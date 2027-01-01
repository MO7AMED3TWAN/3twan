import {
  useCallback,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { useChatMove } from './useChatMove'
import { createPortal } from 'react-dom'
import {
  ArrowUp,
  Mic,
  Volume2,
  Square,
  VolumeX,
  ArrowUpRight,
  Minus,
  PhoneOff,
  X,
  RotateCcw,
  Info,
} from 'lucide-react'
import { profile, experience, services } from './portfolio'
import './Guide.css'
import { record } from './agentAudio'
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
// Local fallback. Only navigate to known portfolio sections and slugs.
function lookup(input: string, ar: boolean) {
  const words = input.toLowerCase().replace(/[أإآ]/g, 'ا')
  const t = (en: string, arabic: string) => (ar ? arabic : en)
  const topics: [RegExp, string, string][] = [
    [
      /who are you|your name|what can you do|انت مين|مين انت|اسمك|بتعمل ايه/,
      '',
      t(
        'I’m Atwan, Mohamed’s AI assistant. Ask me about his work, services or projects.',
        'أنا عطوان، مساعد محمد عطوان الرقمي. أقدر أعرّفك على شغله ومشاريعه بالعربي أو الإنجليزي.',
      ),
    ],
    [
      /education|university|degree|جامعة|جامعه|دراس|درس/,
      'about',
      t(
        'Mohamed earned a degree in Artificial Intelligence at Kafr Elsheikh University. His graduation project focused on retrieving and explaining authenticated hadiths.',
        'محمد درس الذكاء الاصطناعي في جامعة كفر الشيخ. مشروع تخرجه كان مساعد لاسترجاع الأحاديث الصحيحة وشرحها.',
      ),
    ],
    [
      /award|competition|spark|مسابق|انجاز/,
      'about',
      t(
        'Mohamed led teams to fifth place at MTC-AIC2 for Arabic speech recognition and the top eight at Huawei Spark Infinity North Africa for a supply chain solution.',
        'محمد قاد فريق للمركز الخامس في مسابقة التعرّف على الكلام العربي، وفريق تاني ضمن أفضل ٨ في مسابقة هواوي لشمال أفريقيا بحل لسلاسل الإمداد.',
      ),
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
        'Mohamed works as a ' +
          experience[0].role +
          ' at Huawei Cloud in Egypt. He helps enterprise teams plan cloud infrastructure for language models and test their ideas through proofs of concept.',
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
  const match = topics.find(
    ([test], index) => index < topics.length - 1 && test.test(words),
  )
  if (match) return { target: match[1], answer: match[2] }
  const skill = skillGroups
    .flatMap((c) => c.items)
    .find(([name]) =>
      (' ' + words.replace(/[?!،؟.,]/g, ' ') + ' ').includes(
        ' ' + name.toLowerCase() + ' ',
      ),
    )
  if (skill)
    return {
      target: 'skills',
      answer: t(
        'Mohamed’s CV lists ' + skill[0] + ' among his skills.',
        skill[0] + ' من أدوات محمد.',
      ),
    }
  const introTopic = topics[topics.length - 1]
  if (introTopic[0].test(words))
    return { target: introTopic[1], answer: introTopic[2] }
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
  cloud?: boolean
}
type ChatProps = {
  callRequested: boolean
  home: React.RefObject<HTMLDivElement | null>
  box: React.RefObject<HTMLDialogElement | null>
  inPanel: boolean
  mini: boolean
  onChange: (value: 'closed' | 'open' | 'mini') => void
}
const welcome = [
  'السلام عليكم، أنا محمد عطوان، مهندس ذكاء اصطناعي.',
  'في هواوي كلاود بساعد الشركات تصمّم وتختبر حلول الذكاء الاصطناعي. ببني مساعدين يجاوبوا من مستنداتك، وبطوّر أنظمة بتفهم الكلام المصري حتى وسط الدوشة.',
  'كيف بقدر أساعدك اليوم؟',
]
const intro = welcome.join(' ')
const languageOf = (s: string) => (/\p{Script=Arabic}/u.test(s) ? 'ar' : 'en')
const synth = window.speechSynthesis
const canRecord =
  typeof MediaRecorder !== 'undefined' &&
  !!navigator.mediaDevices?.getUserMedia &&
  typeof AudioContext !== 'undefined'
const labels: Record<string, string> = {
  about: 'About Mohamed',
  experience: 'Experience',
  certificates: 'Huawei certifications',
  services: 'Services',
  projects: 'Projects',
  skills: 'Skills',
  blog: 'Blog',
  testimonials: 'Testimonials',
  contact: 'Contact Mohamed',
}
export default function Guide({
  callRequested,
  home,
  box,
  inPanel,
  mini,
  onChange,
}: ChatProps) {
  const [host] = useState(() => document.createElement('div'))
  const [calling, setCalling] = useState(callRequested)
  const [checked, setChecked] = useState(false)
  const [next, setNext] = useState(false)
  const [turns, setTurns] = useState<Turn[]>([])
  const language = useRef<'en' | 'ar' | undefined>(undefined)
  const [details, setDetails] = useState(false)
  const audible = useRef(true)
  const [viewport, setViewport] = useState(() => ({
    height: window.visualViewport?.height || innerHeight,
    lift: 0,
  }))
  useLayoutEffect(() => {
    // Keep one portal container across native modal boundaries so audio and requests survive.
    const parent = inPanel ? box.current : home.current
    host.style.display = 'contents'
    parent?.appendChild(host)
    return () => host.remove()
  }, [host, inPanel, home, box])
  useEffect(() => {
    const vv = window.visualViewport
    const resize = () => {
      const height = vv?.height || innerHeight
      const bottom = inPanel
        ? (box.current?.getBoundingClientRect().bottom ?? innerHeight)
        : innerHeight
      setViewport({
        height,
        lift: Math.max(0, bottom - height - (vv?.offsetTop || 0)),
      })
    }
    vv?.addEventListener('resize', resize)
    vv?.addEventListener('scroll', resize)
    return () => {
      vv?.removeEventListener('resize', resize)
      vv?.removeEventListener('scroll', resize)
    }
  }, [inPanel, box])

  const { dock, handle } = useChatMove(mini, inPanel)
  const [query, setQuery] = useState('')
  const [pending, setPending] = useState('')
  const [loadingVoice, setLoadingVoice] = useState(false)
  const [regional, setRegional] = useState(false)
  const [available, setAvailable] = useState(false)
  const [approved, setApproved] = useState(false)
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [spoken, setSpoken] = useState(true)
  const [warning, setWarning] = useState('')
  const [until, setUntil] = useState(0)
  const mic = useRef<Dictation | null>(null)
  const recorder = useRef<ReturnType<typeof record> | null>(null)
  const voice = useRef<SpeechSynthesisUtterance | null>(null)
  const player = useRef<HTMLAudioElement | null>(null)

  const request = useRef<AbortController | null>(null)
  const thread = useRef<HTMLDivElement>(null)
  const online = available && approved && !until
  const activeMic = online && canRecord
  const stop = useCallback(() => {
    setNext(false)
    if (player.current) {
      player.current.pause()
      player.current = null
    }
    if (voice.current) {
      voice.current = null
      synth?.cancel()
    }
    setSpeaking(false)
  }, [])
  const speak = useCallback(
    (text: string, arabic = false, data = '') => {
      stop()
      function local() {
        if (!synth) {
          setCalling(false)
          setWarning('Voice unavailable. The answer is here in chat.')
          return
        }
        const line = new SpeechSynthesisUtterance(text)
        line.lang = arabic ? 'ar-EG' : 'en-US'
        voice.current = line
        line.onstart = () => {
          if (voice.current === line) setSpeaking(true)
        }
        line.onend = () => {
          if (voice.current === line) {
            voice.current = null
            setSpeaking(false)
            setNext(true)
          }
        }
        line.onerror = () => {
          if (voice.current === line) {
            setSpeaking(false)
            setCalling(false)
            if (text !== intro)
              setWarning('Audio unavailable. Read the answer in chat.')
          }
        }
        synth.speak(line)
      }
      if (!data && text !== intro) return local()
      const sound = new Audio(
        text === intro ? '/atwan-eg.mp3' : 'data:audio/wav;base64,' + data,
      )
      player.current = sound
      sound.onended = () => {
        if (player.current === sound) {
          player.current = null
          setSpeaking(false)
          setNext(true)
        }
      }
      sound.onplaying = () => {
        if (player.current === sound) setSpeaking(true)
      }
      void sound.play().catch(() => {
        if (player.current === sound) {
          player.current = null
          local()
        }
      })
    },
    [stop],
  )
  function cancelMic() {
    const audio = mic.current
    mic.current = null
    audio?.abort()
    recorder.current?.abort()
    recorder.current = null
    setListening(false)
  }
  function endCall() {
    setCalling(false)
    cancelMic()
    stop()
  }
  function reset() {
    setCalling(false)
    request.current?.abort()
    request.current = null
    cancelMic()
    stop()

    language.current = undefined
    setTurns([])
    setWarning('')
    setQuery('')
    setPending('')
    setLoadingVoice(false)
  }
  useEffect(() => {
    const controller = new AbortController()
    void fetch('/api/atwan', { signal: controller.signal, cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (!controller.signal.aborted) {
          setChecked(true)
          setAvailable(data.enabled === true)
          setRegional(data.regional === true)
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setCalling(false)
      })
    const timer = window.setTimeout(() => {
      if (audible.current) speak(intro, true)
    }, 0)
    return () => {
      controller.abort()
      clearTimeout(timer)
      request.current?.abort()
      request.current = null
      const current = mic.current
      mic.current = null
      current?.abort()
      recorder.current?.abort()
      if (player.current) {
        player.current.pause()
        player.current = null
      }
      if (voice.current) {
        voice.current = null
        synth?.cancel()
      }
    }
  }, [speak])
  useEffect(() => {
    if (!until) return
    const timer = setTimeout(
      () => {
        setUntil(0)
        setWarning('')
      },
      Math.max(0, until - Date.now()),
    )
    return () => clearTimeout(timer)
  }, [until])
  useEffect(() => {
    if (thread.current) thread.current.scrollTop = thread.current.scrollHeight
  }, [turns, pending, mini, viewport, inPanel])
  async function ask(raw: string, audio?: string) {
    const input = raw.trim()
    if ((!input && !audio) || request.current) return
    cancelMic()
    stop()
    setWarning('')

    setQuery('')
    setDetails(false)
    if (input) language.current ??= languageOf(input)
    function add(q: string, answer: string, target: string, cloud: boolean) {
      language.current ??= languageOf(q)
      const arabic = language.current === 'ar'
      setTurns([
        ...turns.slice(-19),
        { input: q, answer, target, arabic, cloud },
      ])

      setPending('')
    }
    function fallback() {
      if (!input) return
      const reply = lookup(input, language.current === 'ar')
      add(input, reply.answer, reply.target, false)
      if (audible.current && !approved)
        speak(reply.answer, language.current === 'ar')
    }
    if (!online) return fallback()
    const controller = new AbortController()
    request.current = controller
    setPending(input || 'Voice message')
    const timeout = setTimeout(() => controller.abort(), 30000)
    let answered = false,
      voiceReceived = false,
      replyText = ''
    try {
      const res = await fetch('/api/atwan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          question: input,
          audio,
          consent: true,
          voice: audible.current,
          language: language.current,
          history: turns
            .filter((t) => t.cloud)
            .slice(-3)
            .map((t) => t.input + ' → ' + t.answer),
        }),
      })
      const reader = res.body?.pipeThrough(new TextDecoderStream()).getReader()
      if (!reader) throw Error()
      let buffer = ''
      for (;;) {
        const { value, done } = await reader.read()
        if (request.current !== controller) return
        buffer += value || ''
        const lines = buffer.split('\n')
        buffer = done ? '' : lines.pop()!
        for (const line of lines.filter(Boolean)) {
          const part = JSON.parse(line)
          if (part.error) {
            setCalling(false)
            if (!answered && part.retryAfter)
              setUntil(Date.now() + part.retryAfter * 1000)
            const note =
              part.error === 'LIMIT'
                ? 'Limit reached. Retry in ' + part.retryAfter + 's.'
                : part.error === 'UNCLEAR'
                  ? 'I couldn’t hear that.'
                  : 'Gemini unavailable.'
            setWarning(
              (answered
                ? 'Voice unavailable. Answer shown in chat.'
                : note +
                  (audio
                    ? ' Please type your question.'
                    : ' Using profile search.')) +
                (part.id ? ' · ' + part.id : ''),
            )
            if (!answered) fallback()
            return
          }
          if (part.answer && !answered) {
            add(input || part.transcript, part.answer, part.target, true)
            answered = true
            replyText = part.answer
            setLoadingVoice(spoken && audible.current)
          }
          if (part.audio && answered && audible.current) {
            voiceReceived = true
            speak(replyText, language.current === 'ar', part.audio)
          }
        }
        if (done) break
      }
      if (!answered || (spoken && audible.current && !voiceReceived))
        throw Error()
    } catch {
      if (request.current !== controller) return
      setCalling(false)
      setWarning(
        answered
          ? 'Audio unavailable. Answer shown in chat.'
          : audio
            ? 'Voice unavailable. Please type your question.'
            : 'Connection unavailable. Using profile search.',
      )
      if (!answered) fallback()
    } finally {
      clearTimeout(timeout)
      if (request.current === controller) {
        request.current = null
        setPending('')
        setLoadingVoice(false)
      }
    }
  }
  const autoListen = useEffectEvent(() => {
    if (
      !document.hidden &&
      !query &&
      !mic.current &&
      !recorder.current &&
      !request.current &&
      audible.current
    )
      dictate()
  })
  const onHidden = useEffectEvent(() => {
    if (document.hidden) endCall()
  })
  useEffect(() => {
    document.addEventListener('visibilitychange', onHidden)
    return () => document.removeEventListener('visibilitychange', onHidden)
  }, [])
  useEffect(() => {
    if (
      !(activeMic || recognition) ||
      !calling ||
      !checked ||
      !next ||
      !spoken ||
      pending ||
      loadingVoice ||
      listening ||
      until ||
      (available && !approved)
    )
      return
    const delay = window.setTimeout(() => autoListen(), 350)
    return () => clearTimeout(delay)
  }, [
    activeMic,
    calling,
    checked,
    next,
    spoken,
    pending,
    loadingVoice,
    listening,
    available,
    approved,
    until,
  ])
  function dictate() {
    if (listening) {
      if (recorder.current) recorder.current.finish()
      else cancelMic()
      return
    }
    stop()
    setWarning('')
    setListening(true)
    function failed() {
      setCalling(false)
      cancelMic()
      setWarning('Microphone unavailable. Type your question instead.')
    }
    if (activeMic) {
      recorder.current = record(
        (data) => {
          recorder.current = null
          void ask('', data)
        },
        failed,
        () => {
          endCall()
          setWarning('No speech detected. Tap the mic to resume.')
        },
      )
      return
    }
    if (!recognition) return failed()
    const audio = new recognition()
    mic.current = audio
    audio.lang =
      language.current === 'ar'
        ? 'ar-EG'
        : language.current === 'en'
          ? 'en-US'
          : navigator.language.startsWith('ar')
            ? 'ar-EG'
            : 'en-US'
    audio.onresult = (e) => {
      if (mic.current === audio) void ask(e.results[0][0].transcript)
    }
    audio.onerror = () => {
      if (mic.current === audio) failed()
    }
    audio.onend = () => {
      if (mic.current === audio) {
        mic.current = null
        setCalling(false)
        setListening(false)
      }
    }
    try {
      audio.start()
    } catch {
      failed()
    }
  }

  const busy = !!pending || loadingVoice
  const state = listening
    ? 'Listening'
    : pending
      ? 'Thinking'
      : loadingVoice
        ? 'Preparing audio'
        : speaking
          ? 'Speaking'
          : 'Ready'
  const mute = (
    <button
      type="button"
      className="atIcon"
      aria-label={spoken ? 'Voice off' : 'Voice on'}
      title={spoken ? 'Voice off' : 'Voice on'}
      onClick={() => {
        audible.current = !spoken
        if (spoken) {
          endCall()
          setLoadingVoice(false)
          if (loadingVoice) {
            request.current?.abort()
            request.current = null
          }
        }
        setSpoken(!spoken)
      }}
    >
      {spoken ? <Volume2 /> : <VolumeX />}
    </button>
  )
  const status = (
    <span className="atPulse" data-live={state !== 'Ready'} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  )
  const transport = (
    <button
      type="button"
      className="atIcon atMic"
      aria-pressed={listening}
      aria-label={listening ? 'Finish recording' : 'Speak'}
      disabled={busy}
      onClick={() => {
        if (!listening && spoken) setCalling(true)
        dictate()
      }}
    >
      {listening ? <Square /> : <Mic />}
    </button>
  )
  const hangup = calling && (activeMic || recognition) && (
    <button
      type="button"
      className="atIcon hangup"
      aria-label="End call"
      title="End call"
      onClick={() => {
        endCall()
        audible.current = false
        setSpoken(false)
      }}
    >
      <PhoneOff />
    </button>
  )
  const miniView = (
    <div className="atMini">
      <button
        {...handle}
        aria-label="Restore chat"
        onClick={() => onChange('open')}
      >
        {status}
        <span>{state === 'Ready' ? 'Atwan' : state}</span>
      </button>
      {listening && transport}
      {hangup}
      {mute}
    </div>
  )
  return createPortal(
    <div
      ref={dock}
      className={'atDock' + (inPanel ? ' inPanel' : '')}
      style={
        {
          '--chatView': viewport.height + 'px',
          '--lift': viewport.lift + 'px',
        } as React.CSSProperties
      }
      onClick={(e) => e.stopPropagation()}
    >
      {mini ? (
        miniView
      ) : (
        <section className="atChat" aria-label="Talk to Atwan">
          <div className="atHead" {...handle}>
            <div className="atPhoto">
              <img
                decoding="async"
                src="/about.jpg"
                alt=""
                width="44"
                height="44"
              />
            </div>
            <div className="atIdentity">
              <strong>Atwan</strong>
              <span role="status">
                {status}
                {state === 'Ready' ? 'AI assistant' : state}
              </span>
            </div>
            {mute}
            <button
              className="atIcon"
              aria-label="Minimize chat"
              onClick={() => onChange('mini')}
            >
              <Minus />
            </button>
            <button
              className="atIcon"
              aria-label="Close chat"
              onClick={() => {
                reset()
                onChange('closed')
              }}
            >
              <X />
            </button>
          </div>
          <div
            className="atThread"
            role="log"
            aria-label="Conversation"
            ref={thread}
          >
            <div className="atHello" lang="ar" dir="rtl">
              <strong>{welcome[0]}</strong>
              <p>{welcome[1]}</p>
              <b>{welcome[2]}</b>
            </div>
            {turns.map(({ input, answer, arabic, target }, i) => (
              <div key={i} className="atPair">
                <p className="atQuestion" dir="auto">
                  {input}
                </p>
                <p
                  className="atReply"
                  dir={arabic ? 'rtl' : 'ltr'}
                  lang={arabic ? 'ar' : 'en'}
                >
                  {answer}
                </p>
                {target && (
                  <a
                    href={target === 'cv' ? profile.resume : '#' + target}
                    target={target === 'cv' ? '_blank' : undefined}
                    rel="noreferrer"
                    onClick={() => onChange('mini')}
                  >
                    {target === 'cv'
                      ? 'View CV'
                      : labels[target.split('/')[0]] || 'Explore'}
                    <ArrowUpRight />
                  </a>
                )}
              </div>
            ))}
            {pending && (
              <div className="atPair">
                <p className="atQuestion" dir="auto">
                  {pending}
                </p>
                <span className="atTyping">{status} Thinking…</span>
              </div>
            )}
          </div>
          {calling &&
            checked &&
            (online || !available) &&
            (activeMic || recognition) && (
              <div className="atCall">
                <span>
                  {listening
                    ? 'Listening · Speak now'
                    : pending || loadingVoice
                      ? 'Call active'
                      : 'Mic opens after playback'}
                  {!activeMic && ' · Browser dictation'}
                </span>
                {hangup}
              </div>
            )}
          {available && !approved && (
            <label className="atConsent">
              <input
                type="checkbox"
                onChange={() => {
                  cancelMic()
                  setApproved(true)
                  if (audible.current && !query && !turns.length)
                    setCalling(true)
                  setWarning('')
                }}
              />
              <span>
                Enable Gemini · I’m 18+ and agree to send text and voice to
                Google for processing and possible model improvement. In voice
                mode, the mic opens after each reply.
              </span>
            </label>
          )}
          {details && (
            <div className="atInfo">
              <p>
                {online
                  ? 'Gemini uses the last three exchanges. Avoid sharing private details.'
                  : regional
                    ? 'Gemini is unavailable in this region. Answers come from a local profile search.'
                    : 'Local profile search is active.'}{' '}
                {!activeMic &&
                  recognition &&
                  'Your browser may process voice online.'}
              </p>
              {approved && (
                <button
                  onClick={() => {
                    reset()
                    setApproved(false)
                    setDetails(false)
                  }}
                >
                  Use local search
                </button>
              )}
            </div>
          )}
          {warning && (
            <div className="atNotice" role="status">
              {warning}
            </div>
          )}
          <form
            className="atComposer"
            onSubmit={(e) => {
              e.preventDefault()
              void ask(query)
            }}
          >
            {(activeMic || recognition) && transport}
            {listening ? (
              <>
                <span className="atListening">Listening…</span>
                <button
                  type="button"
                  className="atIcon"
                  aria-label="Cancel recording"
                  onClick={endCall}
                >
                  <X />
                </button>
              </>
            ) : (
              <>
                <input
                  dir="auto"
                  aria-label="Question"
                  placeholder="Message Atwan…"
                  autoComplete="off"
                  maxLength={700}
                  value={query}
                  onChange={(e) => {
                    if (e.currentTarget.value) setCalling(false)
                    setQuery(e.currentTarget.value)
                  }}
                />
                <button
                  className="atIcon atSend"
                  aria-label="Send question"
                  disabled={!query.trim() || busy}
                >
                  <ArrowUp />
                </button>
              </>
            )}
          </form>
          <div className="atFoot">
            <button
              aria-expanded={details}
              onClick={() => setDetails(!details)}
            >
              <Info />
              {online
                ? 'Gemini AI'
                : approved
                  ? 'Profile search'
                  : 'About this chat'}
            </button>
            {(turns.length > 0 || pending) && (
              <button onClick={reset}>
                <RotateCcw />
                New chat
              </button>
            )}
          </div>
        </section>
      )}
    </div>,
    host,
  )
}
