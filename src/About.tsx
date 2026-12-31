import { useRef, useState } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Plus,
  Sparkle,
} from 'lucide-react'
import { experience, profile } from './portfolio'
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
        <MapPin /> New Cairo, Egypt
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
            Applied AI <Sparkle fill="currentColor" /> Language &amp; speech
          </div>
          <h3>
            Mohamed <em>Atwan</em>
          </h3>
          <p className="profileRole">AI engineer specializing in Arabic NLP</p>
          <div className="currentJob">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={paths.huawei} />
            </svg>
            {experience[0].role} at Huawei Cloud
          </div>
          <p className="personalNote">
            I build Arabic speech recognition systems and chatbots that retrieve
            answers from source texts. For enterprise clients in Egypt, I design
            AI prototypes and the cloud infrastructure to run them.
          </p>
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
              {expanded ? 'Close story' : 'My story'}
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
          <section className="storyInside">
            <div>
              <h4>
                From language models to <em>cloud architecture</em>
              </h4>
              <p>
                For my graduation project, I led a team building a Hadith
                chatbot. We curated authenticated texts, fine-tuned Qwen 2.5 and
                paired it with semantic search so the chatbot could retrieve
                relevant passages and explain them.
              </p>
              <p>
                At Huawei Cloud, I started by fine-tuning language models and
                automating deployment. I then led proofs of concept for
                customers across North Africa. That experience now helps me
                connect what a customer needs with how a model will run in
                production.
              </p>
            </div>
            <aside>
              <h4>Background</h4>
              <dl>
                <dt>Education</dt>
                <dd>
                  BSc in Artificial Intelligence
                  <br />
                  Kafr Elsheikh University · 2021–2025
                </dd>
                <dt>Teaching</dt>
                <dd>
                  I taught AI and deep learning at Shabab Mobtakeron and
                  supervised graduation projects.
                </dd>
                <dt>Community</dt>
                <dd>
                  As a Huawei Cloud Developer Group organizer, I helped run
                  university workshops and hackathons.
                </dd>
              </dl>
            </aside>
          </section>
        </div>
      </div>
      <section className="recognition">
        <h4>Selected achievements</h4>
        <div className="results">
          <div>
            <strong>
              5th <em>place</em>
            </strong>
            <h5>MTC-AIC2 · Speech recognition</h5>
            <p>
              I led a team building speech recognition for formal Arabic and
              Egyptian dialects in noisy films and street recordings.
            </p>
          </div>
          <div>
            <strong>
              Top <em>8</em>
            </strong>
            <h5>Huawei Spark Infinity · North Africa</h5>
            <p>
              I led a team that developed an AI solution for supply chains in
              the 2024 competition.
            </p>
          </div>
          <div>
            <strong>
              <BadgeCheck aria-hidden="true" /> HCIP
            </strong>
            <h5>Huawei · AI &amp; cloud architecture</h5>
            <p>
              I earned HCIP-AI in October 2026 and HCIP-Cloud Service, Solutions
              Architect in December 2026.
            </p>
          </div>
        </div>
      </section>
      <section className="focusAreas">
        <h4>Areas of expertise</h4>
        <dl>
          <div>
            <dt>Speech processing</dt>
            <dd>
              Noise reduction, feature extraction and automatic transcription
            </dd>
          </div>
          <div>
            <dt>Language applications</dt>
            <dd>
              Model fine-tuning, retrieval-augmented generation and AI agents
            </dd>
          </div>
          <div>
            <dt>Cloud engineering</dt>
            <dd>
              Enterprise proofs of concept, infrastructure design and MLOps
            </dd>
          </div>
        </dl>
      </section>
    </article>
  )
}
