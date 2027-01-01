import {
  useLayoutEffect,
  useRef,
  type PointerEvent,
  type MouseEvent,
} from 'react'

type Point = { x: number; y: number }

export function useChatMove(mini: boolean, inPanel: boolean) {
  const dock = useRef<HTMLDivElement>(null)
  const positions = useRef<{ window?: Point; mini?: Point }>({})
  const key = mini ? 'mini' : 'window'
  const drag = useRef<{ id: number; start: Point; origin: Point } | null>(null)
  const moved = useRef(false)

  function place(el: HTMLDivElement, point: Point) {
    const area = el.closest('dialog')?.getBoundingClientRect()
    const vv = window.visualViewport
    const left = vv?.offsetLeft || 0,
      top = vv?.offsetTop || 0
    const right = left + (vv?.width || innerWidth),
      bottom = top + (vv?.height || innerHeight)
    const minX = Math.max(area?.left || 0, left) + 6,
      minY = Math.max(area?.top || 0, top) + 6
    const maxX = Math.min(area?.right ?? right, right) - el.offsetWidth - 6
    const maxY = Math.min(area?.bottom ?? bottom, bottom) - el.offsetHeight - 6
    const x = Math.max(minX, Math.min(point.x, maxX))
    const y = Math.max(minY, Math.min(point.y, maxY))
    el.style.left = x - (area ? area.left + 1 : 0) + 'px'
    el.style.top = y - (area ? area.top + 1 : 0) + 'px'
    el.style.right = 'auto'
    el.style.bottom = 'auto'
  }
  useLayoutEffect(() => {
    const el = dock.current!
    function fit() {
      const p = positions.current[key]
      if (p) place(el, p)
      else
        for (const prop of ['left', 'right', 'top', 'bottom'])
          el.style.removeProperty(prop)
    }
    fit()
    const resize = new ResizeObserver(fit)
    resize.observe(el)
    const panel = el.closest('dialog')
    if (panel) resize.observe(panel)
    panel?.addEventListener('animationend', fit)
    window.addEventListener('resize', fit)
    const vv = window.visualViewport
    vv?.addEventListener('resize', fit)
    vv?.addEventListener('scroll', fit)
    return () => {
      resize.disconnect()
      panel?.removeEventListener('animationend', fit)
      window.removeEventListener('resize', fit)
      vv?.removeEventListener('resize', fit)
      vv?.removeEventListener('scroll', fit)
      drag.current = null
    }
  }, [key, inPanel])
  const handle = {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (
        e.button !== 0 ||
        !e.isPrimary ||
        (!mini && (e.target as Element).closest('button'))
      )
        return
      const r = dock.current!.getBoundingClientRect()
      moved.current = false
      drag.current = {
        id: e.pointerId,
        start: { x: e.clientX, y: e.clientY },
        origin: { x: r.left, y: r.top },
      }
      e.currentTarget.setPointerCapture(e.pointerId)
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      const d = drag.current
      if (!d || d.id !== e.pointerId) return
      const dx = e.clientX - d.start.x,
        dy = e.clientY - d.start.y
      if (!moved.current && Math.hypot(dx, dy) < 5) return
      moved.current = true
      const next = { x: d.origin.x + dx, y: d.origin.y + dy }
      positions.current[key] = next
      place(dock.current!, next)
    },
    onLostPointerCapture() {
      drag.current = null
    },
    onClickCapture(e: MouseEvent<HTMLElement>) {
      if (
        moved.current &&
        e.detail &&
        (mini || !(e.target as Element).closest('button'))
      ) {
        e.preventDefault()
        e.stopPropagation()
      }
      moved.current = false
    },
  }
  return { dock, handle }
}
