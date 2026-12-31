import { useEffect, useRef, useState, type CSSProperties } from 'react'
import {
  AudioLines,
  BrainCircuit,
  BookOpen,
  ChartNoAxesCombined,
  CloudCog,
  CodeXml,
  Database,
  Eye,
  GraduationCap,
  HeartHandshake,
  Languages,
  Layers3,
  MessagesSquare,
  Network,
  Puzzle,
  ScanSearch,
  SlidersHorizontal,
  Users,
  Workflow,
  Speech,
  Activity,
  Boxes,
  type LucideIcon,
} from 'lucide-react'
import { skillGroups, type Skill } from './skillsData'
import './Skills.css'

const categoryIcons = [
  MessagesSquare,
  BrainCircuit,
  CodeXml,
  CloudCog,
  Database,
  Users,
]
const concepts: Record<string, LucideIcon> = {
  retrieval: ScanSearch,
  speech: Speech,
  sound: AudioLines,
  vision: Eye,
  sequence: Activity,
  layers: Layers3,
  network: Network,
  chart: ChartNoAxesCombined,
  clusters: Boxes,
  tuning: SlidersHorizontal,
  workflow: Workflow,
  database: Database,
  team: Users,
  teach: GraduationCap,
  puzzle: Puzzle,
  brain: BrainCircuit,
  story: BookOpen,
  messages: MessagesSquare,
  heart: HeartHandshake,
  languages: Languages,
}

function Mark({ id }: { id: string }) {
  const Icon = concepts[id]
  if (Icon)
    return (
      <span className="skillMark concept">
        <Icon aria-hidden="true" />
      </span>
    )
  return (
    <span className="skillMark" aria-hidden="true">
      {id === 'llamafactory' ? (
        <img src="/llamafactory.webp" alt="" />
      ) : (
        <svg>
          <use href={'/skills.svg#' + id} />
        </svg>
      )}
    </span>
  )
}

// A spherical wire mesh projected around the selected mark. Draw only when visible.
function Signal() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')
    if (!ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const palette = getComputedStyle(el)
    const jade = palette.getPropertyValue('--jade'),
      gold = palette.getPropertyValue('--accent')
    const points = Array.from({ length: 101 }, (_, i) => {
      const a = (i * Math.PI) / 50
      return [Math.cos(a), Math.sin(a), Math.cos(3 * a), Math.sin(3 * a)]
    })
    let frame = 0,
      last = -100,
      visible = false
    const draw = (now: number) => {
      const t = motion.matches ? 0 : now * 0.00035
      ctx.clearRect(0, 0, 800, 800)
      ctx.lineWidth = 1.65
      for (let n = 0; n < 40; n++) {
        const angle = (n * Math.PI) / 40
        const c = Math.cos(angle + t),
          s = Math.sin(angle + t)
        const p = Math.cos(t * 2 + angle * 4),
          q = Math.sin(t * 2 + angle * 4)
        ctx.beginPath()
        for (const [x, y, a, b] of points) {
          const r = 257 + 29 * (a * p - b * q)
          const u = r * x,
            v = r * y * c,
            z = r * y * s,
            scale = 860 / (860 - z)
          ctx.lineTo(
            400 + scale * (u * 0.87 + v * 0.49),
            400 + scale * (v * 0.87 - u * 0.49),
          )
        }
        ctx.strokeStyle = n % 9 === 0 ? gold : jade
        ctx.globalAlpha = n % 9 === 0 ? 0.73 : 0.12 + 0.43 * c * c
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }
    function tick(now: number) {
      if (now - last > 40) {
        draw(now)
        last = now
      }
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      cancelAnimationFrame(frame)
      if (!visible || document.hidden) return
      draw(performance.now())
      if (!motion.matches) frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(el)
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', sync)
    }
  }, [])
  return <canvas aria-hidden="true" ref={canvas} width="800" height="800" />
}

function Focus({
  skill,
  items,
  onSelect,
}: {
  skill: Skill
  items: Skill[]
  onSelect: (i: number) => void
}) {
  const [name, id, description] = skill
  const nearby: number[] = []
  const seen = new Set([id])
  const selected = items.indexOf(skill)
  for (let offset = 1; offset < items.length && nearby.length < 4; offset++) {
    const i = (selected + offset) % items.length
    const mark = items[i][1]
    if (!seen.has(mark)) {
      seen.add(mark)
      nearby.push(i)
    }
  }
  return (
    <div className="skillFocus">
      <div className="signalArt">
        <Signal />
        <svg
          viewBox="0 0 480 340"
          className="signalOrbits"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="240"
            cy="170"
            rx="211"
            ry="113"
            transform="rotate(-20 240 170)"
            stroke="currentColor"
            strokeDasharray="1 6"
            strokeLinecap="round"
          />
          <ellipse
            cx="240"
            cy="170"
            rx="225"
            ry="91"
            transform="rotate(19 240 170)"
            stroke="currentColor"
            opacity=".38"
          />
          <ellipse
            cx="240"
            cy="170"
            rx="237"
            ry="70"
            transform="rotate(-16 240 170)"
            stroke="var(--accent)"
            opacity=".68"
          />
          <g fill="var(--accent)">
            {[
              [126, 42],
              [378, 288],
              [32, 232],
              [373, 27],
            ].map(([x, y]) => (
              <path
                key={x}
                transform={`translate(${x} ${y})`}
                d="M0 -8Q1 -1 7 0Q1 1 0 8Q-1 1 -7 0Q-1 -1 0 -8Z"
              />
            ))}
          </g>
        </svg>
        <div key={id + name} className="signalCore">
          <Mark id={id} />
        </div>
        {nearby.map((index, n) => {
          const [label, logo] = items[index]
          return (
            <button
              key={n}
              className={'skillMoon moon' + n}
              type="button"
              aria-label={'Select ' + label}
              title={label}
              onClick={() => onSelect(index)}
            >
              <Mark id={logo} />
            </button>
          )
        })}
      </div>
      <div className="focusCopy" aria-live="polite" aria-atomic="true">
        <div key={name}>
          <h3>{name}</h3>
          <p>{description}</p>
        </div>
      </div>
    </div>
  )
}

export default function Skills() {
  const [category, setCategory] = useState(0)
  const [index, setIndex] = useState(0)
  const group = skillGroups[category]
  const section = useRef<HTMLElement>(null)
  function select(i: number) {
    setIndex(i)
    const target = section.current
    const scroller = target?.closest('.panelBody')
    if (
      target &&
      scroller &&
      target.getBoundingClientRect().top <
        scroller.getBoundingClientRect().top - 10
    ) {
      scroller.scrollTo({
        top: 0,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      })
    }
  }
  return (
    <section
      className="skillSpace"
      ref={section}
      aria-label="Skills by specialty"
    >
      <div className="skillFilters" role="group" aria-label="Specialties">
        {skillGroups.map(({ title }, i) => {
          const Icon = categoryIcons[i]
          return (
            <button
              key={title}
              aria-pressed={i === category}
              type="button"
              onClick={() => {
                if (i !== category) {
                  setIndex(0)
                  setCategory(i)
                }
              }}
            >
              <Icon aria-hidden="true" />
              {title}
            </button>
          )
        })}
      </div>
      <div className="skillStage">
        <Focus
          skill={group.items[index]}
          items={group.items}
          onSelect={select}
        />
        <div
          className="skillShelf"
          key={group.title}
          role="group"
          aria-label={group.title}
        >
          {group.items.map(([label, mark], i) => (
            <button
              type="button"
              key={label}
              aria-pressed={i === index}
              style={
                {
                  '--delay': ((i % 4) + Math.floor(i / 4)) * 0.036 + 's',
                } as CSSProperties
              }
              onClick={() => select(i)}
            >
              <Mark id={mark} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
