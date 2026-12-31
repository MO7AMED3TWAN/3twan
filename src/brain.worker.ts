import { startBrain, type FrameState } from './renderBrain'

// The window sends interaction changes. Rendering and shader work stay here.
let latest: { current: FrameState } | undefined
self.onmessage = ({
  data,
}: MessageEvent<{ canvas?: OffscreenCanvas; state: FrameState }>) => {
  if (data.canvas) {
    latest = { current: data.state }
    startBrain(data.canvas, latest, (ready) => self.postMessage(ready))
  } else if (latest) latest.current = data.state
}
