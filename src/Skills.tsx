import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import {
  AudioLines,
  Maximize2,
  Minimize2,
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
import { skillGroups } from './skillsData'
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

const captions = [
  'Language models, retrieval and AI agents',
  'Machine learning and speech recognition',
  'Programming, APIs and databases',
  'Cloud platforms, deployment and monitoring',
  'Data engineering and business intelligence',
  'Leadership, communication and languages',
]
const positions = [
  'west',
  'northWest',
  'northEast',
  'east',
  'southEast',
  'southWest',
]
type Point = { x: number; y: number }
type Picked = { group: number; item: number }
const rowStep = Math.sqrt(3) / 2

// Each staggered row uses point-up hexagons. Keep the inner seven cells for the hub.
function layout() {
  const clusters: Point[][] = skillGroups.map(() => [])
  const enlarged: Point[] = []
  for (let row = -5; row <= 5; row++) {
    const depth = Math.abs(row)
    const edge = 5 - depth / 2
    for (let x = -edge; x <= edge; x++) {
      const dx = Math.abs(x)
      const ring = Math.max(depth, dx + depth / 2)
      if (ring < 2 || (depth === 5 && dx === 2.5)) continue
      const point = { x, y: row * rowStep }
      const left = x < 0 || (x === 0 && depth === 4)
      const middle = depth < 2 || (depth === 2 && dx >= 3)
      const group = middle
        ? left
          ? 0
          : 3
        : row < 0
          ? left
            ? 1
            : 2
          : left
            ? 5
            : 4
      clusters[group].push(point)
      if (ring === 2 || (depth === 1 && dx === 2.5)) enlarged.push(point)
    }
  }
  const nearFirst = (a: Point, b: Point) =>
    Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y)
  return {
    clusters: clusters.map((points) => points.sort(nearFirst)),
    enlarged: enlarged.sort(nearFirst),
  }
}
const { clusters, enlarged } = layout()
const steps: Record<string, Point> = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
}

function Hub({
  picked,
  zoom,
  reset,
}: {
  picked: Picked | null
  zoom: number | null
  reset: () => void
}) {
  const entry = picked && skillGroups[picked.group].items[picked.item]
  const Icon = zoom === null ? BrainCircuit : categoryIcons[zoom]
  return (
    <div className="hiveHub">
      <svg
        className="hiveRings"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        {[1, 0.83, 0.66, 0.49].map((scale) => (
          <path
            key={scale}
            d="M100 6 181.4 53V147L100 194 18.6 147V53Z"
            transform={`translate(100 100) scale(${scale}) translate(-100 -100)`}
            stroke="currentColor"
            opacity={entry ? 0.14 : 0.38}
            strokeWidth="1"
          />
        ))}
        <path
          d="M100 6V194M18.6 53 181.4 147M181.4 53 18.6 147"
          stroke="currentColor"
          strokeWidth=".8"
          opacity=".21"
        />
        <g className="hiveSpin">
          <circle
            cx="100"
            cy="100"
            r="87"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="1 6"
            strokeLinecap="round"
          />
          <circle cx="187" cy="100" r="3.3" fill="var(--accent)" />
          <circle cx="13" cy="100" r="2" fill="currentColor" />
        </g>
      </svg>
      {entry ? (
        <div className="hubTool" key={entry[0]}>
          <Mark id={entry[1]} />
          <strong>{entry[0]}</strong>
        </div>
      ) : (
        <Icon className="hubGlyph" aria-hidden="true" />
      )}
      {zoom !== null && (
        <button
          className="resetHive"
          onClick={reset}
          type="button"
          aria-label="Show all skills"
        >
          <Minimize2 /> Show all
        </button>
      )}
    </div>
  )
}

export default function Skills() {
  const [zoom, setZoom] = useState<number | null>(null)
  const [selected, setSelected] = useState<Picked | null>(null)
  const [hover, setHover] = useState<Picked | null>(null)
  const active = hover ?? selected
  const cells = useRef(new Map<string, HTMLButtonElement>())
  const size = zoom === null ? 11 : 6.1
  const center = zoom ?? 0
  const tabStop = selected ?? { group: center, item: 0 }
  function showGroup(group: number | null) {
    setSelected(null)
    setHover(null)
    setZoom(group === zoom ? null : group)
  }
  function move(event: KeyboardEvent<HTMLButtonElement>, point: Point) {
    const direction = steps[event.key]
    if (!direction) return
    event.preventDefault()
    let best = Infinity,
      key = ''
    skillGroups.forEach((g, i) => {
      if (zoom !== null && i !== zoom) return
      g.items.forEach((_, j) => {
        const p = zoom === null ? clusters[i][j] : enlarged[j]
        const dx = p.x - point.x,
          dy = p.y - point.y
        const forward = dx * direction.x + dy * direction.y
        if (forward <= 0) return
        const score =
          forward + Math.abs(dx * direction.y - dy * direction.x) * 1.6
        if (score < best) {
          best = score
          key = i + '-' + j
        }
      })
    })
    cells.current.get(key)?.focus()
  }
  return (
    <div className="skillSpace">
      <div className="atlas" data-zoomed={zoom !== null}>
        <div
          className="honeycomb"
          role="group"
          aria-label="Skills map. Use the arrow keys to explore tools."
        >
          <Hub picked={active} zoom={zoom} reset={() => showGroup(null)} />
          {skillGroups.map((group, i) =>
            group.items.map(([name, mark], j) => {
              const visible = zoom === null || zoom === i
              const point = zoom === i ? enlarged[j] : clusters[i][j]
              const key = i + '-' + j
              const lit = active?.group === i && active.item === j
              return (
                <button
                  type="button"
                  className={'hexCell hue' + i}
                  key={name}
                  ref={(el) => {
                    if (el) cells.current.set(key, el)
                    else cells.current.delete(key)
                  }}
                  aria-label={name}
                  aria-pressed={selected?.group === i && selected.item === j}
                  tabIndex={
                    visible && tabStop.group === i && tabStop.item === j
                      ? 0
                      : -1
                  }
                  data-lit={lit}
                  data-soft={!!active && active.group !== i}
                  hidden={!visible}
                  style={
                    {
                      '--unit': 100 / size + '%',
                      left: 50 + (100 * point.x) / size + '%',
                      top: 50 + (100 * point.y) / (size * 0.9) + '%',
                      '--wait':
                        Math.round(Math.hypot(point.x, point.y) * 55) + 'ms',
                    } as CSSProperties
                  }
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse')
                      setHover({ group: i, item: j })
                  }}
                  onPointerLeave={() => setHover(null)}
                  onFocus={(e) => {
                    if (e.currentTarget.matches(':focus-visible')) {
                      setHover(null)
                      setSelected({ group: i, item: j })
                    }
                  }}
                  onClick={() => {
                    setHover(null)
                    setSelected({ group: i, item: j })
                  }}
                  onKeyDown={(e) => move(e, point)}
                >
                  <span className="cellFace">
                    <Mark id={mark} />
                    {zoom === i && <span className="cellName">{name}</span>}
                  </span>
                </button>
              )
            }),
          )}
        </div>
        <div
          className="hiveLegend"
          role="group"
          aria-label="Enlarge a specialty"
        >
          {skillGroups.map(({ title, items }, i) => {
            const Icon = categoryIcons[i]
            const entry = active?.group === i ? items[active.item] : null
            return (
              <div
                className={`legendGroup hue${i} ${positions[i]}`}
                key={title}
                data-highlight={!!entry || zoom === i}
              >
                <button
                  type="button"
                  aria-pressed={zoom === i}
                  onClick={() => showGroup(i)}
                >
                  <span className="groupGlyph">
                    <Icon />
                  </span>
                  <strong>{title}</strong>
                  {zoom === i ? <Minimize2 /> : <Maximize2 />}
                </button>
                <p>{entry ? entry[2] : captions[i]}</p>
              </div>
            )
          })}
        </div>
        <div className="mobileTool" aria-live="polite">
          {active ? (
            <p>{skillGroups[active.group].items[active.item][2]}</p>
          ) : (
            <p>Tap an icon to explore it or a specialty to zoom in.</p>
          )}
        </div>
      </div>
    </div>
  )
}
