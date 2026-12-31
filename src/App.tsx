import {
  type CSSProperties,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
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
  ChevronDown,
  Moon,
  NotebookPen,
  Sun,
  UserRound,
  X,
  Linkedin,
  FileText,
  MousePointerClick,
  Sparkle,
  Bot,
} from 'lucide-react'
import { paths } from './marks'
import { profile } from './portfolio'
import Cosmos from './Cosmos'
import type { Turn } from './Guide'
import './App.css'
import './Sections.css'

// Anchor points in the 860 × 720 orbital map. All links are native hash routes.
const panels = {
  about: ['About', UserRound, 110, 211],
  experience: ['Experience', BriefcaseBusiness, 295, 92],
  skills: ['Skills', Layers, 561, 92],
  projects: ['Projects', FolderKanban, 744, 211],
  services: ['Services', Blocks, 749, 492],
  testimonials: ['Testimonials', MessageSquareQuote, 565, 619],
  blog: ['Blog', NotebookPen, 293, 619],
  contact: ['Contact', Mail, 113, 492],
} as const
const secondary = {
  certificates: ['Huawei certifications', Award],
  assistant: ['Portfolio search', Bot],
} as const
const pages = { ...panels, ...secondary } as const
const loadContent = () => import('./Content')
const Content = lazy(loadContent)
const Sculpture = lazy(() =>
  import('./Orbit').catch(() => ({ default: () => <></> })),
)

function MoreMenu() {
  const menu = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    function dismiss(e: Event) {
      const root = menu.current
      if (!root?.open) return
      if (e instanceof KeyboardEvent) {
        if (e.key !== 'Escape') return
        e.stopPropagation()
        root.querySelector('summary')?.focus()
      } else if (root.contains(e.target as Node)) return
      root.open = false
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [])
  return (
    <details className="moreMenu" ref={menu}>
      <summary>
        More <ChevronDown />
      </summary>
      <nav aria-label="More destinations">
        {Object.entries(secondary).map(([id, [label, Icon]]) => (
          <a
            key={id}
            href={'#' + id}
            onClick={() => {
              if (menu.current) {
                menu.current.open = false
                menu.current.querySelector('summary')?.focus()
              }
            }}
          >
            <Icon />
            {label}
          </a>
        ))}
      </nav>
    </details>
  )
}

function Galaxy({
  night,
  explore,
  onExplore,
  covered,
  paused,
}: {
  night: boolean
  explore: boolean
  onExplore: () => void
  covered: boolean
  paused: boolean
}) {
  const [active, setActive] = useState('')
  const [ready, setReady] = useState(false)
  const [loadBrain, setLoadBrain] = useState(false)
  // Paint the static brain first. Avoid loading Three.js on unsupported devices or direct section visits.
  useEffect(() => {
    if (loadBrain || covered || !window.WebGL2RenderingContext) return
    const frame = requestAnimationFrame(() => setLoadBrain(true))
    return () => cancelAnimationFrame(frame)
  }, [covered, loadBrain])
  const [dragging, setDragging] = useState(false)
  const pose = useRef({ pitch: 0, yaw: 0, x: 0, y: 0 })
  const grab = useRef({ id: -1, x: 0, y: 0, yaw: 0, pitch: 0, moved: false })
  const controller = useRef<HTMLButtonElement>(null)
  const target = active ? panels[active as keyof typeof panels] : null

  function toggle() {
    setActive('')
    onExplore()
  }
  // Ease back along the shortest arc, including after several full turns.
  const recenter = useRef(0)
  useEffect(() => () => cancelAnimationFrame(recenter.current), [])
  function restore(delay: number) {
    cancelAnimationFrame(recenter.current)
    const p = pose.current
    const start = performance.now() + delay
    const yaw = p.yaw,
      pitch = p.pitch
    const arc = Math.atan2(Math.sin(yaw), Math.cos(yaw))
    p.x = p.y = 0
    const tick = (time: number) => {
      const t = paused
        ? Number(time >= start)
        : Math.max(0, Math.min(1, (time - start) / 720))
      const mix = t * t * (3 - 2 * t)
      p.pitch = pitch * (1 - mix)
      p.yaw = yaw - arc * mix
      if (t < 1) recenter.current = requestAnimationFrame(tick)
    }
    recenter.current = requestAnimationFrame(tick)
  }
  function keyboard(e: React.KeyboardEvent<HTMLButtonElement>) {
    const step = Math.PI / 9
    if (e.key === 'ArrowRight') pose.current.yaw += step
    else if (e.key === 'ArrowLeft') pose.current.yaw -= step
    else if (e.key === 'ArrowUp')
      pose.current.pitch = Math.max(-1.1, pose.current.pitch - step)
    else if (e.key === 'ArrowDown')
      pose.current.pitch = Math.min(1.1, pose.current.pitch + step)
    else if (e.key === 'Home') restore(0)
    else return
    if (e.key !== 'Home') restore(1250)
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
        if (e.pointerType !== 'mouse' || grab.current.id !== -1) return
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
      {loadBrain && (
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
      )}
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
          cancelAnimationFrame(recenter.current)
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
            if (grab.current.moved || pose.current.pitch || pose.current.yaw)
              restore(230)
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
              if (e.pointerType !== 'touch') {
                setActive(id)
                void loadContent().catch(() => {})
              }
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
      {!explore && (
        <span className="brainHint">
          <MousePointerClick /> Select the brain to explore
        </span>
      )}
      <span id="gesture" className="sr-only">
        Press Enter to toggle navigation.{' '}
        {ready && 'Use arrow keys to rotate and Home to reset.'}
      </span>
    </nav>
  )
}
function App() {
  const [turns, setTurns] = useState<Turn[]>([])
  const [hash, setHash] = useState(location.hash.slice(1))
  const [night, setNight] = useState(
    localStorage.getItem('3twan.theme') !== 'light',
  )
  const [explore, setExplore] = useState(true)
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
  const origin = useRef<Element | null>(null)
  const [leaving, setLeaving] = useState(false)
  const Icon = key ? pages[key][1] : UserRound
  const title = key ? pages[key][0] : ''
  useEffect(() => {
    const update = () => {
      const route = location.hash.slice(1)
      // A section stays independent. Only its own detail routes can change in place.
      if (box.current?.open && route.split('/')[0] !== name) {
        if (route)
          history.replaceState(null, '', location.pathname + location.search)
        setLeaving(true)
      } else {
        setLeaving(false)
        setHash(route)
      }
    }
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
  }, [name])
  const finishClose = useCallback(() => {
    box.current?.close()
    setHash('')
    setLeaving(false)
    origin.current = null
  }, [])
  useEffect(() => {
    if (!leaving) return
    // Wait for the actual last frame, even when a device renders slowly.
    // With reduced motion there is no animation, so dismissal is immediate.
    let pending = true
    const finish = () => {
      if (pending) finishClose()
    }
    const exit = box.current
      ?.getAnimations?.()
      .find((a) => 'animationName' in a && a.animationName === 'fold')
    Promise.resolve(exit?.finished).then(finish, finish)
    return () => {
      pending = false
    }
  }, [leaving, finishClose])
  useLayoutEffect(() => {
    const dialog = box.current!
    document.title = title
      ? title + ' | Mohamed Atwan'
      : 'Mohamed Atwan | AI Engineer specializing in NLP'
    if (title) {
      if (!dialog.open) {
        const source = origin.current?.getBoundingClientRect()
        dialog.style.setProperty(
          '--fromX',
          (source ? source.left + source.width / 2 - innerWidth / 2 : 0) + 'px',
        )
        dialog.style.setProperty(
          '--fromY',
          (source ? source.top + source.height / 2 - innerHeight / 2 : 24) +
            'px',
        )
        dialog.showModal()
      }
      dialog
        .querySelector<HTMLButtonElement>('.closePanel')
        ?.focus({ preventScroll: true })
    } else dialog.close()
  }, [title, hash])
  function close() {
    history.replaceState(null, '', location.pathname + location.search)
    setLeaving(true)
  }
  const toggle = () => {
    if (!explore) void loadContent().catch(() => {})
    setExplore((s) => !s)
  }
  return (
    <div
      className={[
        'universe',
        night ? 'night' : 'day',
        key ? 'reading' : '',
        explore ? 'explore' : '',
        paused ? 'still' : '',
      ].join(' ')}
    >
      <Cosmos night={night} paused={!!key || paused} />
      <div
        className="stage"
        onClickCapture={(e) => {
          if (box.current?.open || !(e.target instanceof Element)) return
          origin.current = e.target.closest('a[href^="#"]')
        }}
      >
        <header className="top">
          <a
            className="wordmark"
            href="#"
            aria-label="Atwan home"
            onClick={(e) => {
              e.preventDefault()
              setExplore(true)
            }}
          >
            <img
              src={night ? '/3TWAN-Night.svg' : '/3TWAN-Logo.svg'}
              alt="ع TWAN"
            />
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
          <MoreMenu />
        </header>
        <main>
          <div className="intro">
            <div className="specialty">
              <span />
              AI Engineer <i /> Natural Language Processing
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
            <p>
              I build AI agents and retrieval systems. My speech models
              transcribe formal and Egyptian Arabic in noisy recordings.
            </p>
          </div>
          <div className="career">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={paths.huawei} />
            </svg>
            <div>
              <b>Huawei Cloud</b>
              <span>Presales Cloud and AI Solution Architect</span>
            </div>
          </div>
          <div className="actions">
            <a
              className="primary"
              onFocus={() => void loadContent().catch(() => {})}
              onPointerEnter={() => void loadContent().catch(() => {})}
              href="#contact"
            >
              Contact me <ArrowUpRight />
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
          <Galaxy
            night={night}
            explore={explore}
            onExplore={toggle}
            covered={!!key}
            paused={paused}
          />
          <a className="evidence" href="#projects/arabic-asr">
            <Award />
            <span>
              Led the team that placed <strong>5th at MTC-AIC2</strong> for
              Arabic speech recognition.
            </span>
            <ArrowUpRight />
          </a>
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
          <span className="location">
            <Globe2 /> New Cairo, Egypt
          </span>
        </footer>
        <dialog
          ref={box}
          className={leaving ? 'leaving' : ''}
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
            <div className="panel">
              <header className="panelHead">
                <div className="sectionTitle">
                  <span className="sectionSymbol">
                    <Icon aria-hidden="true" />
                  </span>
                  <h2 id="section-heading">{title}</h2>
                </div>
                <button
                  className="closePanel"
                  aria-label="Close"
                  onClick={close}
                >
                  <X />
                </button>
              </header>
              <div
                className="panelBody"
                key={hash}
                tabIndex={0}
                role="region"
                aria-label={title}
              >
                <Suspense fallback={<div role="status">Loading…</div>}>
                  <Content
                    section={key}
                    slug={slug}
                    chat={{ turns, setTurns }}
                  />
                </Suspense>
              </div>
            </div>
          )}
        </dialog>
      </div>
    </div>
  )
}
export default App
