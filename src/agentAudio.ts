// One short turn at a time. Convert the browser's recording to mono WAV.
async function wav(blob: Blob, ctx: AudioContext) {
  const decoded = await ctx.decodeAudioData(await blob.arrayBuffer())
  const offline = new OfflineAudioContext(
    1,
    Math.min(480000, Math.ceil(decoded.duration * 16000)),
    16000,
  )
  const source = offline.createBufferSource()
  source.buffer = decoded
  source.connect(offline.destination)
  source.start()
  const samples = (await offline.startRendering()).getChannelData(0)
  const bytes = new Uint8Array(44 + samples.length * 2)
  const view = new DataView(bytes.buffer)
  function label(i: number, s: string) {
    bytes.set(new TextEncoder().encode(s), i)
  }
  label(0, 'RIFF')
  view.setUint32(4, bytes.length - 8, true)
  label(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, 16000, true)
  view.setUint32(28, 32000, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  label(36, 'data')
  view.setUint32(40, samples.length * 2, true)
  samples.forEach((v, i) =>
    view.setInt16(44 + 2 * i, Math.max(-1, Math.min(1, v)) * 32767, true),
  )
  let binary = ''
  for (let i = 0; i < bytes.length; i += 8192)
    binary += String.fromCharCode(...bytes.subarray(i, i + 8192))
  return btoa(binary)
}
export function record(
  done: (audio: string) => void,
  failed: () => void,
  silent: () => void,
) {
  let closed = false
  let finish = () => {}
  let release = () => {}
  function abort() {
    closed = true
    release()
  }
  async function start() {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true },
    })
    release = () => stream.getTracks().forEach((t) => t.stop())
    if (closed) return release()
    const ctx = new AudioContext()
    const stopTracks = release
    let timer = 0,
      limit = 0
    release = () => {
      clearInterval(timer)
      clearTimeout(limit)
      stopTracks()
      void ctx.close()
    }
    if (ctx.state === 'suspended') await ctx.resume()
    if (closed) return
    const rec = new MediaRecorder(stream)
    const chunks: Blob[] = []
    const meter = ctx.createAnalyser()
    ctx.createMediaStreamSource(stream).connect(meter)
    const samples = new Float32Array(meter.fftSize)
    let lastSound = 0,
      hits = 0
    finish = () => {
      if (rec.state === 'recording') rec.stop()
    }
    rec.ondataavailable = (e) => chunks.push(e.data)
    rec.onerror = () => {
      if (!closed) failed()
      abort()
    }
    rec.onstop = async () => {
      clearInterval(timer)
      clearTimeout(limit)
      stopTracks()
      if (closed) return
      if (hits < 2) {
        abort()
        silent()
        return
      }
      try {
        const data = await wav(new Blob(chunks, { type: rec.mimeType }), ctx)
        if (!closed) done(data)
      } catch {
        if (!closed) failed()
      } finally {
        abort()
      }
    }
    rec.start()
    timer = window.setInterval(() => {
      meter.getFloatTimeDomainData(samples)
      // RMS ignores isolated clicks that would otherwise keep the mic open.
      let power = 0
      for (const sample of samples) power += sample * sample
      if (power / samples.length > 0.000064) {
        hits++
        lastSound = Date.now()
      }
      if (hits >= 2 && lastSound && Date.now() - lastSound >= 760) finish()
    }, 50)
    limit = window.setTimeout(finish, 28000)
  }
  void start().catch(() => {
    if (!closed) failed()
    abort()
  })
  return { abort, finish: () => finish() }
}
