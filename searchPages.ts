import { arabic, arabicPages, alternatives } from './arabicPages.ts'
import { articles } from './src/articles.ts'
import { profile, projects, services } from './src/portfolio.ts'
import { escape, sections, offers } from './searchContent.ts'

export const origin = 'https://www.3twan.com'
const cover = origin + '/mohamed-atwan.jpg'
const website = {
  '@type': 'WebSite',
  '@id': origin + '/#website',
  name: profile.name,
  url: origin + '/',
  inLanguage: ['en', 'ar'],
  alternateName: ['محمد عطوان', '3twan.com'],
}
const person = {
  '@type': 'Person',
  '@id': origin + '/#mohamed-atwan',
  name: profile.name,
  alternateName: ['محمد عطوان', 'MO7AMED3TWAN'],
  jobTitle: profile.title,
  url: origin + '/',
  image: origin + '/about.jpg',
  sameAs: [profile.linkedin, profile.github],
}
const identity = {
  ...person,
  description: profile.statement,
  email: profile.email,
  telephone: profile.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Cairo',
    addressCountry: 'EG',
  },
  worksFor: { '@type': 'Organization', name: 'Huawei Cloud' },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Kafr Elsheikh University',
  },
  knowsLanguage: ['Arabic', 'English'],
  knowsAbout: [
    'Cloud architecture',
    'Technical presales',
    'Generative AI',
    'Arabic natural language processing',
    'Speech recognition',
    'AI agents',
    'Retrieval-augmented generation',
    'Cloud cost estimation',
  ],
  hasCredential: profile.certifications.map((name) => ({
    '@type': 'EducationalOccupationalCredential',
    name,
  })),
}
export const schema = (data: object) =>
  '<script type="application/ld+json">' +
  JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll(
    '<',
    '\\u003c',
  ) +
  '</script>'
export const profilePage = schema({
  '@type': 'ProfilePage',
  '@id': origin + '/#profile',
  url: origin + '/',
  name: profile.name + ' | ' + profile.title,
  mainEntity: identity,
  isPartOf: website,
  primaryImageOfPage: { '@type': 'ImageObject', url: person.image },
  inLanguage: 'en',
  hasPart: projects.map((p) => ({
    '@type': 'TechArticle',
    headline: p.title,
    url: origin + '/projects/' + p.slug + '/',
  })),
})

const cases = [
  {
    slug: 'arabic-asr',
    service: 'arabic-speech',
    label: 'Arabic Speech Recognition',
    title: 'Egyptian Arabic Speech Recognition at MTC-AIC2',
    description:
      'Mohamed Atwan led a four-person team to fifth place out of 120 teams at MTC-AIC2, training DeepSpeech 2 on noisy Egyptian dialogue.',
    context: 'MTC-AIC2 · 5th place · 2024',
    question: 'How do you transcribe noisy dialogue from films and TV series?',
    problem:
      'Our dataset contained roughly 80 hours of speech from Egyptian films and TV series. Background noise complicated the task of matching each recording with its transcript.',
    approach:
      'I prepared about 50,000 samples, cleaned transcripts, reduced noise and extracted acoustic features.',
    method:
      'I trained a 26.6M-parameter DeepSpeech 2 model from scratch in TensorFlow and Keras using convolutional layers and GRUs.',
    action: 'Discuss Arabic transcription',
  },
  {
    slug: 'hadith-ai',
    service: 'ai-assistants',
    label: 'Arabic Hadith Assistant',
    title: 'Arabic Hadith Assistant with RAG',
    description:
      'Mohamed Atwan led a team of seven to build an Arabic Hadith Assistant with semantic search, source passages and Qwen2.5 fine-tuning experiments.',
    context: 'Graduation project · 2024–2025',
    question: 'How do you find a passage when you only remember its meaning?',
    problem:
      'A reader may know the subject of a hadith without knowing its exact wording. Our demo displayed source passages alongside the answers.',
    approach:
      'I prepared Arabic texts from Sahih al-Bukhari and Sahih Muslim and oversaw embedding fine-tuning. We used GATE-AraBERT, LangChain and ChromaDB for retrieval.',
    method:
      'I supervised LoRA and QLoRA experiments comparing Qwen2.5 0.5B and 1.5B. One supervised run in LLaMA-Factory used 24,160 examples. The project earned an Excellent grade.',
    action: 'Discuss a retrieval assistant',
  },
]
const style = `
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 86% 0%,#10393d,transparent 42%),#061219;color:#f2f7f5;font:clamp(16px,1.3vw,20px)/1.62 system-ui,sans-serif}
main{width:min(90%,1080px);margin:auto;padding:2rem 0 5rem}nav,.links{display:flex;flex-wrap:wrap;gap:1.3em;align-items:center}nav{justify-content:space-between;padding-bottom:1.5em;border-bottom:1px solid #264147}nav img{display:block;width:8em}
a{color:#8cebd9;text-decoration-thickness:1px;text-underline-offset:.25em}a:hover{color:#ffd39e}a:focus-visible{outline:3px solid #ffd39e;outline-offset:5px}
header{margin:clamp(3rem,7vw,6rem) 0 2.5rem}small{font-weight:700;color:#ffca91;letter-spacing:.08em;text-transform:uppercase}
h1,h2{letter-spacing:-.043em;line-height:1.1;margin:.38em 0}h1{font-size:clamp(2.4rem,6vw,5rem);max-width:20ch;text-wrap:balance}h2{font-size:clamp(1.45rem,2.4vw,2rem)}
p{color:#c0d3d4;max-width:68ch;margin:.7em 0}header p{font-size:1.13em;max-width:58ch}
.guide{max-width:76ch;margin-inline:auto}.guide h2{margin-top:1.55em}.guide p{line-height:1.8}
.guide .links{padding-top:1.5em;border-top:1px solid #26464c}
.reading{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,21rem),1fr));gap:1em}
.reading article{display:flex;flex-direction:column;align-items:flex-start;margin:0}
.reading h2 a{color:inherit;text-decoration:none}.reading h2 a:hover{color:#8cebd9}
.reading p{margin-bottom:1.5em}.reading .read{margin-top:auto}
article{border:1px solid #26464c;border-radius:1.4em;background:#0b2028b8;margin:1.2em 0;padding:clamp(1.2rem,4vw,2.4rem)}
.links{margin-top:1.5rem}.primary{color:#062d30;background:#89e5d6;padding:.72em 1.2em;border-radius:2em;text-decoration:none;font-weight:bold}.primary:hover{color:#062d30;background:#ffe0b7}

body{overflow-wrap:anywhere}
nav img{height:auto}
nav a, .links a,.read{display:inline-flex;align-items:center;min-height:44px}
nav a, .trail a, .bottom a{text-decoration:none}
nav a:hover, .trail a:hover, .bottom a:hover{text-decoration:underline}
nav .home{margin-right:auto}
nav{gap:1.4em;font-weight:650}
nav .talk:after,.primary:after,.read:after{content:"";display:inline-block;width:.46em;height:.46em;margin-left:.55em;border:solid currentColor;border-width:2px 2px 0 0;transform:rotate(45deg)}
nav .talk{border:1px solid #528d84;border-radius:2em;padding:0 1.15em}
.trail{display:flex;flex-wrap:wrap;list-style:none;gap:.6em;padding:0;font-size:.87em;align-items:center;margin:1.35rem 0;color:#bdd1d4}
.trail li+li:before{content:"/";color:#87aaa8;margin-right:.6em}
header{margin:3.25rem 0 2.5rem}
header small:before{content:'';display:inline-block;width:2.1rem;border-top:1px solid;vertical-align:middle;margin-right:.8rem}
h1,h2,h3{color:#f3f7f7}h3{line-height:1.22;letter-spacing:-.025em;margin:.45em 0;font-size:1.4em}
h1{max-width:23ch;font-size:clamp(2.25rem,5vw,4.4rem)}
main>section{margin-top:3em}
.reading{margin:1.5em 0;grid-template-columns:repeat(2,minmax(0,1fr))}
.reading article{padding:clamp(1.2rem,3vw,2rem)}
.portrait{display:grid;grid-template-columns: minmax(165px,28%) 1fr;gap:2.5rem;align-items:start}
.portrait img{width:100%;height:auto;border-radius:1.4em}
.job{padding:1.5em 0;border-bottom:1px solid #264147}
.job strong, .reading strong{color:#a1d9d5;font-weight:600}
blockquote{border-left:2px solid #57928b;padding-left:1em;margin:1em 0;color:#d5e3e4}
.tags{display:flex;flex-wrap:wrap;gap:.6em;padding:0;margin:0 0 1.4em;list-style:none}
.tags li{padding:.25em .7em;border-radius:1em;background:#11323a;font-size:.9em;color:#cbebe7}
.bottom{border-top:1px solid #264147;margin-top:3rem;padding-top:1.5rem}
.bottom a{min-height:40px}
.byline{display:flex;align-items:center;gap:.75rem;margin-top:1.35rem;font-weight:600}
.byline img{border-radius:50%;object-fit:cover}
@media(max-width:730px){
  .reading,.portrait{grid-template-columns:1fr}
  .portrait img{width:min(58%,240px)}
  .portrait{gap:1rem}
  nav,.links{column-gap:1em;row-gap:.45em}
  nav{padding-bottom:.95rem;font-size:.9em}
  nav .home img{width:7em}
  nav .talk{padding:0 .8em}
  header{margin:2rem 0 1.6rem}
  main{padding:1.15rem 0 3rem}
  .trail{font-size:.82em}
  h1{font-size:clamp(2rem,9vw,3.5rem)}
  .links a{max-width:100%}
  .links .primary{font-size:.95rem;text-align:center}
}
`
const labels: Record<string, string> = {
  projects: 'Projects',
  services: 'Services',
  blog: 'Blog',
}
function page(
  path: string,
  title: string,
  description: string,
  context: string,
  body: string,
  data: Record<string, unknown>,
) {
  const url = origin + path
  const counterpart = arabic.find((p) => p.english === path)
  const arLink = counterpart
    ? '<a href="/ar' + path + '" hreflang="ar">Read in Arabic</a>'
    : ''
  const heading =
    escape(title) + (title.includes(profile.name) ? '' : ' | ' + profile.name)
  const article = ['BlogPosting', 'TechArticle'].includes(String(data['@type']))
  const byline = article
    ? `<div class="byline"><img src="/about.jpg" width="44" height="44" alt=""><a rel="author" href="/">${escape(profile.name)}</a></div>`
    : ''
  const parent = path.split('/')[1]
  const trail = [
    { path: '/', title: 'Home' },
    ...(path.split('/').length > 3
      ? [{ path: '/' + parent + '/', title: labels[parent] }]
      : []),
    { path, title },
  ]
  const trailHTML = trail
    .map((row, i) =>
      i === trail.length - 1
        ? `<li aria-current="page">${escape(row.title)}</li>`
        : `<li><a href="${row.path}">${row.title}</a></li>`,
    )
    .join('')
  const crumb = {
    '@type': 'BreadcrumbList',
    '@id': url + '#breadcrumbs',
    itemListElement: trail.map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: r.title,
      item: origin + r.path,
    })),
  }
  const entity = {
    '@id': url + '#main',
    url,
    name: title,
    description,
    ...(data['@type'] === 'Service' ? {} : { inLanguage: 'en' }),
    ...data,
  }
  const structured = schema({
    '@graph': [
      website,
      crumb,
      ...(article || data['@type'] === 'Service'
        ? [
            {
              '@type': 'WebPage',
              '@id': url,
              url,
              name: title,
              inLanguage: 'en',
              description,
              breadcrumb: { '@id': crumb['@id'] },
              isPartOf: website,
              mainEntity: { '@id': entity['@id'] },
            },
            { ...entity, image: cover, mainEntityOfPage: { '@id': url } },
          ]
        : [
            {
              ...entity,
              breadcrumb: { '@id': crumb['@id'] },
              isPartOf: website,
            },
          ]),
    ],
  })
  return {
    path,
    title,
    description,
    html: `<!doctype html><html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${heading}</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${url}"><link rel="icon" href="/3TWAN-Mark.svg">
${alternatives(origin, path)}
<meta name="author" content="Mohamed Atwan"><meta name="robots" content="index, follow, max-image-preview:large"><meta name="theme-color" content="#061219">
<meta property="og:site_name" content="Mohamed Atwan"><meta property="og:title" content="${heading}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}"><meta property="og:type" content="${article ? 'article' : 'website'}"><meta property="og:image" content="${cover}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Mohamed Atwan, AI &amp; Cloud Solution Architect">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${heading}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${cover}"><meta name="twitter:image:alt" content="Mohamed Atwan, AI &amp; Cloud Solution Architect">
${structured}<style>${style}</style><noscript><style>a[href^="/#"]{display:none!important}</style></noscript></head>
<body><main><nav aria-label="Portfolio"><a class="home" href="/" aria-label="Mohamed Atwan home"><img alt="Atwan" width="394" height="96" src="/3TWAN-Night.svg"></a><a href="${path === '/contact/' ? '/#contact' : '/contact/'}" class="talk">${path === '/contact/' ? 'Open contact form' : 'Contact Mohamed'}</a></nav>
<ol class="trail" aria-label="Breadcrumbs">${trailHTML}</ol>
<header><small>${escape(context)}</small>${arLink ? ' &nbsp; ' + arLink : ''}<h1>${escape(title)}</h1><p>${escape(description)}</p>${byline}</header>
${body}<div class="bottom links">${[
      ['/', 'Portfolio'],
      ['/about/', 'About Mohamed'],
      ['/ar/', 'Arabic profile'],
      ['/experience/', 'Experience'],
      ['/projects/', 'Projects'],
      ['/services/', 'Services'],
      ['/blog/', 'Blog'],
      ['/contact/', 'Contact'],
    ]
      .filter(([href]) => href !== path)
      .map(([href, label]) => `<a href="${href}">${label}</a>`)
      .join('')}</div></main></body></html>`,
  }
}

function related(service: string, except = '') {
  return articles
    .filter((a) => a.service === service && a.slug !== except)
    .map((a) => `<p><a href="/blog/${a.slug}/">${escape(a.title)}</a></p>`)
    .join('')
}
const serviceItems = services.map((s) => {
  const project = cases.find((c) => c.service === s.id)
  const proof = project
    ? '<a href="/projects/' + project.slug + '/">' + project.label + '</a>'
    : '<a href="/experience/#evaluations">Huawei Cloud experience</a>'
  const examples: Record<string, string> = {
    'arabic-speech':
      'I led a team of four to fifth place out of 120 teams at MTC-AIC2. We trained on noisy dialogue from Egyptian films and television.',
    'ai-assistants':
      'For my graduation project, I led a seven-person team building a Hadith assistant that showed the passages behind each answer.',
    'cloud-ai':
      'At Huawei Cloud, I tested MaaS against the Anthropic API inside a customer’s AI agent. The month-long proof of concept processed about 450 million tokens and helped secure a contract.',
  }
  const example = examples[s.id]
  return `<article id="${s.id}"><h2><a href="/services/${s.id}/">${escape(s.title)}</a></h2><p>${escape(s.description)}</p><p>${escape(example)}</p><div class="links"><a class="primary" href="/#services/${s.id}">Discuss this service</a><a href="/services/${s.id}/">How I approach it</a>${proof}</div>${related(s.id)}</article>`
})
const blogUrl = origin + '/blog/'
export const pages = [
  ...arabicPages(origin, identity, website, schema),
  ...sections.map((s) =>
    page('/' + s.path + '/', s.title, s.description, s.context, s.body, {
      '@type':
        s.path === 'about'
          ? 'AboutPage'
          : s.path === 'contact'
            ? 'ContactPage'
            : s.path === 'projects'
              ? 'CollectionPage'
              : 'WebPage',
      about: s.path === 'about' ? identity : person,
      ...(s.path === 'projects'
        ? {
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: projects.map((p, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: p.title,
                url: origin + '/projects/' + p.slug + '/',
              })),
            },
          }
        : {}),
    }),
  ),
  ...offers.map((o) =>
    page(
      '/services/' + o.id + '/',
      o.title,
      o.description,
      'Mohamed Atwan · Services',
      `<div class="links"><a class="primary" href="/#services/${o.id}">Discuss this service</a><a href="${o.path}">${o.link}</a></div>
    <section><h2>${escape(o.question)}</h2><p>${escape(o.trial)}</p><p>${escape(o.check)}</p></section>
    <article><small>Relevant work</small><h2>${escape(o.proof)}</h2><p>${escape(o.result)}</p><a href="${o.path}">${o.link}</a></article>
    <section><h2>What to share first</h2><p>${escape(o.prompt)}</p><div class="links"><a href="/#services/${o.id}">Open the enquiry form</a><a href="/contact/">Contact options</a></div></section>
    <section><h2>Further reading</h2>${related(o.id)}</section>`,
      {
        '@type': 'Service',
        serviceType: o.title,
        provider: person,
        availableChannel: {
          '@type': 'ServiceChannel',
          serviceUrl: origin + '/#services/' + o.id,
        },
      },
    ),
  ),

  page(
    '/blog/',
    'AI engineering field notes',
    'Practical guides by Mohamed Atwan on Arabic speech recognition, retrieval, AI agents and deploying language models in the cloud.',
    'Mohamed Atwan · Blog',
    '<div class="reading">' +
      articles
        .map(
          (a) =>
            `<article><small>${escape(a.category)} · ${a.readTime}</small><h2><a href="/blog/${a.slug}/">${escape(a.title)}</a></h2><p>${escape(a.excerpt)}</p><a class="read" href="/blog/${a.slug}/" aria-label="Read ${escape(a.title)}">Read article</a></article>`,
        )
        .join('') +
      '</div><div class="links"><a href="/services/">Explore AI services</a></div>',
    {
      '@type': 'Blog',
      author: person,
      inLanguage: 'en',
      blogPost: articles.map((a) => ({
        '@type': 'BlogPosting',
        headline: a.title,
        url: blogUrl + a.slug + '/',
      })),
    },
  ),
  ...articles.map((a) => {
    const project = cases.find((c) => c.service === a.service)
    const evidence = project
      ? `<a href="/projects/${project.slug}/">${escape(project.label)}</a>`
      : '<a href="/experience/#evaluations">Huawei Cloud experience</a>'
    const body = a.sections
      .map(
        ([title, first, second]) =>
          `<h2>${escape(title)}</h2><p>${escape(first)}</p><p>${escape(second)}</p>`,
      )
      .join('')
    return page(
      '/blog/' + a.slug + '/',
      a.title,
      a.excerpt,
      a.category + ' · ' + a.readTime,
      `<article class="guide">${body}<div class="links"><a class="primary" href="/#services/${a.service}">${escape(a.action)}</a>${evidence}</div><h2>Further reading</h2>${related(a.service, a.slug)}<p><a href="/services/${a.service}/">Explore the service</a></p></article>`,
      {
        '@type': 'BlogPosting',
        headline: a.title,
        author: person,
        inLanguage: 'en',
        articleSection: a.category,
        isPartOf: { '@type': 'Blog', url: blogUrl },
        articleBody: a.sections.flat().join('\n'),
      },
    )
  }),
  page(
    '/services/',
    'AI and cloud architecture services',
    'I’m Mohamed Atwan, an AI & Cloud Solution Architect in Cairo. I design cloud infrastructure, test AI services and build Arabic language and speech applications.',
    'Mohamed Atwan · AI & Cloud',
    serviceItems.join(''),
    {
      '@type': 'CollectionPage',
      author: person,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: services.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Service',
            name: s.title,
            description: s.description,
            provider: person,
            url: origin + '/services/' + s.id + '/',
          },
        })),
      },
    },
  ),
  ...cases.map((c) =>
    page(
      '/projects/' + c.slug + '/',
      c.title,
      c.description,
      c.context,
      `<article><h2>${c.question}</h2><p>${c.problem}</p><h2>What I built</h2><p>${c.approach}</p><p>${c.method}</p><div class="links"><a href="/#projects/${c.slug}">Explore the interactive project</a><a href="${projects.find((p) => p.slug === c.slug)!.github}">Project on GitHub</a></div>${related(c.service)}</article>
 <div class="links"><a class="primary" href="/#services/${c.service}">${c.action}</a><a href="/services/${c.service}/">Related service</a></div>`,
      {
        '@type': 'TechArticle',
        headline: c.title,
        author: person,
        inLanguage: 'en',
      },
    ),
  ),
]
