import {
  type CSSProperties,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
} from 'react'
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
  MousePointerClick,
  Shrink,
  Sparkle,
  Pause,
  Play,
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
  blog: ['Blog', NotebookPen, 654, 568],
  testimonials: ['Testimonials', MessageSquareQuote, 284, 603],
  contact: ['Contact', Mail, 101, 486],
} as const
const pages = {
  ...panels,
  assistant: ['Atwan assistant'],
  certificates: ['Huawei certifications'],
} as const
const Content = lazy(() => import('./Content'))
const Sculpture = lazy(() =>
  import('./Orbit').catch(() => ({ default: () => <></> })),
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
  paused,
  onMotion,
}: {
  night: boolean
  explore: boolean
  onExplore: () => void
  covered: boolean
  paused: boolean
  onMotion: () => void
}) {
  const [active, setActive] = useState('')
  const [ready, setReady] = useState(false)
  const [dragging, setDragging] = useState(false)
  const pose = useRef({ pitch: 0, yaw: 0, x: 0, y: 0 })
  const grab = useRef({ id: -1, x: 0, y: 0, yaw: 0, pitch: 0, moved: false })
  const controller = useRef<HTMLButtonElement>(null)
  const target = active ? panels[active as keyof typeof panels] : null

  const label = explore ? 'Hide sections' : 'Explore portfolio'
  function toggle() {
    setActive('')
    onExplore()
  }
  function keyboard(e: React.KeyboardEvent<HTMLButtonElement>) {
    const step = Math.PI / 9
    if (e.key === 'ArrowRight') pose.current.yaw += step
    else if (e.key === 'ArrowLeft') pose.current.yaw -= step
    else if (e.key === 'ArrowUp')
      pose.current.pitch = Math.max(-1.1, pose.current.pitch - step)
    else if (e.key === 'ArrowDown')
      pose.current.pitch = Math.min(1.1, pose.current.pitch + step)
    else if (e.key === 'Home') pose.current.pitch = pose.current.yaw = 0
    else return
    e.preventDefault()
  }
  useEffect(() => {
    if (!explore) return
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !covered)
        controller.current?.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [explore, covered])
  return (
    <nav
      className={[
        'galaxy',
        ready ? 'rendered' : '',
        dragging ? 'turning' : '',
      ].join(' ')}
      aria-label="Explore portfolio"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const box = e.currentTarget.getBoundingClientRect()
        pose.current.x = (e.clientX - box.left) / box.width - 0.5
        pose.current.y = (e.clientY - box.top) / box.height - 0.5
      }}
      onPointerLeave={() => {
        pose.current.x = pose.current.y = 0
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
      </div>
      <Suspense fallback={null}>
        <Sculpture
          pose={pose}
          night={night}
          expanded={explore}
          focus={target ? [target[2], target[3]] : null}
          paused={paused}
          covered={covered}
          onReady={setReady}
        />
      </Suspense>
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
      <button
        className="portal"
        ref={controller}
        aria-label={
          explore ? 'Hide sections on brain' : 'Show sections on brain'
        }
        aria-controls="sections"
        aria-expanded={explore}
        aria-describedby="gesture"
        onKeyDown={keyboard}
        onPointerDown={(e) => {
          if (e.button !== 0 || !e.isPrimary) return
          grab.current = {
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            yaw: pose.current.yaw,
            pitch: pose.current.pitch,
            moved: false,
          }
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          const g = grab.current
          if (g.id !== e.pointerId || !ready) return
          const dx = e.clientX - g.x,
            dy = e.clientY - g.y
          if (!g.moved && Math.hypot(dx, dy) < 7) return
          if (!g.moved) {
            g.moved = true
            setDragging(true)
          }
          const speed = (Math.PI / e.currentTarget.clientWidth) * 1.35
          pose.current.yaw = g.yaw + dx * speed
          pose.current.pitch = Math.min(
            1.1,
            Math.max(-1.1, g.pitch + dy * speed),
          )
        }}
        onLostPointerCapture={(e) => {
          if (e.pointerId === grab.current.id) {
            grab.current.id = -1
            setDragging(false)
          }
        }}
        onClick={(e) => {
          if (!e.detail || !grab.current.moved) toggle()
        }}
      />
      <div id="sections" inert={!explore} aria-hidden={!explore}>
        {Object.entries(panels).map(([id, [name, Icon, x, y]], i) => (
          <a
            href={'#' + id}
            key={id}
            className={'satellite ' + id}
            style={
              {
                '--home-x': x / 8.6 + '%',
                '--home-y': y / 7.2 + '%',
                '--order': i,
              } as CSSProperties
            }
            onPointerEnter={(e) => {
              if (e.pointerType !== 'touch') setActive(id)
            }}
            onPointerLeave={() => setActive('')}
            onFocus={() => setActive(id)}
            onBlur={() => setActive('')}
          >
            <Icon />
            {name}
          </a>
        ))}
      </div>
      <div className="gesture">
        <button
          className="mapSwitch"
          onClick={toggle}
          aria-controls="sections"
          aria-expanded={explore}
        >
          {explore ? <Shrink /> : <MousePointerClick />}
          {label}
        </button>
        <span id="gesture">
          {ready ? (
            <>
              Drag to rotate
              <span className="sr-only">
                . Use arrow keys to rotate and Home to reset.
              </span>
            </>
          ) : (
            'Tap the brain'
          )}
        </span>
        {ready && (
          <button
            className="motion"
            title={paused ? 'Play animation' : 'Pause animation'}
            aria-label={paused ? 'Play animation' : 'Pause animation'}
            onClick={onMotion}
          >
            {paused ? <Play /> : <Pause />}
          </button>
        )}
      </div>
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
  const [paused, setPaused] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setPaused(motion.matches)
    motion.addEventListener('change', update)
    return () => motion.removeEventListener('change', update)
  }, [])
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
        paused ? 'still' : '',
        key === 'assistant' ? 'talking' : '',
      ].join(' ')}
    >
      <Cosmos night={night} paused={!!key || paused} />
      <div className="stage">
        <header className="top">
          <a
            className="wordmark"
            href="#"
            aria-label="Atwan home"
            onClick={() => setExplore(false)}
          >
            <img
              src={night ? '/3TWAN-Night.svg' : '/3TWAN-Logo.svg'}
              alt="ع TWAN"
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
            paused={paused}
            onMotion={() => setPaused((v) => !v)}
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
