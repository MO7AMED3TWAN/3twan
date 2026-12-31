import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  Mesh,
  NormalBlending,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
} from 'three'

const tau = 2 * Math.PI
const { cos, sin } = Math

// Welded, quantized mesh. See public/cortex-license.txt for provenance.
// Header [vertex count, face count], four int16 per vertex, uint16 indices.
function unpack(data: ArrayBuffer) {
  const [n, faces] = new Uint16Array(data, 0, 2)
  const raw = new Int16Array(data, 4, n * 4)
  const pos = new Float32Array(3 * n),
    curve = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 3; j++) pos[3 * i + j] = raw[4 * i + j] / 32000
    curve[i] = raw[i * 4 + 3] / 32000
  }
  const geometry = new BufferGeometry()
  geometry.setIndex(
    new BufferAttribute(new Uint16Array(data, 4 + n * 8, 3 * faces), 1),
  )
  geometry.setAttribute('position', new BufferAttribute(pos, 3))
  geometry.setAttribute('relief', new BufferAttribute(curve, 1))
  geometry.computeVertexNormals()
  return geometry
}

// Surface shading uses view-dependent rims, reflected strips, and a wave
// traveling through the folds whenever the menu opens or closes.
const glassVertex = `
 attribute float relief;
 varying vec3 vNormal,viewPos,localPos;
 varying float crest;
 void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   viewPos=p.xyz; localPos=position; crest=relief;
   vNormal=normalMatrix*normal;
   gl_Position=projectionMatrix*p;
 }`
const glassFragment = `
 uniform float time,flash,night,strength;
 uniform vec2 point;
 varying vec3 vNormal,viewPos,localPos;
 varying float crest;
 float band(float n,float width){return exp(-abs(n)*width);}
 void main(){
   vec3 N=normalize(vNormal), V=normalize(-viewPos);
   vec3 R=reflect(-V,N);
   vec3 gold=vec3(1.,.51,.18),sea=vec3(.11,.81,.76),ice=vec3(.76,1.,.97);
   float rim=1.-clamp(dot(N,V),0.,1.);
   float key=max(0.,dot(N,normalize(vec3(-.6,.9,.42))));
   float ao=smoothstep(.15,.83,crest);
   float r=length(viewPos.xy-vec2(0.,.11));
   float spark=band(r-flash,15.);
   float hot=strength*exp(-5.*dot(viewPos.xy-point,viewPos.xy-point));
   float stripe=sin(localPos.x*4.+localPos.y*3.+localPos.z*6.+time*.65);
   vec3 sheen=mix(sea,gold,smoothstep(.48,.97,stripe));
   vec3 base=mix(vec3(.015,.085,.105),vec3(.018,.23,.26),ao*(.19+key*.81));
   base+=sheen*(.075+.64*pow(rim,2.1))*(.15+.85*ao);
   base+=ice*pow(rim,4.0)*.62;
   base+=ice*band(R.y-.55+.15*R.x,29.)*(.09+.58*ao);
   base+=gold*band(R.x+.82+.16*R.y,32.)*(.15+.58*ao);
   base+=sea*max(0.,R.y)*.115;
   float vein=localPos.x*3.+localPos.z*6.+localPos.y*7.+crest*2.4;
   float stria=sin(vein*6.+1.9*sin(vein*.72+localPos.z*7.)-.26*time);
   base+=sheen*pow(max(0.,stria),6.)*(.04+rim*.27+.083*ao);
   float thread=sin(crest*74.+localPos.z*8.+localPos.x*5.-time*.7);
   base+=gold*pow(max(0.,thread),38.)*.21*ao;
   base*=.91-.17*max(N.y,0.);
   base+=ice*pow(rim,5.)*.18;
   base+=ice*pow(max(0.,dot(R,normalize(vec3(.48,.82,.22)))),33.)*.69;
   base+=gold*band(crest-.56,50.)*(.35+.24*stripe);
   base+=sheen*band(crest-.7+.045*sin(localPos.x*17.+time),88.)*.24;
   base+=gold*hot*(.38+rim)+(.82*gold+.18*ice)*spark*(.26+rim);
   base*=1.-.55*exp(-9.*r*r);
   base+=vec3(.29,.103,.015)*exp(-12.*r*r);
   base+=.045*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
   if(night<.5)base=mix(base,vec3(.55,.8,.71),.12+.1*ao);
   gl_FragColor=vec4(base,1.);
 }`

const pointVertex = `
 attribute vec3 tint;
 attribute float size;
 uniform float time,px,flash;
 varying vec3 light;
 void main(){
   vec4 pos=modelViewMatrix*vec4(position,1.);
   float twinkle=.74+.25*cos(time*2.7+size*38.+position.x*27.);
   float fire=exp(-abs(length(pos.xy)-flash)*12.);
   light=tint*(twinkle+.82*fire);
   gl_Position=projectionMatrix*pos;
   gl_PointSize=clamp(size*px*(1.+.42*fire)*4.5/-pos.z,1.,96.);
 }`
const pointFragment = `
 varying vec3 light;
 uniform float opacity;
 void main(){
   vec2 d=gl_PointCoord-.5;
   float a=dot(d,d)*4.;
   float power=exp(-8.*a)+.15*exp(-3.*a);
   gl_FragColor=vec4(light,opacity*power);
 }`

export function sceneFor(data: ArrayBuffer, night: boolean, compact: boolean) {
  const scene = new Scene(),
    shell = unpack(data)
  const uniforms = {
    time: { value: 0 },
    flash: { value: -5 },
    point: { value: new Vector2() },
    strength: { value: 0 },
    night: { value: night ? 1 : 0 },
    px: { value: 1 },
  }
  const brain = new Mesh(
    shell,
    new ShaderMaterial({
      uniforms,
      vertexShader: glassVertex,
      fragmentShader: glassFragment,
    }),
  )
  scene.add(brain)
  const spiral = new Group(),
    ring = new Group()
  scene.add(spiral, ring)
  const layers: Points<BufferGeometry, ShaderMaterial>[] = []
  let seed = 135
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const bell = () => rand() + rand() + rand() - 1.5
  function layer(parent: Group | Mesh, front: boolean, opacity: number) {
    const vertices: number[] = [],
      colors: number[] = [],
      sizes: number[] = []
    return {
      add(
        x: number,
        y: number,
        z: number,
        size: number,
        amber: number,
        brightness: number,
      ) {
        vertices.push(x, y, z)
        sizes.push(size)
        colors.push(
          (0.29 + 0.71 * amber) * brightness,
          (0.98 - 0.43 * amber) * brightness,
          (1 - 0.79 * amber) * brightness,
        )
      },
      finish() {
        const geometry = new BufferGeometry()
        geometry.setAttribute(
          'position',
          new Float32BufferAttribute(vertices, 3),
        )
        geometry.setAttribute('tint', new Float32BufferAttribute(colors, 3))
        geometry.setAttribute('size', new Float32BufferAttribute(sizes, 1))
        const material = new ShaderMaterial({
          transparent: true,
          depthWrite: false,
          depthTest: !front,
          blending: night || front ? AdditiveBlending : NormalBlending,
          uniforms: { ...uniforms, opacity: { value: opacity } },
          vertexShader: pointVertex,
          fragmentShader: pointFragment,
        })
        const points = new Points(geometry, material)
        parent.add(points)
        layers.push(points)
      },
    }
  }
  const dust = layer(brain, false, 0.83)
  const pos = shell.getAttribute('position')
  for (let i = 0; i < pos.count; i += compact ? 2 : 1) {
    const k = 1 + rand() ** 5 * 0.16
    dust.add(
      pos.getX(i) * k,
      pos.getY(i) * k,
      pos.getZ(i) * k,
      1.3 + rand() ** 5 * 3.5,
      rand() > 0.79 ? 1 : 0,
      rand() * 0.78 + 0.32,
    )
  }
  dust.finish()
  // Narrow illuminated rings pass in front of and behind the opaque cortex.
  const orbit = layer(ring, false, 0.98)
  for (let i = 0; i < (compact ? 4900 : 8800); i++) {
    const a = tau * rand(),
      width = i % 6 === 0 ? 0.083 : 0.005
    const r = (i % 4 ? 1.19 : 1.235) + bell() * width
    orbit.add(
      r * cos(a),
      bell() * width,
      r * sin(a),
      i % 50 === 0 ? 5.6 : 1.55 + rand() * 2.2,
      i % 6 ? 1 : 0.1,
      rand() * 0.95 + 0.43,
    )
  }
  for (let i = 0; i < 90; i++)
    orbit.add(
      1.19 * cos(i * 0.003),
      0,
      1.19 * sin(i * 0.003),
      2 + 7 * (i / 90),
      0.74,
      0.72,
    )
  orbit.finish()
  const galaxy = layer(spiral, true, 0.84)
  for (let i = 0; i < (compact ? 6700 : 12900); i++) {
    const t = rand(),
      r = 0.62 * t ** 1.45,
      a = 5.6 * t + (tau * (i % 3)) / 3 + bell() * 0.54
    galaxy.add(
      r * cos(a) + bell() * 0.014,
      bell() * (0.022 + r * 0.08),
      r * sin(a) + bell() * 0.021,
      rand() ** 5 * 3 + 1.76,
      i % 14 ? 0.98 : 0.06,
      (1 - t * 0.67) * (0.62 + rand()),
    )
  }
  for (let i = 0; i < 12; i++) galaxy.add(0, 0, 0, 17 + i * 7, 0.95, 0.39)
  galaxy.finish()
  return {
    scene,
    brain,
    ring,
    spiral,
    uniforms,
    setNight(dark: boolean) {
      uniforms.night.value = Number(dark)
      for (const { material } of layers) {
        if (material.depthTest)
          material.blending = dark ? AdditiveBlending : NormalBlending
      }
    },
    dispose() {
      for (const item of [brain, ...layers]) {
        item.geometry.dispose()
        item.material.dispose()
      }
    },
  }
}

export { PerspectiveCamera, WebGLRenderer } from 'three'
