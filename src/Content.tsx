import { useRef, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Star,
  Braces,
  BrainCircuit,
  Cloud,
  Code2,
  Compass,
  Github,
  Linkedin,
  MessagesSquare,
  Quote,
  Sparkle,
  Workflow,
  Mail,
  MessageSquare,
  Award,
} from 'lucide-react'
import {
  profile,
  projects,
  articles,
  services,
  skillCategories,
  experience,
  testimonials,
} from './portfolio'
import Guide, { type ChatProps } from './Guide'
import { paths } from './marks'
import About from './About'

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((a) => (
        <li key={a}>
          {Object.hasOwn(paths, a.toLowerCase()) && (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={paths[a.toLowerCase() as keyof typeof paths]} />
            </svg>
          )}
          {a}
        </li>
      ))}
    </ul>
  )
}
function Booking({ service }: { service?: string }) {
  const [status, setStatus] = useState('')
  const [length, setLength] = useState(0)
  const busy = status === 'Sending…'
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget,
      data = new FormData(form)
    const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!key) {
      setStatus(
        'Booking is unavailable in this preview. Please use email or WhatsApp to get in touch.',
      )
      return
    }
    if (
      !String(data.get('name')).trim() ||
      String(data.get('message')).trim().length < 10
    ) {
      setStatus(
        'Enter your name and at least 10 characters of project details.',
      )
      return
    }
    data.set('access_key', key)
    data.set('subject', 'New Consultation Request from 3twan.com')
    data.set('from_name', String(data.get('name')))
    if (!data.get('preferred_date')) data.set('preferred_date', 'Not specified')
    setStatus('Sending…')
    try {
      const result = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      })
      if (!result.ok || !(await result.json()).success) throw Error()
      form.reset()
      setLength(0)
      setStatus('Request sent. I’ll follow up by email.')
    } catch {
      setStatus('Could not send. Please retry or email me directly.')
    }
  }

  return (
    <div className="tile booking">
      <h3>Book a consultation</h3>
      <form onSubmit={send} className="consult">
        <label>
          {'Your name'}
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          {'Email address'}
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          {'Project type'}
          <select
            name="project_type"
            required
            defaultValue={services[Number(service)]?.title || ''}
          >
            <option value="">{'Select a service'}</option>
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label>
          {'Preferred date (optional)'}
          <input name="preferred_date" type="date" />
        </label>
        <label className="wide">
          {'Project details'} · {length}/500
          <textarea
            minLength={10}
            maxLength={500}
            required
            name="message"
            rows={4}
            onChange={(e) => setLength(e.target.value.length)}
          />
        </label>
        <button className="pill wide" disabled={busy}>
          {'Request consultation'} <ArrowUpRight />
        </button>
        <span className="wide" role="status">
          {status}
        </span>
      </form>
    </div>
  )
}
function Contact({ service }: { service?: string }) {
  return (
    <div className="split contactPage">
      <aside className="contactIntro">
        <small>Available for projects</small>
        <h3 className="headline">
          Let’s build <em>together.</em>
        </h3>
        <p>Available for new projects and consulting opportunities.</p>
        <div className="direct">
          <a href={'mailto:' + profile.email}>
            <Mail />
            {profile.email}
            <ArrowUpRight />
          </a>
          <a href={profile.whatsapp}>
            <MessageSquare />
            <bdi dir="ltr">{profile.phone}</bdi>
            <ArrowUpRight />
          </a>
          <a href={profile.github}>
            <Github />
            GitHub
            <ArrowUpRight />
          </a>
          <a href={profile.linkedin}>
            <Linkedin />
            LinkedIn
            <ArrowUpRight />
          </a>
        </div>
      </aside>
      <Booking service={service} />{' '}
    </div>
  )
}
function Features({ items }: { items: string[] }) {
  return (
    <ul className="features">
      {items.map((f) => (
        <li key={f}>
          <Check />
          {f}
        </li>
      ))}
    </ul>
  )
}

// Draw ornaments for service and article covers at any resolution.
function LineArt({ variant }: { variant: number }) {
  return (
    <svg className="lineArt" viewBox="0 0 400 180" aria-hidden="true">
      {Array.from({ length: 34 }, (_, i) => {
        const t = i / 33,
          c = i % 8 === 0 ? 'var(--goldLine)' : 'currentColor'
        return variant === 0 ? (
          <ellipse
            key={i}
            cx="200"
            cy="90"
            rx={100 - 25 * t}
            ry={23 + 28 * t}
            transform={'rotate(' + i * 5.3 + ' 200 90)'}
            stroke={c}
          />
        ) : variant === 1 ? (
          <path
            key={i}
            d={
              'M-4 90 C85 ' +
              (50 + 120 * t) +
              ' 113 ' +
              (250 - 390 * t) +
              ' 200 90 S315 ' +
              (-70 + 305 * t) +
              ' 404 90'
            }
            stroke={c}
          />
        ) : (
          <rect
            key={i}
            x={124 + t * 36}
            y={14 + t * 36}
            width={152 - t * 72}
            height={152 - t * 72}
            rx="26"
            transform={'rotate(' + t * 122 + ' 200 90)'}
            stroke={c}
          />
        )
      })}
    </svg>
  )
}
function Work({ slug }: { slug?: string }) {
  const p = projects.find((item) => item.slug === slug)
  if (!p)
    return (
      <div className="collection three works">
        {[1, 0, 2].map((n) => {
          const item = projects[n]
          return (
            <a
              className="tile itemLink work"
              key={item.slug}
              href={'#projects/' + item.slug}
            >
              <div className="cover">
                <img src={item.image} alt="" />
              </div>
              <div className="itemCopy">
                <small>{item.category}</small>
                <h3>{item.title}</h3>
                <p>
                  {
                    [
                      'RAG · LangChain · Qdrant',
                      'Egyptian Arabic & MSA · 5th in MTC-AIC2',
                      'Demand forecasting · Top 8, Huawei Spark Infinity',
                    ][n]
                  }
                </p>
                <span className="textAction">
                  View project <ArrowUpRight />
                </span>
              </div>
            </a>
          )
        })}
      </div>
    )
  return (
    <article className="detailPage">
      <a className="back" href="#projects">
        <ArrowLeft />
        All projects
      </a>
      <div className="split detailSplit">
        <div className="projectCover">
          <img src={p.image} alt="" />
          <Tags items={p.technologies} />
        </div>
        <div className="sectionCopy">
          <small>{p.category}</small>
          <h3 className="headline">{p.title}</h3>
          <p>{p.description}</p>
          <Features items={p.features} />
          <div className="links">
            <a
              className="pill"
              href={p.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github />
              {p.github === profile.github ? 'GitHub profile' : 'View code'}
              <ArrowUpRight />
            </a>
            {p.demo !== '/' ? (
              <a href={p.demo}>
                Live demo <ArrowUpRight />
              </a>
            ) : (
              <span>Live demo coming soon</span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
export default function Content({
  section,
  slug,
  chat,
}: {
  section: string
  slug?: string
  chat: ChatProps
}) {
  const article = articles.find((a) => a.slug === slug)
  const skillIcons = [BrainCircuit, Code2, Braces, Cloud]
  const serviceIcons = [Compass, MessagesSquare, Workflow]
  const [selected, setSelected] = useState<number | null>(null)
  const booking = useRef<HTMLDivElement>(null)
  function startConsultation(index: number) {
    setSelected(index)
    requestAnimationFrame(() => {
      const form = booking.current
      if (!form) return
      const select = form.querySelector('select')
      if (select) select.value = services[index].title
      form.querySelector('input')?.focus({ preventScroll: true })
      form.scrollIntoView({
        block: 'start',
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      })
    })
  }
  switch (section) {
    case 'assistant':
      return (
        <div className="split assistantPage">
          <div className="voiceArt" aria-hidden="true">
            <img src="/aurora.webp" alt="" />
          </div>
          <Guide {...chat} />
        </div>
      )
    case 'projects':
      return <Work slug={slug} />
    case 'contact':
      return <Contact service={slug} />
    case 'about':
      return <About />
    case 'certificates':
      return (
        <>
          <div className="credentialIntro">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={paths.huawei} />
            </svg>
            <h3>Huawei Cloud Developer Group (HCDG) Organizer</h3>
          </div>
          <div className="collection three">
            {profile.certifications.map((c) => (
              <div className="tile cert" key={c}>
                <Award />
                {c}
              </div>
            ))}
          </div>
          <div className="links">
            <a
              className="pill"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              View CV <ArrowUpRight />
            </a>
          </div>
        </>
      )
    case 'skills':
      return (
        <>
          <div className="collection two skillGrid">
            {skillCategories.map((c, i) => {
              const Icon = skillIcons[i]
              return (
                <section className="tile" key={c.title}>
                  <h3>
                    <Icon />
                    {c.title}
                  </h3>
                  <Tags items={c.skills} />
                </section>
              )
            })}
          </div>
        </>
      )
    case 'experience':
      return (
        <>
          <div className="timeline">
            {experience.map((e) => (
              <section className="entry" key={e.role}>
                <small>{e.period}</small>
                <div>
                  <h3>{e.role}</h3>
                  <b>{e.company}</b>
                </div>
                <p>{e.description}</p>
              </section>
            ))}
          </div>
        </>
      )
    case 'services':
      return (
        <>
          <div className="collection three servicesGrid">
            {services.map((s, i) => {
              const Icon = serviceIcons[i]
              return (
                <div className="tile entry" key={s.title}>
                  <div className="serviceArt">
                    <LineArt variant={i} />
                    <Icon />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <Features items={s.features} />
                  <button
                    className="back textAction"
                    onClick={() => startConsultation(i)}
                  >
                    Get started <ArrowUpRight />
                  </button>
                </div>
              )
            })}
          </div>
          {selected !== null && (
            <div className="serviceBooking" ref={booking}>
              <Booking service={String(selected)} />
            </div>
          )}
        </>
      )
    case 'testimonials':
      return (
        <div className="collection two quotes">
          {testimonials.map((s) => (
            <figure className="tile" key={s.name}>
              <div className="rating" aria-label={s.rating + ' out of 5'}>
                {Array.from({ length: s.rating }, (_, i) => (
                  <Star fill="currentColor" key={i} />
                ))}
                <Quote />
              </div>
              <blockquote>“{s.content}”</blockquote>
              <figcaption>
                <span className="initials" aria-hidden="true">
                  {s.name
                    .split(' ')
                    .slice(1, 3)
                    .map((n) => n[0])
                    .join('')}
                </span>
                <div>
                  <b>{s.name}</b>
                  <span>{s.role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      )
    case 'blog':
      return article ? (
        <article className="detailPage">
          <a className="back" href="#blog">
            <ArrowLeft />
            All articles
          </a>
          <div className="split articleSplit">
            <div className="articleIntro">
              <small>{article.category}</small>
              <h3 className="headline">{article.title}</h3>
              <p>
                {article.date} · {article.readTime}
              </p>
              <div className="cover">
                <LineArt variant={articles.indexOf(article)} />
              </div>
            </div>
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </article>
      ) : (
        <div className="collection three">
          {articles.map((a, i) => (
            <a
              href={'#blog/' + a.slug}
              key={a.title}
              className="tile itemLink post"
            >
              <div className="cover">
                <LineArt variant={i} />
                <Sparkle fill="currentColor" />
              </div>
              <div className="itemCopy">
                <small>
                  {a.category} · {a.date} · {a.readTime}
                </small>
                <h3>{a.title}</h3>
                <p>{a.excerpt}</p>
                <span className="textAction">
                  Read article <ArrowUpRight />
                </span>
              </div>
            </a>
          ))}
        </div>
      )
  }
}
