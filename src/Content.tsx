import { useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Star,
  AudioLines,
  BookOpen,
  Box,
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
function Contact({ service }: { service?: string }) {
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
        'Booking is unavailable in this preview. Please use email or WhatsApp above.',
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
    <div>
      <div className="links">
        <a href={'mailto:' + profile.email}>
          <Mail />
          {profile.email}
        </a>
        <a href={profile.whatsapp}>
          <MessageSquare />
          <bdi dir="ltr">{profile.phone}</bdi>
        </a>
        <a href={profile.github}>GitHub ↗</a>
        <a href={profile.linkedin}>LinkedIn ↗</a>
      </div>
      <h3>{'Book a consultation'}</h3>
      <p>{'Available for new projects and consulting opportunities.'}</p>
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
        <button className="pill" disabled={busy}>
          {'Request consultation'} <ArrowUpRight />
        </button>
        <span role="status">{status}</span>
      </form>
    </div>
  )
}
function Work({ slug }: { slug?: string }) {
  const p = projects.find((p) => p.slug === slug)
  if (!p) {
    const icons = [BookOpen, AudioLines, Box]
    return (
      <div className="works">
        {[1, 0, 2].map((n) => {
          const item = projects[n],
            Icon = icons[n]
          return (
            <a className="work" key={item.slug} href={'#projects/' + item.slug}>
              <span className="orb">
                {Array.from({ length: 14 }, (_, i) => (
                  <i
                    key={i}
                    style={{ transform: 'rotate(' + i * 13 + 'deg)' }}
                  />
                ))}
                <Icon />
              </span>
              <div>
                <h3>{item.title}</h3>
                <span>
                  {
                    [
                      'RAG · LangChain · Qdrant',
                      'Egyptian Arabic & MSA · 5th in MTC-AIC2',
                      'Demand forecasting · Top 8, Huawei Spark Infinity',
                    ][n]
                  }
                </span>
              </div>
              <ArrowUpRight />
            </a>
          )
        })}
      </div>
    )
  }
  return (
    <article>
      <a className="back" href="#projects">
        <ArrowLeft />
        {'All projects'}
      </a>
      <div className="feature">
        <img src={p.image} alt="" />
        <div>
          <small>{p.category}</small>
          <h3>{p.title}</h3>
        </div>
      </div>
      <p>{p.description}</p>
      <Tags items={p.technologies} />
      <ul className="features">
        {p.features.map((f) => (
          <li key={f}>
            <Check />
            {f}
          </li>
        ))}
      </ul>
      <div className="links">
        <a href={p.github} target="_blank" rel="noreferrer">
          {p.github === profile.github ? 'GitHub profile' : 'View code'}{' '}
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
  switch (section) {
    case 'assistant':
      return <Guide {...chat} />
    case 'projects':
      return <Work slug={slug} />
    case 'contact':
      return <Contact service={slug} />
    case 'about':
      return (
        <article>
          <div className="feature">
            <img src="/about.jpg" alt="Mohamed Atwan" />
            <div>
              <small>AI Engineer &amp; NLP Specialist</small>
              <h3>We Can Change The World Through Data</h3>
            </div>
          </div>
          <Tags items={profile.specialties} />
          <div className="stats">
            {profile.stats.map((s) => (
              <div key={s.label}>
                <strong>{s.value}</strong>
                {s.label}
              </div>
            ))}
          </div>
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Tags items={profile.achievements} />
          <div className="links">
            <a href="#projects">Explore my work ↗</a>
            <a href="#contact">Get in touch ↗</a>
          </div>
        </article>
      )
    case 'certificates':
      return (
        <>
          <p>Huawei Cloud Developer Group (HCDG) Organizer</p>
          {profile.certifications.map((c) => (
            <div key={c} className="entry cert">
              <Award />
              {c}
            </div>
          ))}
          <a
            className="pill"
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
          >
            View CV <ArrowUpRight />
          </a>
        </>
      )
    case 'skills':
      return (
        <>
          {skillCategories.map((c) => (
            <div key={c.title} className="entry">
              <h3>{c.title}</h3>
              <Tags items={c.skills} />
            </div>
          ))}
          <a className="pill" href="#experience">
            Experience <ArrowUpRight />
          </a>
        </>
      )
    case 'experience':
      return (
        <>
          {experience.map((e) => (
            <div key={e.role} className="entry">
              <small>{e.period}</small>
              <h3>{e.role}</h3>
              <b>{e.company}</b>
              <p>{e.description}</p>
            </div>
          ))}
          <a className="pill" href="#certificates">
            Huawei certifications <ArrowUpRight />
          </a>
        </>
      )
    case 'services':
      return (
        <>
          {services.map((s, i) => (
            <div className="entry" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <Tags items={s.features} />
              <a className="back" href={'#contact/' + i}>
                Get started <ArrowUpRight />
              </a>
            </div>
          ))}
        </>
      )
    case 'testimonials':
      return (
        <>
          {testimonials.map((s) => (
            <figure className="entry" key={s.name}>
              <div className="rating" aria-label={s.rating + ' out of 5'}>
                {Array.from({ length: s.rating }, (_, i) => (
                  <Star fill="currentColor" key={i} />
                ))}
              </div>
              <blockquote>“{s.content}”</blockquote>
              <figcaption>
                <b>{s.name}</b> · {s.role}
              </figcaption>
            </figure>
          ))}
        </>
      )
    case 'blog':
      return article ? (
        <article>
          <a className="back" href="#blog">
            <ArrowLeft /> {'All articles'}
          </a>
          <h3>{article.title}</h3>
          <small>
            {article.date} · {article.readTime}
          </small>
          <img className="blogCover" alt="" src={article.image} />
          <div dangerouslySetInnerHTML={{ __html: article.content }} />
        </article>
      ) : (
        <>
          {articles.map((a) => (
            <a href={'#blog/' + a.slug} key={a.title} className="entry post">
              <small>
                {a.category} · {a.date} · {a.readTime}
              </small>
              <h3>{a.title} ↗</h3>
              <p>{a.excerpt}</p>
            </a>
          ))}
        </>
      )
  }
}
