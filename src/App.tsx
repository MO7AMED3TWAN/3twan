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
  ArrowLeft,
  LayoutGrid,
  Award,
  GraduationCap,
  Blocks,
  BriefcaseBusiness,
  FolderKanban,
  Github,
  Globe2,
  Layers,
  Mail,
  MessageSquareQuote,
  Mic,
  Sun,
  Moon,
  NotebookPen,
  UserRound,
  X,
  Linkedin,
  FileText,
  MousePointerClick,
  Sparkle,
} from 'lucide-react'
import { paths } from './marks'
import { openPanel } from './openPanel'
import { profile } from './profile'
import Cosmos from './Cosmos'
import Sculpture from './Orbit'
const loadGuide = () => import('./Guide')
const Guide = lazy(loadGuide)
import './App.css'
import './Sections.css'

// Anchor points in the 860 × 720 orbital map. Clicks open the panels, new tabs open the corresponding pages.
const panels = {
  about: ['About', UserRound, 110, 211],
  experience: ['Experience', BriefcaseBusiness, 295, 92],
  skills: ['Skills', Layers, 561, 92],
  projects: ['Projects', FolderKanban, 744, 211],
  services: ['Services', Blocks, 749, 492],
  testimonials: ['Testimonials', MessageSquareQuote, 432, 634],
  blog: ['Blog', NotebookPen, 113, 492],
} as const
const secondary = {
  contact: ['Contact me', Mail],
  certificates: ['Certifications', Award],
} as const
const pages = { ...panels, ...secondary } as const
const loadContent = () => import('./Content')
const Content = lazy(loadContent)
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
  // Keep the hero interactive while the poster loads. Defer GPU work until visible.
  const poster = useRef<HTMLImageElement>(null)
  useEffect(() => {
    if (loadBrain || covered || !window.WebGL2RenderingContext) return
    const img = poster.current!
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection
    if (
      paused ||
      connection?.saveData ||
      matchMedia('(pointer: coarse)').matches
    )
      return
    let cancelled = false
    let timer = 0
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer)
      if (entry.isIntersecting)
        timer = window.setTimeout(() => setLoadBrain(true), 500)
    })
    img
      .decode()
      .catch(() => {})
      .then(() => {
        if (!cancelled) observer.observe(img)
      })
    return () => {
      cancelled = true
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [covered, loadBrain, paused, night])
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
    if (window.WebGL2RenderingContext) setLoadBrain(true)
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
      if (
        event.key === 'Escape' &&
        !covered &&
        !document.querySelector('.atChat')
      )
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
        <picture>
          <source
            media="(max-width: 520px)"
            srcSet={night ? '/aurora-880.webp' : '/universe-1080.webp'}
          />
          <img
            className="brain"
            decoding="async"
            width={night ? 1360 : 1672}
            height={night ? 907 : 941}
            ref={poster}
            alt=""
            src={night ? '/aurora.webp' : '/universe.webp'}
            fetchPriority="high"
          />
        </picture>
      </div>
      {loadBrain && (
        <Sculpture
          pose={pose}
          night={night}
          expanded={explore}
          focus={target ? [target[2], target[3]] : null}
          paused={paused}
          covered={covered}
          onReady={setReady}
        />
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
          if (window.WebGL2RenderingContext) setLoadBrain(true)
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
            href={'/' + id + '/'}
            onClick={openPanel}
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
  const [chat, setChat] = useState<'closed' | 'open' | 'mini'>(() =>
    typeof location !== 'undefined' && location.hash === '#assistant'
      ? 'open'
      : 'closed',
  )
  const [menu, setMenu] = useState(false)
  useEffect(() => {
    // Warm only the small chat chunk after mobile first paint, never the scene or section bundle.
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData
    if (saveData || !matchMedia('(pointer: coarse)').matches) return
    const id = window.setTimeout(() => {
      if (!document.hidden && !location.hash) void loadGuide().catch(() => {})
    }, 1400)
    return () => clearTimeout(id)
  }, [])
  const home = useRef<HTMLDivElement>(null)
  const [intro, setIntro] = useState<HTMLAudioElement | null>(null)
  const openChat = useCallback(() => {
    if (chat === 'closed') {
      // Start inside the visitor's gesture, before the lazy chat module loads.
      const audio = new Audio('/atwan-eg.mp3?v=architect')
      void audio.play().catch(() => {}) // Guide exposes a manual play button if blocked.
      setIntro(audio)
    }
    setMenu(false)
    setChat('open')
  }, [chat])
  const [hash, setHash] = useState(
    typeof location === 'undefined' ? '' : location.hash.slice(1),
  )
  const [night, setNight] = useState(() => {
    try {
      return localStorage.getItem('atwan.theme') !== 'light'
    } catch {
      return true
    }
  })
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', night ? '#030e14' : '#fbf8f1')
    try {
      localStorage.setItem('atwan.theme', night ? 'dark' : 'light')
    } catch {
      // Switching still works when storage is disabled.
    }
  }, [night])
  const [explore, setExplore] = useState(false)
  const [paused, setPaused] = useState(
    () =>
      typeof matchMedia !== 'undefined' &&
      matchMedia('(prefers-reduced-motion: reduce)').matches,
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
  const menuButton = useRef<HTMLButtonElement>(null)
  const [previous, setPrevious] = useState<string>(
    typeof history === 'undefined' ? '' : history.state?.previous || '',
  )
  const [reverse, setReverse] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const currentIndex = useRef<number>(
    typeof history === 'undefined' ? 0 : (history.state?.portfolioIndex ?? 0),
  )
  const Icon = key ? pages[key][1] : UserRound
  const title = key ? pages[key][0] : ''
  useEffect(() => {
    const update = () => {
      const route = location.hash.slice(1)
      setMenu(false)
      if (route === 'assistant') {
        openChat()
        history.replaceState(
          history.state,
          '',
          location.pathname +
            location.search +
            (box.current?.open ? '#' + hash : ''),
        )
        return
      }
      if (!Object.hasOwn(pages, route.split('/')[0])) {
        if (box.current?.open) setLeaving(true)
        return
      }
      const back = history.state?.portfolioIndex < currentIndex.current
      if (history.state?.portfolioIndex == null) {
        history.replaceState(
          {
            ...history.state,
            portfolioIndex: currentIndex.current + 1,
            previous: box.current?.open ? hash : '',
          },
          '',
        )
      }
      currentIndex.current = history.state.portfolioIndex
      setPrevious(history.state.previous || '')
      setReverse(back)
      setLeaving(false)
      setHash(route)
    }
    if (location.hash === '#assistant') update()
    const keyboard = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && chat === 'open') {
        e.preventDefault()
        setChat('mini')
        return
      }
      if (
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          e.target.closest('input,textarea,select'))
      )
        return
      if (box.current?.open || e.metaKey || e.ctrlKey || e.altKey || e.repeat)
        return
      if (e.key === 'Escape') setExplore(false)
      if (e.key === '/') {
        e.preventDefault()
        openChat()
      }
    }
    window.addEventListener('keydown', keyboard)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('hashchange', update)
      window.removeEventListener('keydown', keyboard)
    }
  }, [hash, chat, openChat])
  const finishClose = useCallback(() => {
    box.current?.close()
    setMenu(false)
    setPrevious('')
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
      : 'Mohamed Atwan | AI & Cloud Solution Architect'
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
      if (name === 'services' && slug) return
      dialog
        .querySelector<HTMLButtonElement>('.closePanel')
        ?.focus({ preventScroll: true })
    } else dialog.close()
  }, [title, hash, name, slug])
  function close() {
    history.replaceState(null, '', location.pathname + location.search)
    setLeaving(true)
  }
  const toggle = () => {
    if (!explore && !matchMedia('(pointer: coarse)').matches)
      void loadContent().catch(() => {})
    setExplore((s) => !s)
  }
  return (
    <div
      ref={home}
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
          origin.current = e.target.closest('a')
        }}
      >
        <header className="top">
          <a
            className="wordmark"
            href="/"
            aria-label="Atwan home"
            onClick={(e) => {
              e.preventDefault()
              setExplore(false)
            }}
          >
            <img
              src={night ? '/3TWAN-Night.svg' : '/3TWAN-Logo.svg'}
              width="394"
              height="96"
              alt="ع TWAN"
            />
          </a>
          <nav className="shortcuts" aria-label="Quick links">
            <a href="/about/" onClick={openPanel}>
              About
            </a>
            <a href="/experience/" onClick={openPanel}>
              Experience
            </a>
            <a href="/services/" onClick={openPanel}>
              Services
            </a>
            <a href="/blog/" onClick={openPanel}>
              Blog
            </a>
          </nav>
          <button
            type="button"
            className="switch"
            aria-label={night ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setNight((current) => !current)}
          >
            {night ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          </button>
          <a className="topCta" href="/contact/" onClick={openPanel}>
            Contact me <ArrowUpRight aria-hidden="true" />
          </a>
        </header>
        <main>
          <div className="intro">
            <div className="specialty">
              <span />
              HCIP Certified <i /> AI &amp; Cloud Architecture
            </div>
            <h1 aria-label="Mohamed Atwan">
              Mohamed <br />
              <em>Atwan</em>
              <Sparkle
                className="signature"
                fill="currentColor"
                strokeWidth={0}
              />
            </h1>
            <p>
              AI &amp; Cloud Solution Architect. I design cloud infrastructure,
              test AI agents and build Arabic speech and search systems.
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
              aria-label="Talk to me with my AI assistant"
              onFocus={() => void loadGuide().catch(() => {})}
              onPointerEnter={() => void loadGuide().catch(() => {})}
              href="#assistant"
              onClick={(event) => {
                if (
                  !event.metaKey &&
                  !event.ctrlKey &&
                  !event.shiftKey &&
                  !event.altKey
                ) {
                  event.preventDefault()
                  openChat()
                }
              }}
              aria-keyshortcuts="/"
            >
              <Mic aria-hidden="true" /> Talk to me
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
          <nav className="evidence" aria-label="Featured projects">
            <a href="/projects/arabic-asr/" onClick={openPanel}>
              <Award aria-hidden="true" />
              <span>
                <strong>Arabic Speech Recognition</strong>
                5th of 120 · MTC-AIC2 <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
            <a href="/projects/hadith-ai/" onClick={openPanel}>
              <GraduationCap aria-hidden="true" />
              <span>
                <strong>Arabic Hadith Assistant</strong>
                Graduation project <ArrowUpRight aria-hidden="true" />
              </span>
            </a>
          </nav>
        </main>
        <footer>
          <a href={profile.github} rel="me noreferrer" target="_blank">
            <Github />
            GitHub <ArrowUpRight />
          </a>
          <a href={profile.linkedin} rel="me noreferrer" target="_blank">
            <Linkedin />
            LinkedIn <ArrowUpRight />
          </a>
          <a className="arabicLink" href="/ar/" hrefLang="ar">
            Arabic profile
          </a>
          <span className="location">
            <Globe2 /> {profile.location}
          </span>
        </footer>
        <dialog
          ref={box}
          className={leaving ? 'leaving' : ''}
          aria-labelledby="section-heading"
          onCancel={(e) => {
            e.preventDefault()
            if (chat === 'open') {
              setChat('mini')
              return
            }
            if (menu) {
              setMenu(false)
              menuButton.current?.focus()
              return
            }
            close()
          }}
          onClick={(e) => {
            if (e.target === box.current) close()
          }}
        >
          {key && (
            <div
              className="panel"
              data-direction={reverse ? 'back' : 'forward'}
              onClick={(e) => {
                const target = e.target as Element
                if (!target.closest('.jumpToggle')) setMenu(false)
                // Return through the existing list entry instead of pushing a duplicate.
                if (
                  slug &&
                  (name === 'projects' || name === 'blog') &&
                  previous === name &&
                  target.closest('a')?.hash === '#' + name &&
                  !e.metaKey &&
                  !e.ctrlKey &&
                  !e.shiftKey &&
                  !e.altKey
                ) {
                  e.preventDefault()
                  history.back()
                }
              }}
            >
              <header className="panelHead">
                {previous && previous.split('/')[0] !== name && (
                  <button
                    className="jumpBack"
                    aria-label="Back to previous section"
                    onClick={() => history.back()}
                  >
                    <ArrowLeft />
                  </button>
                )}
                <div className="sectionTitle" key={name}>
                  <span className="sectionSymbol">
                    <Icon aria-hidden="true" />
                  </span>
                  <h2 id="section-heading">{title}</h2>
                </div>
                <button
                  ref={menuButton}
                  className="jumpToggle"
                  aria-expanded={menu}
                  aria-label="Sections"
                  aria-controls="jumpLinks"
                  onClick={() => setMenu(!menu)}
                >
                  <LayoutGrid />
                  <span>Sections</span>
                </button>
                <nav
                  id="jumpLinks"
                  aria-label="Portfolio sections"
                  hidden={!menu}
                  onBlur={(e) => {
                    if (
                      e.relatedTarget &&
                      !e.currentTarget.contains(e.relatedTarget) &&
                      e.relatedTarget !== menuButton.current
                    )
                      setMenu(false)
                  }}
                >
                  {Object.entries(pages)
                    .filter(([id]) => id !== 'certificates')
                    .map(([id, [label, Glyph]]) => (
                      <a
                        key={id}
                        href={'/' + id + '/'}
                        onClick={openPanel}
                        aria-current={key === id ? 'page' : undefined}
                      >
                        <Glyph />
                        {label}
                      </a>
                    ))}
                  <a
                    href="#assistant"
                    onClick={(e) => {
                      e.preventDefault()
                      openChat()
                    }}
                  >
                    <Mic />
                    Talk to me
                  </a>
                </nav>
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
                key={name === 'services' ? name : hash}
                tabIndex={0}
                role="region"
                aria-label={title}
              >
                <Suspense fallback={<div role="status">Loading…</div>}>
                  <Content section={key} slug={slug} />
                </Suspense>
              </div>
            </div>
          )}
        </dialog>
      </div>
      {chat !== 'closed' && (
        <Suspense
          fallback={
            <div
              role="status"
              style={{ position: 'fixed', bottom: 24, right: 20 }}
            >
              Opening chat…
            </div>
          }
        >
          <Guide
            intro={intro}
            home={home}
            box={box}
            inPanel={!!key}
            mini={chat === 'mini'}
            onChange={(next) => {
              if (next === 'closed') setIntro(null)
              setChat(next)
            }}
          />
        </Suspense>
      )}
    </div>
  )
}
export default App
