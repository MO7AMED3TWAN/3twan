import { useEffect, useRef, type RefObject } from 'react'
type Pose = { pitch: number; yaw: number; x: number; y: number }
type Props = {
  night: boolean
  pose: RefObject<Pose>
  paused: boolean
  covered: boolean
  expanded: boolean
  focus: [number, number] | null
  onReady: (value: boolean) => void
}
import { startBrain, type FrameState } from './renderBrain'

export default function Orbit(props: Props) {
  const node = useRef<HTMLDivElement>(null)
  const latest = useRef(props)
  useEffect(() => {
    latest.current = props
  }, [props])
  const { onReady } = props
  useEffect(() => {
    const host = node.current!
    let canvas = document.createElement('canvas')
    let worker: Worker | undefined
    let dispose = () => {}
    let visible = true
    let frame = 0
    let stopped = false
    let width = host.clientWidth,
      height = host.clientHeight
    function snapshot(): FrameState {
      const { night, expanded, paused, covered, focus, pose } = latest.current
      return {
        night,
        expanded,
        paused,
        covered: covered || !visible,
        focus,
        pose: { ...pose.current },
        width,
        height,
        dpr: devicePixelRatio,
      }
    }
    const state = { current: snapshot() }
    function sync() {
      frame = requestAnimationFrame(sync)
      const prev = state.current,
        p = latest.current,
        a = p.pose.current,
        b = prev.pose
      if (
        prev.width === width &&
        prev.height === height &&
        prev.dpr === devicePixelRatio &&
        prev.night === p.night &&
        prev.paused === p.paused &&
        prev.expanded === p.expanded &&
        prev.covered === (p.covered || !visible) &&
        prev.focus === p.focus &&
        a.x === b.x &&
        a.y === b.y &&
        a.pitch === b.pitch &&
        a.yaw === b.yaw
      )
        return
      state.current = snapshot()
      worker?.postMessage({ state: state.current })
    }
    const resize = new ResizeObserver(() => {
      width = host.clientWidth
      height = host.clientHeight
    })
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    resize.observe(host)
    view.observe(host)
    function fallback() {
      if (stopped) return
      worker?.terminate()
      worker = undefined
      canvas.remove()
      canvas = document.createElement('canvas')
      host.appendChild(canvas)
      onReady(false)
      dispose = startBrain(canvas, state, onReady)
    }
    if (
      typeof Worker !== 'undefined' &&
      'transferControlToOffscreen' in canvas
    ) {
      try {
        worker = new Worker(new URL('./brain.worker.ts', import.meta.url), {
          type: 'module',
        })
        worker.onmessage = ({ data }) => {
          if (data) onReady(true)
          else if (worker) fallback()
        }
        worker.onerror = () => {
          if (worker) fallback()
        }
        const offscreen = canvas.transferControlToOffscreen()
        host.appendChild(canvas)
        worker.postMessage({ canvas: offscreen, state: state.current }, [
          offscreen,
        ])
      } catch {
        fallback()
      }
    } else fallback()
    sync()
    return () => {
      stopped = true
      worker?.terminate()
      dispose()
      cancelAnimationFrame(frame)
      view.disconnect()
      resize.disconnect()
      canvas.remove()
    }
  }, [onReady])
  return <div ref={node} className="sculpture" aria-hidden="true" />
}
