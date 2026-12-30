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
import Guide from './Guide'

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((a) => (
        <li key={a}>{a}</li>
      ))}
    </ul>
  )
}
function Contact({ service, ar }: { service?: string; ar: boolean }) {
  const [status, setStatus] = useState('')
  const [length, setLength] = useState(0)
  const busy = status === 'Sending…'
  const t = (en: string, arabic: string) => (ar ? arabic : en)
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget,
      data = new FormData(form)
    const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    if (!key) {
      setStatus(
        t(
          'Booking is unavailable in this preview. Please use email or WhatsApp above.',
          'الحجز غير متاح حاليًا. استخدم البريد أو واتساب.',
        ),
      )
      return
    }
    if (
      !String(data.get('name')).trim() ||
      String(data.get('message')).trim().length < 10
    ) {
      setStatus(
        t(
          'Enter your name and at least 10 characters of project details.',
          'اكتب اسمك و١٠ أحرف على الأقل عن المشروع.',
        ),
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
      setStatus(
        t(
          'Request sent. I’ll follow up by email.',
          'تم إرسال طلبك. هرد عليك بالإيميل.',
        ),
      )
    } catch {
      setStatus(
        t(
          'Could not send. Please retry or email me directly.',
          'تعذّر الإرسال، جرّب مرة تانية أو ابعت إيميل.',
        ),
      )
    }
  }
  return (
    <div dir={ar ? 'rtl' : 'ltr'}>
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
      <h3>{t('Book a consultation', 'احجز استشارة')}</h3>
      <p>
        {t(
          'Available for new projects and consulting opportunities.',
          'متاح للمشاريع الجديدة والاستشارات.',
        )}
      </p>
      <form onSubmit={send} className="consult">
        <label>
          {t('Your name', 'الاسم')}
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          {t('Email address', 'البريد الإلكتروني')}
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          {t('Project type', 'نوع المشروع')}
          <select
            name="project_type"
            required
            defaultValue={services[Number(service)]?.title || ''}
          >
            <option value="">{t('Select a service', 'اختار الخدمة')}</option>
            {services.map((s) => (
              <option key={s.title}>{s.title}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
        <label>
          {t('Preferred date (optional)', 'الموعد المفضل (اختياري)')}
          <input name="preferred_date" type="date" />
        </label>
        <label className="wide">
          {t('Project details', 'تفاصيل المشروع')} · {length}/500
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
          {t('Request consultation', 'اطلب استشارة')} <ArrowUpRight />
        </button>
        <span role="status">{status}</span>
      </form>
    </div>
  )
}
function Work({ slug, ar }: { slug?: string; ar: boolean }) {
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
        {ar ? 'كل المشاريع' : 'All projects'}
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
  ar,
}: {
  section: string
  slug?: string
  ar: boolean
}) {
  const article = articles.find((a) => a.slug === slug)
  switch (section) {
    case 'assistant':
      return <Guide ar={ar} />
    case 'projects':
      return <Work slug={slug} ar={ar} />
    case 'contact':
      return <Contact service={slug} ar={ar} />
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
            <ArrowLeft /> {ar ? 'كل المقالات' : 'All articles'}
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
