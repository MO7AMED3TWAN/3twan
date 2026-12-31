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
const { cos, sin } = Math
let cortex: Promise<ArrayBuffer> | undefined
function load() {
  return (cortex ??= fetch('/cortex.bin').then((r) => {
    if (!r.ok) throw Error('Missing mesh')
    return r.arrayBuffer()
  }))
}

export default function Orbit(props: Props) {
  const node = useRef<HTMLDivElement>(null)
  const latest = useRef(props)
  useEffect(() => {
    latest.current = props
  }, [props])
  const { onReady } = props
  useEffect(() => {
    const host = node.current!
    let stopped = false,
      dispose = () => {}
    const canvas = document.createElement('canvas')
    let releaseContext = () => {}
    queueMicrotask(() => {
      if (!stopped) initialise()
    })
    function initialise() {
      const compact =
        host.clientWidth < 600 || navigator.hardwareConcurrency <= 4
      const gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: !compact,
        powerPreference: 'low-power',
        failIfMajorPerformanceCaveat: true,
      })
      if (!gl) {
        onReady(false)
        return
      }
      releaseContext = () =>
        gl.getExtension('WEBGL_lose_context')?.loseContext()
      // Start both requests together, and only on a usable WebGL context.
      Promise.all([load(), import('./BrainScene')])
        .then(([data, { sceneFor, PerspectiveCamera, WebGLRenderer }]) => {
          if (stopped) return
          const renderer = new WebGLRenderer({
            canvas,
            context: gl,
            alpha: true,
            antialias: !compact,
          })
          const {
            scene,
            brain,
            spiral,
            ring,
            uniforms,
            setNight,
            dispose: release,
          } = sceneFor(data, latest.current.night, compact)
          const cam = new PerspectiveCamera(30, 860 / 720, 0.1, 15)
          cam.position.z = 4.5
          host.appendChild(canvas)
          let dirty = true,
            visible = true
          let width = 0,
            height = 0
          const size = () => {
            const w = host.clientWidth,
              h = host.clientHeight
            const dpr = Math.min(
              devicePixelRatio,
              compact ? 1.25 : 1.35,
              (compact ? 760 : 1080) / Math.max(1, w),
            )
            const nextWidth = Math.round(w * dpr)
            const nextHeight = Math.round(h * dpr)
            if (width === nextWidth && height === nextHeight) return
            width = nextWidth
            height = nextHeight
            renderer.setSize(width, height, false)
            uniforms.px.value = Math.min(1.5, Math.max(0.63, (w * dpr) / 770))
            dirty = true
          }
          const observer = new ResizeObserver(size)
          observer.observe(host)
          size()
          const viewport = new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting
            dirty = true
          })
          viewport.observe(host)
          let frame = 0,
            last = 0,
            clock = 0,
            expanded = latest.current.expanded,
            flash = 5,
            yaw = 0.22,
            pitch = 0.08,
            ready = false
          let pending: WebGLSync | null = null
          const draw = (now: number) => {
            frame = requestAnimationFrame(draw)
            const {
              paused,
              pose,
              focus,
              covered,
              expanded: next,
            } = latest.current
            if (!visible || covered || now - last < 30) return
            // Never queue another frame while the GPU is still rendering the last one.
            if (pending) {
              if (gl.clientWaitSync(pending, 0, 0) === gl.TIMEOUT_EXPIRED)
                return
              gl.deleteSync(pending)
              pending = null
            }
            if (uniforms.night.value !== Number(latest.current.night)) {
              setNight(latest.current.night)
              dirty = true
            }
            const dt = Math.min(0.06, (now - last) / 1000)
            last = now
            if (!paused) clock += dt
            if (expanded !== next) {
              expanded = next
              flash = paused ? 5 : 0
            }
            const p = pose.current
            const x =
              p.pitch +
              0.055 +
              (!paused ? sin(clock * 0.52) * 0.062 + p.y * 0.32 : 0)
            const y =
              p.yaw +
              0.2 +
              (!paused ? sin(clock * 0.55) * 0.34 + p.x * 0.72 : 0)
            const focusAmount = focus ? 1 : 0
            if (
              !dirty &&
              paused &&
              Math.abs(x - pitch) + Math.abs(y - yaw) < 0.0001 &&
              Math.abs(focusAmount - uniforms.strength.value) < 0.001 &&
              flash > 1.8
            )
              return
            dirty = false
            const k = paused ? 1 : 1 - Math.exp(-dt * 10)
            pitch += (x - pitch) * k
            yaw += (y - yaw) * k
            brain.rotation.set(pitch, yaw, -0.035, 'YXZ')
            brain.position.y = 0.018 * sin(clock * 1.52)
            ring.position.y = spiral.position.y = 0.067 + brain.position.y
            ring.rotation.set(
              0.25 + 0.069 * cos(clock * 0.42),
              clock * 0.46,
              0.34 + 0.052 * sin(clock * 0.47),
              'ZXY',
            )
            spiral.rotation.set(
              0.69 + 0.095 * sin(clock * 0.65),
              -clock * 0.43,
              0.39 + 0.072 * sin(clock * 0.46),
              'ZXY',
            )
            uniforms.time.value = clock
            uniforms.flash.value = paused ? -5 : flash
            flash += dt * 2.1
            uniforms.strength.value +=
              (focusAmount - uniforms.strength.value) * k
            if (focus)
              uniforms.point.value.set(
                (focus[0] - 430) * 0.00235,
                (360 - focus[1]) * 0.00235,
              )
            renderer.render(scene, cam)
            pending = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
            if (!ready) {
              onReady(true)
              ready = true
            }
          }
          const lost = () => {
            cancelAnimationFrame(frame)
            onReady(false)
          }
          canvas.addEventListener('webglcontextlost', lost)
          dispose = () => {
            cancelAnimationFrame(frame)
            if (pending) gl.deleteSync(pending)
            observer.disconnect()
            viewport.disconnect()
            canvas.removeEventListener('webglcontextlost', lost)
            canvas.remove()
            release()
            renderer.dispose()
          }
          draw(performance.now())
        })
        .catch(() => {
          if (!stopped) onReady(false)
        })
    }
    return () => {
      stopped = true
      dispose()
      releaseContext()
    }
  }, [onReady])
  return <div ref={node} className="sculpture" aria-hidden="true" />
}
