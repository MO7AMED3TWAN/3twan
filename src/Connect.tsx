import { openPanel } from './openPanel'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Github,
  Linkedin,
  Send,
} from 'lucide-react'
import { profile, services } from './portfolio'
import ServiceArt from './ServiceArt'
import './Connect.css'

export function Services({ slug }: { slug?: string }) {
  const deck = useRef<HTMLDivElement>(null)
  const selected = services.find((s) => s.id === slug)
  // Keep a separate draft for each visited service until the panel unmounts.
  const [visited, setVisited] = useState<string[]>([])
  const [shown, setShown] = useState(selected)
  if (selected && shown !== selected) setShown(selected)
  if (selected && !visited.includes(selected.id))
    setVisited([...visited, selected.id])
  const cancel = useRef<() => void>(() => {})
  function reveal(target: HTMLElement, done?: () => void) {
    cancel.current()
    const body = target.closest<HTMLElement>('.panelBody')!
    target.focus({ preventScroll: true })
    const start = body.scrollTop
    const end = Math.max(
      0,
      Math.min(body.scrollHeight - body.clientHeight, target.offsetTop - 22),
    )
    const begin = performance.now()
    let frame = 0
    let deadline = 0
    function stop() {
      clearTimeout(deadline)
      cancelAnimationFrame(frame)
      body.removeEventListener('wheel', interrupt)
      body.removeEventListener('touchstart', interrupt)
    }
    function interrupt() {
      stop()
      done?.()
    }
    function tick(now: number) {
      const t = Math.min(1, Math.max(0, (now - begin) / 440))
      body.scrollTop = start + (end - start) * (1 - (1 - t) ** 3)
      if (t < 1) frame = requestAnimationFrame(tick)
      else interrupt()
    }
    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      Math.abs(end - start) < 2
    ) {
      body.scrollTop = end
      done?.()
      return
    }
    // Finish even when the browser heavily throttles animation frames.
    deadline = window.setTimeout(() => tick(begin + 440), 520)
    cancel.current = stop
    body.addEventListener('wheel', interrupt, { passive: true })
    body.addEventListener('touchstart', interrupt, { passive: true })
    frame = requestAnimationFrame(tick)
  }
  useEffect(() => {
    const root = deck.current!
    if (selected)
      reveal(root.querySelector<HTMLElement>('.scInquiry:not([hidden])')!)
    else if (shown)
      reveal(
        root.querySelector<HTMLElement>('[data-service="' + shown.id + '"]')!,
        () => setShown(undefined),
      )
    return () => cancel.current()
  }, [selected, shown])
  return (
    <div className="scDeck" ref={deck}>
      {services.map((service, i) => (
        <a
          key={service.id}
          className="scCard"
          href={'/services/' + service.id + '/'}
          data-service={service.id}
          aria-expanded={selected === service}
          aria-controls={'inquiry-' + service.id}
          onClick={(e) => {
            if (e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)
              return
            if (selected === service) {
              e.preventDefault()
              reveal(document.getElementById('inquiry-' + service.id)!)
            } else openPanel(e)
          }}
        >
          <ServiceArt index={i} />
          <div className="scText">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <div className="scLink">
              Contact me <ArrowRight />
            </div>
          </div>
        </a>
      ))}
      {services.map((service, i) => (
        <section
          key={service.id}
          className="scInquiry"
          id={'inquiry-' + service.id}
          hidden={shown !== service}
          tabIndex={-1}
          aria-label={service.title}
          style={{ order: i * 2 + 1 }}
        >
          <div className="scReturn">
            <strong>{service.title}</strong>
            <a
              href="#services"
              onClick={(e) => {
                if (history.state?.previous === 'services') {
                  e.preventDefault()
                  history.back()
                }
              }}
            >
              <ArrowUp /> Back to services
            </a>
          </div>
          {visited.includes(service.id) && <Contact service={service.id} />}
        </section>
      ))}
    </div>
  )
}

function Direct() {
  const [copied, setCopied] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('Email copied')
    } catch {
      setCopied('Select the address to copy it manually.')
    }
  }
  return (
    <aside className="scDirect">
      <div className="scByline">
        <img src="/about.jpg" alt="" width="800" height="899" />
        <div>
          <strong>Mohamed Atwan</strong>
          <span>
            {profile.title} · {profile.location}
          </span>
        </div>
      </div>
      <h3>
        Let’s talk about <em>your project.</em>
      </h3>
      <p>
        Tell me what you’re building, where you’re stuck or what role you’re
        hiring for.
      </p>
      <div className="scAddress">
        <a href={'mailto:' + profile.email}>
          <Mail />
          {profile.email}
        </a>
        <button
          type="button"
          aria-label="Copy email address"
          onClick={copyEmail}
          onBlur={() => setCopied('')}
        >
          {copied === 'Email copied' ? <Check /> : <Copy />}
        </button>
      </div>
      <span role="status">{copied}</span>
      <div className="scAddress">
        <a href={profile.whatsapp} target="_blank" rel="noreferrer">
          <MessageCircle />
          WhatsApp · {profile.phone}
          <ArrowUpRight />
        </a>
      </div>
      <div className="scSocial">
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <Linkedin />
          LinkedIn
          <ArrowUpRight />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <Github />
          GitHub
          <ArrowUpRight />
        </a>
      </div>
    </aside>
  )
}

export function Contact({ service }: { service?: string }) {
  const initial =
    services.find((s) => s.id === service) ?? services[Number(service)]
  const [topic, setTopic] = useState(initial?.title ?? '')
  const [length, setLength] = useState(0)
  const [status, setStatus] = useState('')
  const busy = status === 'Sending…'
  const prompt = services.find((s) => s.title === topic)?.prompt
  const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    const form = e.currentTarget
    const data = new FormData(form)
    if (
      !String(data.get('name')).trim() ||
      String(data.get('message')).trim().length < 10
    ) {
      setStatus('Add your name and at least 10 characters of detail.')
      return
    }
    if (!key) {
      const body = [
        data.get('message'),
        '',
        data.get('name'),
        data.get('email'),
        data.get('preferred_date'),
      ].join('\n')
      window.location.href =
        'mailto:' +
        profile.email +
        '?subject=' +
        encodeURIComponent(topic) +
        '&body=' +
        encodeURIComponent(body)
      setStatus(
        'Send the draft in your email app, or use the email address above.',
      )
      return
    }
    data.set('access_key', key)
    data.set('subject', 'Portfolio inquiry · ' + topic)
    data.set('from_name', String(data.get('name')))
    if (!data.get('preferred_date')) data.set('preferred_date', 'Not specified')
    setStatus('Sending…')
    try {
      const result = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
        signal: AbortSignal.timeout(30000),
      })
      if (!result.ok || !(await result.json()).success) throw Error()
      form.reset()
      setTopic(initial?.title ?? '')
      setLength(0)
      setStatus('Message sent. Thanks for getting in touch.')
    } catch {
      setStatus('Could not send. Try again or email me directly.')
    }
  }
  return (
    <div className="scContact">
      <Direct />
      <form
        className="scForm"
        onSubmit={send}
        onChange={() => {
          if (!busy) setStatus('')
        }}
      >
        <h4>
          Send a message <Send />
        </h4>
        <fieldset disabled={busy}>
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Full name"
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              autoComplete="email"
              type="email"
              required
              placeholder="you@company.com"
            />
          </label>
          <label>
            Topic
            <select
              name="project_type"
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <option value="">Select a topic</option>
              {services.map((s) => (
                <option key={s.id}>{s.title}</option>
              ))}
              <option>Hiring or collaboration</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Preferred date <span>(optional)</span>
            <input type="date" name="preferred_date" />
          </label>
          <label className="scMessage">
            Message <span>{length}/500</span>
            <textarea
              name="message"
              rows={4}
              minLength={10}
              maxLength={500}
              required
              placeholder={
                prompt ?? 'Tell me a little about the project or opportunity.'
              }
              onChange={(e) => setLength(e.target.value.length)}
            />
          </label>
        </fieldset>
        <button className="scSend" disabled={busy}>
          {busy ? 'Sending…' : key ? 'Send message' : 'Open email draft'}
          <ArrowUpRight />
        </button>
        <div role="status">{status}</div>
      </form>
    </div>
  )
}
