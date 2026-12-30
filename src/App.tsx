import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Award,
  Blocks,
  BriefcaseBusiness,
  FolderKanban,
  Github,
  Globe,
  Layers,
  Mail,
  MessageSquareQuote,
  Mic,
  Moon,
  NotebookPen,
  Sun,
  UserRound,
  X,
} from 'lucide-react'
import { paths } from './marks'
import { profile } from './portfolio'
import './App.css'

const panels = {
  about: ['About', 'عني', UserRound, 662, 263],
  experience: ['Experience', 'الخبرات', BriefcaseBusiness, 846, 164],
  skills: ['Skills', 'المهارات', Layers, 1093, 153],
  services: ['Services', 'الخدمات', Blocks, 1287, 237],
  projects: ['Projects', 'المشاريع', FolderKanban, 1320, 447],
  blog: ['Blog', 'المدونة', NotebookPen, 1257, 625],
  testimonials: ['Testimonials', 'التوصيات', MessageSquareQuote, 932, 700],
  contact: ['Contact', 'تواصل معي', Mail, 675, 569],
} as const
const special = {
  assistant: ['Portfolio guide', 'دليل الموقع'],
  certificates: ['Huawei certifications', 'شهادات هواوي'],
} as const
const pages = { ...panels, ...special }
const Content = lazy(() => import('./Content'))
const Stars = lazy(() =>
  import('./Orbit').catch(() => ({ default: () => <></> })),
)
const glyphs = [
  ['ض', 497, 178],
  ['N', 705, 150],
  ['ل', 467, 422],
  ['语', 1150, 720],
  ['P', 565, 665],
  ['自', 1340, 347],
  ['غ', 1344, 552],
  ['L', 755, 687],
  ['ة', 1085, 217],
  ['ا', 512, 571],
  ['然', 565, 360],
  ['د', 723, 440],
  ['言', 1219, 151],
  ['处', 640, 743],
  ['理', 880, 240],
  ['ل', 1367, 722],
  ['ا', 936, 625],
] as const
const brands = [
  ['python', 603, 164],
  ['docker', 1312, 146],
  ['git', 551, 481],
  ['postgresql', 1318, 692],
  ['kubernetes', 783, 619],
  ['fastapi', 745, 220],
] as const
function Mark({ type }: { type: keyof typeof paths }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={paths[type]} />
    </svg>
  )
}
function Galaxy({ ar, paused }: { ar: boolean; paused: boolean }) {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setLoaded(!reduce.matches && !document.hidden)
    const timer = setTimeout(update, 650)
    reduce.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearTimeout(timer)
      reduce.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return (
    <nav
      className="galaxy"
      aria-label={ar ? 'الأقسام' : 'Explore portfolio'}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const box = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty(
          '--dx',
          ((e.clientX - box.left) / box.width - 0.5) * 16 + 'px',
        )
        e.currentTarget.style.setProperty(
          '--dy',
          ((e.clientY - box.top) / box.height - 0.5) * 14 + 'px',
        )
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--dx')
        e.currentTarget.style.removeProperty('--dy')
      }}
    >
      <div className="visual" aria-hidden="true">
        <img
          className="brain"
          alt=""
          src="/universe.webp"
          fetchPriority="high"
        />
        <span className="nucleus" />
        {loaded && !paused && (
          <Suspense fallback={null}>
            <Stars />
          </Suspense>
        )}
      </div>
      <div aria-hidden="true" className="dust">
        {glyphs.map(([letter, x, y], i) => (
          <span
            key={i}
            style={{
              left: (x - 580) / 8.6 + '%',
              top: (y - 92) / 7.08 + '%',
              animationDelay: -i * 1.35 + 's',
            }}
          >
            {letter}
          </span>
        ))}
        {brands.map(([name, x, y], i) => (
          <span
            key={name}
            style={{
              left: (x - 580) / 8.6 + '%',
              top: (y - 92) / 7.08 + '%',
              animationDelay: -i * 2.6 + 's',
            }}
          >
            <Mark type={name} />
          </span>
        ))}
      </div>
      {Object.entries(panels).map(([id, [en, arabic, Icon, x, y]]) => (
        <a
          href={'#' + id}
          key={id}
          className={'satellite ' + id}
          style={{ left: (x - 580) / 8.6 + '%', top: (y - 92) / 7.08 + '%' }}
        >
          <Icon />
          {ar ? arabic : en}
        </a>
      ))}
    </nav>
  )
}

function App() {
  const [hash, setHash] = useState(location.hash.slice(1))
  const [ar, setAr] = useState(localStorage.getItem('language') === 'ar')
  const [dark, setDark] = useState(localStorage.getItem('theme') === 'dark')
  const [name, slug] = hash.split('/')
  const key = Object.hasOwn(pages, name) ? (name as keyof typeof pages) : null
  const box = useRef<HTMLDialogElement>(null)
  const t = (en: string, arabic: string) => (ar ? arabic : en)
  const title = key ? pages[key][ar ? 1 : 0] : ''
  useEffect(() => {
    const update = () => setHash(location.hash.slice(1))
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useEffect(() => {
    const dialog = box.current!
    document.documentElement.lang = ar ? 'ar' : 'en'
    document.title = title
      ? title + ' | Mohamed Atwan'
      : 'Mohamed Atwan | AI Engineer - NLP & Agentic AI Expert'
    if (title) {
      if (!dialog.open) dialog.showModal()
      dialog.scrollTop = 0
      dialog.querySelector('button')?.focus({ preventScroll: true })
    } else dialog.close()
  }, [title, hash, ar])
  function close() {
    history.replaceState(null, '', location.pathname + location.search)
    setHash('')
  }
  return (
    <div
      className={
        'universe' +
        (dark ? ' night' : '') +
        (ar ? ' arabic' : '') +
        (key ? ' reading' : '')
      }
    >
      <div className="stage">
        <header className="top">
          <a className="wordmark" href="#" aria-label="3TWAN">
            <img src="/3TWAN-Logo.svg" alt="3TWAN" />
          </a>
          <a className="availability" href="#contact">
            {t('Available for projects', 'متاح لمشاريع جديدة')}
          </a>
          <div className="langs">
            <button
              aria-pressed={!ar}
              onClick={() => {
                setAr(false)
                localStorage.setItem('language', 'en')
              }}
            >
              EN
            </button>{' '}
            /{' '}
            <button
              aria-pressed={ar}
              onClick={() => {
                setAr(true)
                localStorage.setItem('language', 'ar')
              }}
            >
              AR
            </button>
          </div>
          <button
            className="switch"
            aria-label={t('Toggle theme', 'تغيير المظهر')}
            onClick={() => {
              localStorage.setItem('theme', dark ? 'light' : 'dark')
              setDark(!dark)
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a href="#contact" className="topCta">
            {t('Let’s talk', 'تواصل معي')} <ArrowUpRight />
          </a>
        </header>
        <main>
          <div className="intro" dir={ar ? 'rtl' : 'ltr'}>
            <div className="specialty">
              {t('AI Engineer', 'مهندس ذكاء اصطناعي')} <i />{' '}
              {t('NLP Specialist', 'متخصص في معالجة اللغة')}
            </div>
            <h1>
              {t('Mohamed', 'محمد')}
              <br />
              <em>{t('Atwan', 'عطوان')}</em>
              <i />
            </h1>
            <p>
              {t(
                'I build AI agents and speech systems that understand Arabic.',
                'بطوّر وكلاء ذكاء اصطناعي وأنظمة بتفهم اللغة العربية ولهجاتها.',
              )}
            </p>
          </div>
          <Galaxy ar={ar} paused={!!key} />
          <div className="actions">
            <a className="primary" href="#assistant">
              <Mic />
              {t('Talk to my AI', 'تحدث مع المساعد')}
              <span className="bars" aria-hidden="true">
                {Array.from({ length: 7 }, (_, i) => (
                  <b key={i} style={{ animationDelay: -i * 0.24 + 's' }} />
                ))}
              </span>
            </a>
            <a
              className="cv"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              {t('View CV', 'السيرة الذاتية')} <ArrowUpRight />
            </a>
          </div>
          <div className="career">
            <a href="#experience">
              <Mark type="huawei" />
              <div>
                <b>Huawei Cloud</b>
                <span>Presales Cloud &amp; AI Solution Architect</span>
              </div>
            </a>
            <a href="#certificates">
              <Award />
              <b>
                {t('6 certifications', '٦ شهادات')} &nbsp; · &nbsp; HCDG
                Organizer
              </b>
            </a>
          </div>
        </main>
        <footer>
          <a href={profile.github} rel="noreferrer" target="_blank">
            <Github />
            GitHub <ArrowUpRight />
          </a>
          <a href={profile.linkedin} rel="noreferrer" target="_blank">
            LinkedIn <ArrowUpRight />
          </a>
          <a
            className="wave"
            href="#assistant"
            aria-label={t('Open assistant', 'المساعد')}
          >
            {Array.from({ length: 124 }, (_, i) => (
              <b
                key={i}
                style={{
                  height:
                    6 +
                    70 *
                      Math.sin((i / 124) * Math.PI) ** 2 *
                      Math.abs(Math.sin(i * 0.32) * Math.cos(i * 0.1)) +
                    '%',
                  animationDelay: -i * 0.057 + 's',
                }}
              />
            ))}
          </a>
          <span>
            <Globe /> {t('Cairo, EG', 'القاهرة، مصر')}
          </span>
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
                <button aria-label={t('Close', 'إغلاق')} onClick={close}>
                  <X />
                </button>
              </header>
              <Suspense fallback={<div role="status">…</div>}>
                <Content section={key} slug={slug} ar={ar} />
              </Suspense>
            </div>
          )}
        </dialog>
      </div>
    </div>
  )
}
export default App
