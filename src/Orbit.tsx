import { useEffect, useRef } from 'react'
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from 'three'

const { sin, cos, pow, abs, PI } = Math
const TAU = 2 * PI
const signed = (a: number, p: number) => Math.sign(a) * pow(abs(a), p)
const clamp = (a: number) => Math.max(-1.18, Math.min(1.18, a))

// Curled latitude lines over paired superellipsoids. A separate layer of
// golden, pulsating fibres connects the two hemispheres to the spiral core.
function anatomy(compact: boolean, night: boolean) {
  const vertex: number[] = [],
    tint: number[] = [],
    scale: number[] = []
  const aqua = new Color(night ? '#6aecd9' : '#00796f'),
    amber = new Color(night ? '#ffb25d' : '#b65218')
  const body = new Color(night ? '#218c9b' : '#004548')
  const color = new Color()
  let seed = 1057
  const rnd = () => {
    seed = (1664525 * seed + 1013904223) >>> 0
    return seed / 4294967296
  }
  function add(x: number, y: number, z: number, clr: Color, s: number) {
    vertex.push(x, y, z)
    tint.push(clr.r, clr.g, clr.b)
    scale.push(s)
  }
  const rows = compact ? 62 : 98,
    cols = compact ? 158 : 260
  for (const sign of [-1, 1]) {
    for (let i = 0; i < rows; i++) {
      const lat = ((i + 0.5) / rows - 0.5) * PI
      const gold = i % 13 === 0
      for (let j = 0; j < cols; j++) {
        const u = (j / cols) * TAU
        const v =
          lat +
          cos(lat) *
            (0.088 * sin(u * 5 + lat * 7) + 0.043 * sin(11 * u - 2 * lat))
        const x = cos(v) * cos(u),
          z = cos(v) * sin(u),
          y = sin(v)
        const folds =
          sin(14 * x + 4 * sin(5 * y + z * 2) + 3 * cos(z * 6)) * 0.52 +
          cos(19 * y + 3 * cos(x * 8) + z * 5) * 0.48
        const r = 1 + 0.073 * folds + 0.01 * sin(x * 42 + y * 25 + z * 20)
        const xx = 2.28 * signed(x, 0.86) * r,
          yy = 1.48 * signed(y, 0.87) * r
        const temporal = Math.exp(-((xx + 0.55) ** 2) * 1.3) * Math.max(0, -yy)
        const zz = sign * (0.98 + signed(z, 0.83) * 0.955 * r)
        color.copy(body).lerp(aqua, 0.48 + folds * 0.45)
        if (gold || rnd() > 0.98) color.copy(amber)
        add(
          xx,
          yy + 0.41 - 0.16 * x - 0.13 * temporal,
          zz,
          color,
          (rnd() > 0.992 ? 4.6 : 1.55) * (gold ? 1.32 : 1),
        )
      }
    }
    for (let i = 0; i < 36; i++)
      for (let j = 0; j < 94; j++) {
        const a = (j / 94) * TAU,
          v = (i / 35 - 0.5) * PI
        const x = 0.81 * cos(a) * cos(v),
          y = 0.62 * sin(v)
        add(
          1.12 + x,
          -0.94 + y - 0.12 * x,
          sign * (0.61 + 0.62 * sin(a) * cos(v)),
          i % 7 === 0 ? amber : body,
          1.66,
        )
      }
  }
  for (let i = 0; i < 1450; i++) {
    const t = rnd(),
      a = rnd() * TAU,
      r = (0.36 - 0.21 * t) * (0.68 + rnd() * 0.32)
    add(
      0.48 + 0.48 * t + r * cos(a),
      -0.79 - 1.42 * t,
      r * sin(a),
      i % 7 ? aqua : amber,
      1.52,
    )
  }
  return { vertex, tint, scale }
}
function galaxy(compact: boolean) {
  const vertex: number[] = [],
    tint: number[] = [],
    scale: number[] = []
  const N = compact ? 3900 : 8200
  for (let i = 0; i < N; i++) {
    const t = Math.random(),
      r = i % 9 === 0 ? 2.75 + t * 0.035 : 2 * t * t
    const a =
      i % 9 === 0 ? t * TAU : ((i % 4) * PI) / 2 + 6 * t + Math.random() * 0.62
    vertex.push(
      cos(a) * r,
      (Math.random() - 0.5) * (r > 2 ? 0.04 : 0.28),
      sin(a) * r,
    )
    tint.push(1, 0.38 + 0.55 * (1 - t), 0.12 + 0.6 * (1 - t))
    scale.push(i % 43 ? 1.9 : 4.7)
  }
  return { vertex, tint, scale }
}

type Layer = ReturnType<typeof anatomy>
function cloud(data: Layer, night: boolean, dpr: number) {
  const geo = new BufferGeometry()
  geo.setAttribute('position', new Float32BufferAttribute(data.vertex, 3))
  geo.setAttribute('tint', new Float32BufferAttribute(data.tint, 3))
  geo.setAttribute('size', new Float32BufferAttribute(data.scale, 1))
  const mat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    ...(night ? { blending: AdditiveBlending } : {}),
    uniforms: {
      clock: { value: 0 },
      pixel: { value: dpr },
      alpha: { value: night ? 0.76 : 0.68 },
    },
    vertexShader: `
    attribute float size;
    attribute vec3 tint;
    varying vec3 glow;
    uniform float clock;
    uniform float pixel;
    void main(){
      vec4 point=modelViewMatrix*vec4(position,1.);
      float pulse=pow(max(0.,cos(position.x*2.+position.y+clock*2.7)),16.);
      glow=tint*(.66+.6*pulse);
      gl_Position=projectionMatrix*point;
      gl_PointSize=clamp(pixel*size*(1.+.42*pulse)*10./(-point.z),1.,12.);
    }`,
    fragmentShader: `
    uniform float alpha;
    varying vec3 glow;
    void main(){
      float a=1.-smoothstep(.09,.50,length(gl_PointCoord-.5));
      gl_FragColor=vec4(glow,alpha*a);
      #include <colorspace_fragment>
    }`,
  })
  return new Points(geo, mat)
}
type Props = { turn: number; auto: boolean; night: boolean }
export default function Orbit({ auto, turn, night }: Props) {
  const node = useRef<HTMLDivElement>(null)
  const spin = useRef({ x: -0.19, y: 0.38, auto, turn })
  useEffect(() => {
    const s = spin.current
    s.auto = auto
    s.y += (turn - s.turn) * 0.52
    s.turn = turn
  }, [auto, turn])
  useEffect(() => {
    const host = node.current!
    const canvas = document.createElement('canvas')
    host.appendChild(canvas)
    const compact = host.clientWidth < 600
    const scene = new Scene(),
      brain = new Group(),
      core = new Group()
    const camera = new PerspectiveCamera(38, 860 / 720, 0.1, 80)
    camera.position.z = 10
    const surface = anatomy(compact, night),
      spiral = galaxy(compact)
    const scale = Math.min(devicePixelRatio, compact ? 1.5 : 1.75)
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false })
    const renderer = gl
      ? new WebGLRenderer({ canvas, context: gl, alpha: true })
      : null
    const ctx = renderer ? null : canvas.getContext('2d')
    const shell = cloud(surface, night, scale),
      stars = cloud(spiral, night, scale)
    brain.add(shell)
    core.add(stars)
    brain.add(core)
    scene.add(brain)
    core.position.y = 0.26
    core.rotation.order = 'ZXY'
    core.rotation.x = 0.25
    core.rotation.z = 0.27
    function resize() {
      canvas.width = Math.round(host.clientWidth * scale)
      canvas.height = Math.round(host.clientHeight * scale)
      renderer?.setSize(canvas.width, canvas.height, false)
    }
    const obs = new ResizeObserver(resize)
    obs.observe(host)
    resize()
    const v = new Vector3()
    // Retain drag and true perspective projection even without WebGL2.
    function project(data: Layer, parent: Group, gold: boolean) {
      if (!ctx) return
      ctx.fillStyle = gold ? '#ffb765' : night ? '#71f7e6' : '#007967'
      ctx.globalAlpha = gold ? 0.72 : 0.58
      const s = canvas.width / 520
      for (let i = 0; i < data.vertex.length; i += gold ? 9 : 15) {
        v.fromArray(data.vertex, i)
          .applyMatrix4(parent.matrixWorld)
          .project(camera)
        ctx.fillRect(
          (1 + v.x) * canvas.width * 0.5,
          (1 - v.y) * canvas.height * 0.5,
          s,
          s,
        )
      }
    }
    const state = spin.current
    let down = false,
      startX = 0,
      startY = 0,
      last = 0,
      frame = 0,
      rx = state.x,
      ry = state.y,
      t = 0
    function grab(e: PointerEvent) {
      down = true
      startX = e.clientX
      startY = e.clientY
      canvas.setPointerCapture(e.pointerId)
    }
    function drag(e: PointerEvent) {
      if (!down) return
      state.y += (e.clientX - startX) * 0.012
      state.x = clamp(state.x + (e.clientY - startY) * 0.011)
      startX = e.clientX
      startY = e.clientY
    }
    function release() {
      down = false
    }
    canvas.onpointerdown = grab
    canvas.onpointermove = drag
    canvas.onlostpointercapture = release
    function draw(now: number) {
      frame = requestAnimationFrame(draw)
      if (now - last < 1000 / (down ? 60 : compact ? 30 : 42)) return
      const dt = Math.min(0.06, (now - last) / 1000)
      last = now
      if (state.auto && !down) {
        t += dt
        state.y += dt * 0.32
      }
      rx += (state.x - rx) * 0.23
      ry += (state.y - ry) * 0.23
      brain.rotation.set(rx, ry, 0.04, 'YXZ')
      core.rotation.y = -t * 0.32
      shell.material.uniforms.clock.value = t
      stars.material.uniforms.clock.value = t
      if (renderer) renderer.render(scene, camera)
      else if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        scene.updateMatrixWorld()
        camera.updateMatrixWorld()
        project(surface, brain, false)
        project(spiral, core, true)
      }
    }
    draw(performance.now())
    return () => {
      cancelAnimationFrame(frame)
      obs.disconnect()
      canvas.remove()
      for (const obj of [shell, stars]) {
        obj.geometry.dispose()
        obj.material.dispose()
      }
      renderer?.dispose()
    }
  }, [night])
  return (
    <div
      ref={node}
      className="sculpture"
      aria-label="Rotatable particle brain"
      role="img"
    />
  )
}
