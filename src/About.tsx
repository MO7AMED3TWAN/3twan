import { useRef, useState } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Network,
  Plus,
  Sparkle,
  Trophy,
} from 'lucide-react'
import { profile } from './portfolio'
import { paths } from './marks'
import './About.css'

function Portrait() {
  return (
    <figure className="portraitOrbit">
      <div className="portraitArt">
        <div className="photoCircle">
          <img src="/about.jpg" alt={profile.name} width="800" height="899" />
        </div>
        <svg
          viewBox="0 0 500 430"
          className="photoLines"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="portraitTrail"
              x1="0%"
              y1="80%"
              x2="95%"
              y2="10%"
            >
              <stop stopColor="var(--accent)" />
              <stop offset=".45" stopColor="var(--goldLine)" />
              <stop offset="1" stopColor="var(--jade)" />
            </linearGradient>
          </defs>
          <g className="outerRing">
            <circle
              cx="250"
              cy="215"
              r="205"
              stroke="currentColor"
              strokeDasharray="1 9"
              opacity=".65"
            />
            <circle
              cx="250"
              cy="215"
              r="194"
              stroke="currentColor"
              strokeDasharray="215 90 300 130 170 320"
              opacity=".65"
            />
            <circle cx="56" cy="215" r="4" fill="currentColor" />
            <circle cx="444" cy="215" r="3" fill="var(--accent)" />
          </g>
          <path
            className="sweep"
            d="M66 261 C-99 436 511 253 487 119 Q483 100 398 105"
            stroke="url(#portraitTrail)"
            strokeWidth="1.7"
          />
          <path
            d="M62 275 C-53 411 513 265 479 131"
            stroke="url(#portraitTrail)"
            opacity=".55"
          />
          <circle cx="447" cy="190" r="5" fill="var(--jade)" />
          <circle cx="447" cy="190" r="10" stroke="var(--jade)" opacity=".55" />
          <path
            d="M100 48Q103 70 122 70Q102 72 100 94Q97 73 78 71Q97 69 100 48Z"
            fill="var(--accent)"
          />
          <path
            d="M422 304Q424 320 439 322Q424 323 422 340Q421 324 405 322Q421 320 422 304Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <figcaption>
        <MapPin /> Cairo, Egypt
      </figcaption>
    </figure>
  )
}

export default function About() {
  const [expanded, setExpanded] = useState(false)
  const read = useRef<HTMLButtonElement>(null)
  function toggleBio() {
    setExpanded(!expanded)
    if (!expanded)
      requestAnimationFrame(async () => {
        const story = document.getElementById('full-bio')
        if (!story) return
        await Promise.allSettled(
          story.getAnimations().map((animation) => animation.finished),
        )
        if (read.current?.getAttribute('aria-expanded') !== 'true') return
        read.current.scrollIntoView({
          block: 'start',
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth',
        })
      })
  }
  return (
    <article className="aboutPage">
      <div className="profileIntro">
        <Portrait />
        <div className="profileMain">
          <div className="profession">
            AI Engineer <Sparkle fill="currentColor" /> NLP Specialist
          </div>
          <h3>
            Mohamed <em>Atwan</em>
          </h3>
          <div className="currentJob">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={paths.huawei} />
            </svg>
            AI Solution Architect at Huawei Cloud
          </div>
          <p className="personalNote">
            I build AI agents and speech recognition systems for Arabic, from
            formal speech to everyday Egyptian conversations. At Huawei Cloud, I
            help teams take NLP and AI automation projects from proof of concept
            to deployment.
          </p>
          <dl className="profileStats">
            {profile.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>
                  {s.value.replace(/\+$/, '')}
                  {s.value.endsWith('+') && <span>+</span>}
                </dd>
              </div>
            ))}
          </dl>
          <div className="profileActions">
            <a
              className="pill"
              href={profile.resume}
              rel="noreferrer"
              target="_blank"
            >
              View CV <ArrowUpRight />
            </a>
            <button
              ref={read}
              type="button"
              className="readBio"
              onClick={toggleBio}
              aria-expanded={expanded}
              aria-controls="full-bio"
            >
              {expanded ? 'Close bio' : 'Full bio'}
              <Plus />
            </button>
            <div className="social">
              <a
                href={profile.linkedin}
                aria-label="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin />
              </a>
              <a
                href={profile.github}
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
              >
                <Github />
              </a>
              <a href={'mailto:' + profile.email} aria-label="Email Mohamed">
                <Mail />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="fullStory" id="full-bio" aria-hidden={!expanded}>
        <div>
          <div className="storyInside">
            <div className="storyTitle">
              <h4>
                We Can Change The World <em>Through Data</em>
              </h4>
              <ul className="tags">
                {profile.specialties.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <ul className="distinctions" aria-label="Recognition and community">
        {profile.achievements.map((a, i) => {
          const Icon = [Trophy, Trophy, BadgeCheck, Network][i] ?? BadgeCheck
          const first = a.match(/^Top \d+|^\S+/)?.[0] ?? a
          return (
            <li key={a}>
              <span>
                <Icon />
              </span>
              <div>
                <b>{first}</b> {a.slice(first.length + 1)}
              </div>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
