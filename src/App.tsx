import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Blocks,
  BriefcaseBusiness,
  FolderKanban,
  Github,
  Globe2,
  Layers,
  Mail,
  MessageSquareQuote,
  Mic,
  Moon,
  NotebookPen,
  Sun,
  UserRound,
  X,
  Linkedin,
  FileText,
  Orbit as OrbitIcon,
  Rotate3D,
  Sparkle,
  Undo2,
  Pause,
  Play,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'
import { paths } from './marks'
import { profile } from './portfolio'
import Cosmos from './Cosmos'
import type { Turn } from './Guide'
import './App.css'

// Anchor points in the 860 × 720 orbital map. All links are native hash routes.
const panels = {
  about: ['About', UserRound, 100, 202],
  experience: ['Experience', BriefcaseBusiness, 310, 88],
  skills: ['Skills', Layers, 566, 88],
  services: ['Services', Blocks, 746, 204],
  projects: ['Projects', FolderKanban, 765, 422],
  blog: ['Blog', NotebookPen, 668, 582],
  testimonials: ['Testimonials', MessageSquareQuote, 321, 633],
  contact: ['Contact', Mail, 101, 486],
} as const
const pages = {
  ...panels,
  assistant: ['3TWAN assistant'],
  certificates: ['Huawei certifications'],
} as const
const Content = lazy(() => import('./Content'))
const Sculpture = lazy(() =>
  import('./Orbit').catch(() => ({
    default: () => (
      <p role="alert">Could not load 3D. Return to the portfolio and retry.</p>
    ),
  })),
)

function CairoTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="location">
      <Globe2 />
      Cairo, Egypt <i />{' '}
      <time>
        {now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Africa/Cairo',
        })}
      </time>
    </span>
  )
}

function Galaxy({
  night,
  explore,
  onExplore,
  covered,
}: {
  night: boolean
  explore: boolean
  onExplore: () => void
  covered: boolean
}) {
  const [active, setActive] = useState('')
  const [turn, setTurn] = useState(0)
  const [auto, setAuto] = useState(
    !matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  return (
    <nav
      className="galaxy"
      aria-label="Explore portfolio"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || explore) return
        const el = e.currentTarget,
          box = el.getBoundingClientRect()
        el.style.setProperty(
          '--dx',
          ((e.clientX - box.left) / box.width - 0.5) * 18 + 'px',
        )
        el.style.setProperty(
          '--dy',
          ((e.clientY - box.top) / box.height - 0.5) * 15 + 'px',
        )
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--dx')
        e.currentTarget.style.removeProperty('--dy')
      }}
    >
      <div
        className={'toolSky ' + (active === 'skills' ? 'highlight' : '')}
        aria-hidden="true"
      >
        {(
          [
            'python',
            'fastapi',
            'docker',
            'git',
            'kubernetes',
            'postgresql',
          ] as const
        ).map((mark) => (
          <svg key={mark} viewBox="0 0 24 24" fill="currentColor">
            <path d={paths[mark]} />
          </svg>
        ))}
      </div>
      <div className="visual" aria-hidden="true">
        <img
          className="brain"
          alt=""
          src={night ? '/aurora.webp' : '/universe.webp'}
          fetchPriority="high"
        />
        <span className="nucleus" />
        <span className="flare" />
        {night && (
          <svg className="comets" viewBox="0 0 860 720">
            <path
              pathLength="100"
              d="M732 184 C777 246 512 367 381 411 C302 443 155 490 146 454"
            />
            <path
              pathLength="100"
              d="M732 184 C777 246 512 367 381 411 C302 443 155 490 146 454"
            />
          </svg>
        )}
      </div>
      <svg className="tracks" viewBox="0 0 860 720" aria-hidden="true">
        <ellipse cx="432" cy="356" rx="348" ry="287" strokeDasharray="1 9" />
        <ellipse cx="432" cy="356" rx="348" ry="287" className="hairline" />
        <ellipse
          cx="432"
          cy="356"
          rx="335"
          ry="277"
          className="progress"
          pathLength="100"
        />
        <g className="orbitDot">
          <circle cx="432" cy="356" r="3.1" />
        </g>
        {Object.entries(panels).map(([id, [, , x, y]]) => {
          const tx = x + (432 - x) * 0.36,
            ty = y + (356 - y) * 0.34
          return (
            <g className={active === id ? 'lit' : ''} key={id}>
              <path d={'M' + x + ' ' + y + ' L' + tx + ' ' + ty} />
              <circle cx={tx} cy={ty} r="3" />
              <circle className="pulse" cx={tx} cy={ty} r="7" />
            </g>
          )
        })}
      </svg>
      {!explore && (
        <button
          className="portal"
          aria-label="Explore the brain in 3D"
          onClick={onExplore}
        >
          <span>
            <Rotate3D />
            Enter 3D
          </span>
        </button>
      )}
      {explore && (
        <Suspense
          fallback={
            <div className="building" role="status">
              Mapping neurons…
            </div>
          }
        >
          <Sculpture turn={turn} auto={auto && !covered} night={night} />
        </Suspense>
      )}
      {Object.entries(panels).map(([id, [name, Icon, x, y]], i) => (
        <a
          href={'#' + id}
          key={id}
          className={'satellite ' + id}
          style={{
            left: x / 8.6 + '%',
            top: y / 7.2 + '%',
            animationDelay: 0.18 + 0.055 * i + 's',
          }}
          onPointerEnter={() => setActive(id)}
          onPointerLeave={() => setActive('')}
          onFocus={() => setActive(id)}
          onBlur={() => setActive('')}
        >
          <Icon />
          {name}
        </a>
      ))}
      {explore && (
        <div className="rotator">
          <button aria-label="Rotate left" onClick={() => setTurn(turn - 1)}>
            <ArrowLeft />
          </button>
          <button
            aria-label={auto ? 'Pause rotation' : 'Play rotation'}
            onClick={() => setAuto(!auto)}
          >
            {auto ? <Pause /> : <Play />}
          </button>
          <button aria-label="Rotate right" onClick={() => setTurn(turn + 1)}>
            <ArrowRight />
          </button>
          <span>Drag to rotate</span>
        </div>
      )}
    </nav>
  )
}
function App() {
  const [turns, setTurns] = useState<Turn[]>([])
  const [hash, setHash] = useState(location.hash.slice(1))
  const [night, setNight] = useState(
    localStorage.getItem('3twan.theme') !== 'light',
  )
  const [explore, setExplore] = useState(false)
  const [name, slug] = hash.split('/')
  const key = Object.hasOwn(pages, name) ? (name as keyof typeof pages) : null
  const box = useRef<HTMLDialogElement>(null)
  const title = key ? pages[key][0] : ''
  useEffect(() => {
    const update = () => setHash(location.hash.slice(1))
    const keyboard = (e: KeyboardEvent) => {
      if (box.current?.open || e.metaKey || e.ctrlKey || e.altKey || e.repeat)
        return
      if (e.key === 'Escape') setExplore(false)
      if (e.key === '/') {
        e.preventDefault()
        location.hash = 'assistant'
      }
    }
    window.addEventListener('keydown', keyboard)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('hashchange', update)
      window.removeEventListener('keydown', keyboard)
    }
  }, [])
  useEffect(() => {
    const dialog = box.current!
    document.title = title
      ? title + ' | Mohamed Atwan'
      : 'Mohamed Atwan | AI Engineer - NLP & Agentic AI Expert'
    if (title) {
      if (!dialog.open) dialog.showModal()
      dialog.scrollTop = 0
      dialog.querySelector('button')?.focus({ preventScroll: true })
    } else dialog.close()
  }, [title, hash])
  function close() {
    history.replaceState(null, '', location.pathname + location.search)
    setHash('')
  }
  const toggle = () => setExplore((s) => !s)
  return (
    <div
      className={[
        'universe',
        night ? 'night' : 'day',
        key ? 'reading' : '',
        explore ? 'explore' : '',
        key === 'assistant' ? 'talking' : '',
      ].join(' ')}
    >
      <Cosmos night={night} paused={!!key} />
      <div className="stage">
        <header className="top">
          <a
            className="wordmark"
            href="#"
            aria-label="3TWAN home"
            onClick={() => setExplore(false)}
          >
            <img
              src={night ? '/3TWAN-Night.svg' : '/3TWAN-Logo.svg'}
              alt="3TWAN"
            />
          </a>
          <a className="availability" href="#contact">
            Available for projects
          </a>
          <button
            className="switch"
            aria-label={night ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => {
              localStorage.setItem('3twan.theme', night ? 'light' : 'dark')
              setNight(!night)
            }}
          >
            {night ? <Sun /> : <Moon />}
          </button>
          <a href="#contact" className="topCta">
            Let’s talk <ArrowUpRight />
          </a>
        </header>
        <main>
          <div className="intro">
            <div className="specialty">
              <span />
              AI Engineer <i /> NLP Specialist
            </div>
            <h1>
              Mohamed
              <br />
              <em>Atwan</em>
              <Sparkle
                className="signature"
                fill="currentColor"
                strokeWidth={0}
              />
            </h1>
            <p>I build AI agents and speech systems that understand Arabic.</p>
          </div>
          <Galaxy
            night={night}
            explore={explore}
            onExplore={toggle}
            covered={!!key}
          />
          <div className="actions">
            <a className="primary" href="#assistant" aria-keyshortcuts="/">
              <Mic />
              Talk to my AI
              <span className="bars" aria-hidden="true">
                {Array.from({ length: 9 }, (_, i) => (
                  <b
                    key={i}
                    style={{
                      height: [27, 52, 81, 44, 100, 66, 34, 65, 21][i] + '%',
                      animationDelay: -i * 0.24 + 's',
                    }}
                  />
                ))}
              </span>
            </a>
            <a
              className="cv"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              <FileText />
              View CV <ArrowUpRight />
            </a>
          </div>
          <div className="career">
            <a href="#experience">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={paths.huawei} />
              </svg>
              <div>
                <b>Huawei Cloud</b>
                <span>Presales Cloud &amp; AI Solution Architect</span>
              </div>
            </a>
            <div className="credentials">
              <a href="#certificates">
                <Award />6 certifications
              </a>
              <i />
              <a href="#experience">HCDG Organizer</a>
            </div>
          </div>
          <button className="immersive" aria-pressed={explore} onClick={toggle}>
            {explore ? <Undo2 /> : <OrbitIcon />}
            {explore ? 'Exit 3D' : 'Explore in 3D'}
          </button>
        </main>
        <footer>
          <a href={profile.github} rel="noreferrer" target="_blank">
            <Github />
            GitHub <ArrowUpRight />
          </a>
          <a href={profile.linkedin} rel="noreferrer" target="_blank">
            <Linkedin />
            LinkedIn <ArrowUpRight />
          </a>
          <a className="email" href={'mailto:' + profile.email}>
            <Mail />
            Email <ArrowUpRight />
          </a>
          <CairoTime />
        </footer>
        <dialog
          ref={box}
          aria-labelledby="section-heading"
          onCancel={(e) => {
            e.preventDefault()
            close()
          }}
          onClick={(e) => {
            if (e.target === box.current) close()
          }}
        >
          {key && (
            <div className="panel" key={hash}>
              <header>
                <h2 id="section-heading">{title}</h2>
                <button aria-label="Close" onClick={close}>
                  <X />
                </button>
              </header>
              <Suspense fallback={<div role="status">Loading…</div>}>
                <Content section={key} slug={slug} chat={{ turns, setTurns }} />
              </Suspense>
            </div>
          )}
        </dialog>
      </div>
    </div>
  )
}
export default App
