import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Linkedin,
  Quote,
} from 'lucide-react'
import { profile, testimonials } from './portfolio'
import './Testimonials.css'

const count = testimonials.length
const recommendations = profile.linkedin + 'details/recommendations/'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const touch = useRef<{ x: number; y: number; id: number } | null>(null)
  const person = testimonials[index]
  function move(step: number) {
    setDirection(Math.sign(step))
    setIndex((prev) => (prev + step + count) % count)
    touch.current = null
  }
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        move(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  function start(event: PointerEvent<HTMLDivElement>) {
    if (
      !event.isPrimary ||
      event.button !== 0 ||
      (event.target as HTMLElement).closest('a,button')
    )
      return
    touch.current = { x: event.clientX, y: event.clientY, id: event.pointerId }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function drag(event: PointerEvent<HTMLDivElement>) {
    const pos = touch.current
    if (!pos || event.pointerId !== pos.id) return
    const dx = event.clientX - pos.x
    if (Math.abs(dx) < 6) return
    const el = event.currentTarget
    el.dataset.dragging = 'true'
    el.style.setProperty(
      '--rwX',
      Math.max(-140, Math.min(140, dx * 0.68)) + 'px',
    )
    el.style.setProperty(
      '--rwAngle',
      Math.max(-7, Math.min(7, dx * 0.034)) + 'deg',
    )
  }
  function finish(event: PointerEvent<HTMLDivElement>) {
    const el = event.currentTarget
    const pos = touch.current
    if (pos && pos.id !== event.pointerId) return
    touch.current = null
    delete el.dataset.dragging
    el.style.removeProperty('--rwX')
    el.style.removeProperty('--rwAngle')
    if (!pos || event.type !== 'pointerup') return
    const dx = event.clientX - pos.x
    if (
      Math.abs(dx) > Math.max(35, Math.min(75, el.clientWidth * 0.12)) &&
      Math.abs(dx) > Math.abs(event.clientY - pos.y) * 1.25
    )
      move(dx < 0 ? 1 : -1)
  }
  const initials = person.name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
  return (
    <section
      className="rwDeck"
      aria-label="Professional recommendations"
      aria-roledescription="carousel"
    >
      <div
        className="rwPile"
        onPointerDown={start}
        onPointerMove={drag}
        onPointerUp={finish}
        onPointerCancel={finish}
        onLostPointerCapture={finish}
      >
        <div className="rwLeaf" aria-hidden="true" />
        <div className="rwLeaf" aria-hidden="true" />
        <div className="rwFront" aria-live="polite" aria-atomic="true">
          <figure
            key={index}
            data-from={direction}
            aria-label={`${index + 1} of ${count}`}
          >
            <figcaption>
              <span className="rwPortrait" aria-hidden="true">
                {initials}
                <img
                  src={person.photo}
                  alt=""
                  draggable={false}
                  onError={(e) => (e.currentTarget.hidden = true)}
                />
                <img
                  src={
                    'https://unavatar.io/linkedin/' +
                    person.handle +
                    '?fallback=false'
                  }
                  alt=""
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={(e) => (e.currentTarget.hidden = true)}
                />
              </span>
              <div>
                <strong>{person.name}</strong>
                <span>{person.role}</span>
                <span className="rwDate">{person.date}</span>
              </div>
              <Quote className="rwQuote" aria-hidden="true" />
            </figcaption>
            <blockquote>{person.content}</blockquote>
            <div className="rwSource">
              <a
                href={'https://www.linkedin.com/in/' + person.handle + '/'}
                target="_blank"
                rel="noreferrer"
                aria-label={'View ' + person.name + ' on LinkedIn'}
              >
                <Linkedin />
                View profile
                <ArrowUpRight />
              </a>
              <a href={recommendations} target="_blank" rel="noreferrer">
                Read full text <ArrowUpRight />
              </a>
            </div>
          </figure>
        </div>
      </div>
      <div className="rwControls">
        <button aria-label="Previous testimonial" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <div>
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              aria-label={'Show testimonial from ' + item.name}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => {
                if (i !== index) move(i - index)
              }}
            />
          ))}
        </div>
        <button aria-label="Next testimonial" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </section>
  )
}
