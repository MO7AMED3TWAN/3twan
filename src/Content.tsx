import { Services, Contact } from './Connect'
import { ArrowLeft, ArrowUpRight, Sparkle, Award } from 'lucide-react'
import { profile } from './portfolio'
import { articles } from './articles'
import { paths } from './marks'
import About from './About'
import Experience from './Experience'
import Skills from './Skills'
import Work from './Work'
import Testimonials from './Testimonials'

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
export default function Content({
  section,
  slug,
}: {
  section: string
  slug?: string
}) {
  const article = articles.find((a) => a.slug === slug)
  switch (section) {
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
            <h3>Huawei certifications and additional credentials</h3>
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
      return <Skills />
    case 'experience':
      return <Experience />
    case 'services':
      return <Services slug={slug} />
    case 'testimonials':
      return <Testimonials />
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
              <p>Mohamed Atwan · {article.readTime}</p>
              <div className="cover">
                <LineArt variant={articles.indexOf(article) % 3} />
              </div>
            </div>
            <div className="prose">
              <p>{article.excerpt}</p>
              {article.sections.map(([title, first, second]) => (
                <section key={title}>
                  <h3>{title}</h3>
                  <p>{first}</p>
                  <p>{second}</p>
                </section>
              ))}
              <div className="links">
                <a className="back" href={'#services/' + article.service}>
                  {article.action} <ArrowUpRight />
                </a>
                <a className="back" href={'/blog/' + article.slug + '/'}>
                  Article permalink <ArrowUpRight />
                </a>
                {article.slug === 'agentic-ai' && (
                  <a className="back" href="/ar/blog/agentic-ai/" hrefLang="ar">
                    Read in Arabic <ArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      ) : (
        <div className="collection three">
          {articles.map((a, i) => (
            <a
              href={'/blog/' + a.slug + '/'}
              onClick={(e) => {
                if (
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.altKey ||
                  e.button
                )
                  return
                e.preventDefault()
                location.hash = 'blog/' + a.slug
              }}
              key={a.title}
              className="tile itemLink post"
            >
              <div className="cover">
                <LineArt variant={i % 3} />
                <Sparkle fill="currentColor" />
              </div>
              <div className="itemCopy">
                <small>
                  {a.category} · {a.readTime}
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
