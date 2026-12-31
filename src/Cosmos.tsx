import { useEffect, useRef } from 'react'

// One transparent canvas for stars and strands instead of hundreds of animated DOM elements.
export default function Cosmos({
  night,
  paused,
}: {
  night: boolean
  paused: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext('2d')
    if (!ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let seed = 94
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const sparks = Array.from({ length: 420 }, () => ({
      x: rand(),
      y: rand(),
      size: rand() ** 3,
      phase: rand() * 6.28,
    }))
    let w = 1,
      h = 1,
      last = 0,
      frame = 0,
      x = 0,
      y = 0,
      px = 0,
      py = 0
    function pointer(e: PointerEvent) {
      px = e.clientX / innerWidth - 0.5
      py = e.clientY / innerHeight - 0.5
    }
    const draw = (ms: number) => {
      const moving = !motion.matches && !paused
      const t = moving ? ms * 0.0004 : 0
      if (moving) {
        frame = requestAnimationFrame(draw)
        if (ms - last < 65) return
      }
      last = ms
      x += (px - x) * 0.065
      y += (py - y) * 0.065
      ctx.clearRect(0, 0, w, h)
      const mobile = w < 850
      for (let i = 0; i < (mobile ? 175 : 420); i++) {
        const s = sparks[i],
          r = 0.33 + s.size * 0.98
        const u = s.x * w + (x * 26 + Math.sin(t + s.phase) * 6) * s.size
        const v = s.y * h + (y * 23 + Math.cos(t + s.phase) * 5) * s.size
        ctx.globalAlpha =
          (0.4 + 0.22 * Math.sin(t * 2 + s.phase)) *
          (night ? 1 : 0.52) *
          (u < w * 0.37 ? 0.5 : 1)
        ctx.fillStyle = i % 4 === 0 ? '#fcc48d' : night ? '#aaf4ec' : '#008679'
        ctx.beginPath()
        ctx.arc(u, v, r, 0, Math.PI * 2)
        ctx.fill()
        if (s.size > 0.955) {
          ctx.fillRect(u - 4, v - 0.4, 8, 0.8)
          ctx.fillRect(u - 0.4, v - 4, 0.8, 8)
        }
      }
      const grad = ctx.createLinearGradient(0, 0, w, 0)
      grad.addColorStop(0, '#52d8cf')
      grad.addColorStop(0.24, '#27979530')
      grad.addColorStop(0.42, '#69dfd2')
      grad.addColorStop(0.69, '#ffb764')
      grad.addColorStop(0.85, '#d78445')
      grad.addColorStop(1, '#58d8d1')
      ctx.strokeStyle = grad
      const n = mobile ? 12 : 22
      for (let k = 0; k < n; k++) {
        const p = k / n
        ctx.globalAlpha = (night ? 0.125 : 0.12) * (1 - 0.48 * p)
        ctx.lineWidth = k === 0 ? 1.7 : 0.68
        ctx.beginPath()
        for (let j = 0; j <= 92; j++) {
          const a = j / 92
          const v =
            0.835 +
            0.038 * Math.cos(a * 10 + t * 0.8 + p * 3) +
            0.025 * Math.sin(a * 16 + p * 4 + t * 0.6) +
            0.07 * (p - 0.5) -
            0.28 * Math.pow(a, 8)
          const b = h * (mobile ? 0.69 + (v - 0.75) * 0.6 : v)
          if (!j) ctx.moveTo(0, b)
          else ctx.lineTo(a * w, b)
        }
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }
    const resize = () => {
      cancelAnimationFrame(frame)
      const ratio = Math.min(
        devicePixelRatio,
        1.25,
        1800 / Math.max(1, canvas.clientWidth),
      )
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * ratio
      canvas.height = h * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      last = -100
      draw(performance.now())
    }
    const obs = new ResizeObserver(resize)
    obs.observe(canvas)
    window.addEventListener('pointermove', pointer)
    motion.addEventListener('change', resize)
    return () => {
      obs.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', pointer)
      motion.removeEventListener('change', resize)
    }
  }, [night, paused])
  return <canvas ref={ref} className="cosmos" aria-hidden="true" />
}
