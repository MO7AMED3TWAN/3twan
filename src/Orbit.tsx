import { useEffect, useRef } from 'react'
import {
  BufferGeometry,
  Float32BufferAttribute,
  Points,
  PointsMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
  AdditiveBlending,
} from 'three'

// The glass illustration stays visible while WebGL loads or when it is unavailable.
export default function Orbit() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const context = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
    })
    if (!context) return
    const scene = new Scene(),
      camera = new PerspectiveCamera(38, 860 / 708, 0.1, 80)
    camera.position.z = 10
    const renderer = new WebGLRenderer({ canvas, context, alpha: true })
    const compact = canvas.clientWidth < 540
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, compact ? 1 : 1.5))
    renderer.setSize(compact ? 500 : 860, compact ? 412 : 708, false)
    const sets = [0, 1, 2].map((n) => {
      const geo = new BufferGeometry(),
        coords: number[] = []
      const count = compact ? 75 : 165
      for (let j = 0; j < count; j++) {
        const a = (2 * Math.PI * j) / count,
          r = 3.08 + n * 0.18 + Math.sin(j * 17) * 0.06
        coords.push(r * Math.cos(a), Math.sin(j * 75) * 0.045, r * Math.sin(a))
      }
      geo.setAttribute('position', new Float32BufferAttribute(coords, 3))
      const mat = new PointsMaterial({
        size: compact ? 0.034 : 0.024,
        color: 0xffcb81,
        transparent: true,
        opacity: 0.8,
        blending: AdditiveBlending,
        depthWrite: false,
      })
      const ring = new Points(geo, mat)
      ring.rotation.order = 'ZXY'
      ring.rotation.z = [0.35, -0.2, 0.51][n]
      ring.rotation.x = [0.18, 0.32, 0.25][n]
      ring.position.set(0.03, 0.3, 0)
      scene.add(ring)
      return ring
    })
    let last = 0
    renderer.setAnimationLoop((time) => {
      if (time - last < 1000 / (compact ? 24 : 40)) return
      last = time
      sets.forEach((s, i) => {
        s.rotation.y = time * 0.00012 * (1 + i)
        s.material.opacity = 0.55 + 0.35 * Math.sin(time * 0.001 + i)
      })
      renderer.render(scene, camera)
    })
    return () => {
      renderer.setAnimationLoop(null)
      sets.forEach((s) => {
        s.geometry.dispose()
        s.material.dispose()
      })
      renderer.dispose()
    }
  }, [])
  return <canvas aria-hidden="true" ref={ref} />
}
