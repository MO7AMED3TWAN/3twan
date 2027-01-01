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
import { profile } from './profile'
import './Guide.css'
import { record } from './agentAudio'
import { lookup, languageOf, isBusiness } from './conversation'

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
export type Turn = {
  input: string
  answer: string
  target: string
  arabic: boolean
  cloud?: boolean
  id: number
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
function Reveal({ text }: { text: string }) {
  const words = text.match(/\S+\s*/gu) || []
  return (
    <>
      {words.map((word, i) => (
        <span
          key={i}
          className="atWord"
          style={{
            animationDelay: Math.min(90, 2000 / words.length) * i + 'ms',
          }}
        >
          {word}
        </span>
      ))}
    </>
  )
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
  const serial = useRef(0)
  const [seen, setSeen] = useState(0)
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
  const [blocked, setBlocked] = useState(false)
  const [voiceUntil, setVoiceUntil] = useState(() => {
    try {
      const deadline = Number(sessionStorage.getItem('atwan.voiceRetry'))
      if (deadline > Date.now() && deadline <= Date.now() + 86400000)
        return deadline
    } catch {
      /* Storage is optional. */
    }
    return 0
  })
  const [until, setUntil] = useState(0)
  const mic = useRef<Dictation | null>(null)
  const recorder = useRef<ReturnType<typeof record> | null>(null)

  const player = useRef<HTMLAudioElement | null>(null)

  const request = useRef<AbortController | null>(null)
  const thread = useRef<HTMLDivElement>(null)
  const online = available && approved && !until
  const voiceReady = online && spoken && !voiceUntil
  const activeMic = online && canRecord
  const shared = useRef<HTMLAudioElement | null>(null)
  const playback = useRef(0)
  const stop = useCallback(() => {
    playback.current++
    setBlocked(false)
    setNext(false)
    if (player.current) {
      player.current.onended = null
      player.current.onplaying = null
      player.current.onerror = null
      player.current.pause()
      player.current = null
    }
    setSpeaking(false)
  }, [])
  const play = useCallback((sound: HTMLAudioElement) => {
    const id = ++playback.current
    player.current = sound
    setBlocked(false)
    sound.onended = () => {
      if (playback.current !== id) return
      player.current = null
      setSpeaking(false)
      setNext(true)
    }
    sound.onplaying = () => {
      if (playback.current === id) setSpeaking(true)
    }
    const fail = (e?: unknown) => {
      if (playback.current !== id) return
      playback.current++
      setSpeaking(false)
      if (e instanceof DOMException && e.name === 'NotAllowedError') {
        setBlocked(true)
        return
      }
      player.current = null
      setCalling(false)
      setWarning('Audio unavailable. Keep typing here.')
      setVoiceUntil(Date.now() + 10000)
    }
    sound.onerror = () => fail()
    void sound.play().catch(fail)
  }, [])
  const speak = useCallback(
    (data?: string) => {
      stop()
      // Reuse a single element so a playback grant survives subsequent turns on mobile.
      const sound = (shared.current ??= new Audio())
      sound.src = data ? 'data:audio/wav;base64,' + data : '/atwan-eg.mp3'
      play(sound)
    },
    [stop, play],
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
    let retry = 0
    async function check() {
      try {
        const r = await fetch('/api/atwan', {
          signal: controller.signal,
          cache: 'no-store',
        })
        if (!r.ok) throw Error()
        const data = await r.json()
        if (controller.signal.aborted) return
        setChecked(true)
        setAvailable(data.enabled === true)
        if (data.voiceRetry > 0) {
          const retry = Date.now() + data.voiceRetry * 1000
          setVoiceUntil((previous) => Math.max(previous, retry))
        }
        setRegional(data.regional === true)
        if (!data.enabled && !data.regional)
          retry = window.setTimeout(check, 60000)
      } catch {
        if (controller.signal.aborted) return
        setChecked(true)
        setCalling(false)
        retry = window.setTimeout(check, 20000)
      }
    }
    void check()
    const timer = window.setTimeout(() => {
      if (audible.current) speak()
    }, 0)
    return () => {
      controller.abort()
      clearTimeout(retry)
      clearTimeout(timer)
      stop()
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
    }
  }, [speak, stop])
  useEffect(() => {
    try {
      if (voiceUntil)
        sessionStorage.setItem('atwan.voiceRetry', String(voiceUntil))
      else sessionStorage.removeItem('atwan.voiceRetry')
    } catch {
      /* Private tabs may disable session storage. */
    }
    if (!voiceUntil) return
    const timer = setTimeout(
      () => {
        setVoiceUntil(0)
        setWarning('')
      },
      Math.max(0, voiceUntil - Date.now()),
    )
    return () => clearTimeout(timer)
  }, [voiceUntil])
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
    if (input) language.current = languageOf(input)
    const offeredContact = turns.some((t) => t.target === 'contact')
    function add(q: string, answer: string, target: string, cloud: boolean) {
      language.current = languageOf(q)
      const arabic = language.current === 'ar'
      const id = ++serial.current
      setTurns([
        ...turns.slice(-19),
        { input: q, answer, target, arabic, cloud, id },
      ])

      setPending('')
    }
    function fallback() {
      if (!input) return
      const reply = lookup(
        input,
        language.current === 'ar',
        !offeredContact && turns.slice(-3).some((t) => isBusiness(t.input)),
        {
          previousAnswers: turns.slice(-3).map((t) => t.answer),
          recent: turns.slice(-3).map((t) => t.input),
          offered: offeredContact,
        },
      )
      add(input, reply.answer, reply.target, false)
      setCalling(false)
    }
    if (!online) return fallback()
    const wantsVoice = audible.current && !voiceUntil
    const controller = new AbortController()
    request.current = controller
    setPending(input || 'Voice message')
    const timeout = setTimeout(() => controller.abort(), 30000)
    let answered = false,
      voiceReceived = false
    try {
      const res = await fetch('/api/atwan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          question: input,
          audio,
          consent: true,
          voice: wantsVoice,
          offeredContact,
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
            if (answered)
              setVoiceUntil(Date.now() + (part.retryAfter || 12) * 1000)
            if (!answered && part.error !== 'UNCLEAR')
              setUntil(Date.now() + (part.retryAfter || 10) * 1000)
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
            setLoadingVoice(wantsVoice && audible.current)
          }
          if (part.audio && answered && audible.current) {
            voiceReceived = true
            speak(part.audio)
          }
        }
        if (done) break
      }
      if (!answered || (wantsVoice && audible.current && !voiceReceived))
        throw Error()
    } catch {
      if (request.current !== controller) return
      setCalling(false)
      if (answered) setVoiceUntil(Date.now() + 12000)
      else setUntil(Date.now() + 10000)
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
      !voiceReady ||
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
    const delay = window.setTimeout(() => autoListen(), 170)
    return () => clearTimeout(delay)
  }, [
    activeMic,
    voiceReady,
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
  const retryTime = voiceUntil
    ? new Date(voiceUntil).toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    : ''
  const mode = !spoken
    ? 'Voice off'
    : !checked
      ? 'Connecting'
      : regional
        ? 'Text only'
        : voiceUntil
          ? 'Text only'
          : !available || until
            ? 'Text · Retrying'
            : !approved
              ? 'Enable Gemini'
              : 'Voice ready'
  const state = blocked
    ? 'Tap to play'
    : listening
      ? 'Listening'
      : pending
        ? 'Thinking'
        : loadingVoice
          ? 'Preparing audio'
          : speaking
            ? 'Speaking'
            : mode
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
    <span
      className="atPulse"
      data-live={speaking || listening || busy}
      aria-hidden="true"
    >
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
        <img
          className="atMiniFace"
          src="/about.jpg"
          alt=""
          draggable={false}
          width="38"
          height="38"
        />
        <span className="atMiniLabel">
          Atwan<small role="status">{state}</small>
        </span>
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
              <strong>
                Atwan <small>AI</small>
              </strong>
              <span role="status">
                {status}
                {state}
              </span>
            </div>
            {mute}
            <button
              className="atIcon"
              aria-label="Minimize chat"
              onClick={() => {
                setSeen(serial.current)
                onChange('mini')
              }}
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
            {turns.map(({ input, answer, arabic, target, id }, i) => (
              <div key={id} className="atPair">
                <p className="atQuestion" dir="auto">
                  {input}
                </p>
                <p
                  className="atReply"
                  dir={arabic ? 'rtl' : 'ltr'}
                  lang={arabic ? 'ar' : 'en'}
                >
                  {i === turns.length - 1 && id > seen ? (
                    <Reveal text={answer} />
                  ) : (
                    answer
                  )}
                </p>
                {target === 'contact' ? (
                  <div className="atContact" dir="ltr">
                    <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                      WhatsApp · {profile.phone}
                      <ArrowUpRight />
                    </a>
                    <a href={'mailto:' + profile.email}>
                      {profile.email}
                      <ArrowUpRight />
                    </a>
                  </div>
                ) : (
                  target && (
                    <a
                      href={target === 'cv' ? profile.resume : '#' + target}
                      target={target === 'cv' ? '_blank' : undefined}
                      rel="noreferrer"
                      onClick={() => {
                        setSeen(serial.current)
                        onChange('mini')
                      }}
                    >
                      {target === 'cv'
                        ? 'View CV'
                        : labels[target.split('/')[0]] || 'Explore'}
                      <ArrowUpRight />
                    </a>
                  )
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
            voiceReady &&
            !blocked &&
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
                  if (
                    !player.current &&
                    !turns.length &&
                    audible.current &&
                    !query
                  )
                    setNext(true)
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
          {blocked && (
            <button
              className="atReplay"
              onClick={() => {
                if (player.current) play(player.current)
              }}
            >
              <Volume2 /> Tap to play audio
            </button>
          )}
          {!!voiceUntil && spoken && available && approved && (
            <div className="atNotice" role="status">
              Chat is active. Voice will retry on your next message after{' '}
              {retryTime} (local time).
            </div>
          )}
          {warning && !voiceUntil && (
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
