import type { MouseEvent } from 'react'

// Real links work in search results and new tabs. Ordinary clicks stay in the orbit UI.
export function openPanel(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.button ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return
  event.preventDefault()
  location.hash = event.currentTarget.pathname.replace(/^\/|\/$/g, '')
}
