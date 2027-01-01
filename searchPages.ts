import { articles } from './src/articles.ts'
import { services } from './src/portfolio.ts'

export const origin = 'https://www.3twan.com'
const person = {
  '@type': 'Person',
  '@id': origin + '/#mohamed-atwan',
  name: 'Mohamed Atwan',
  jobTitle: 'AI & Cloud Solution Architect',
  url: origin + '/',
}
const escape = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('"', '&quot;')
export const schema = (data: object) =>
  '<script type="application/ld+json">' +
  JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll(
    '<',
    '\\u003c',
  ) +
  '</script>'
export const profilePage = schema({
  '@type': 'ProfilePage',
  url: origin + '/',
  name: 'Mohamed Atwan | AI & Cloud Solution Architect',
  mainEntity: { '@id': person['@id'] },
})
const cases = [
  {
    slug: 'arabic-asr',
    service: 'arabic-speech',
    label: 'Arabic Speech Recognition',
    title: 'Arabic Speech Recognition for Noisy Audio',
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
`
function page(
  path: string,
  title: string,
  description: string,
  context: string,
  body: string,
  data: Record<string, unknown>,
) {
  const url = origin + path
  const heading = escape(title) + ' | Mohamed Atwan'
  return {
    path,
    html: `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${heading}</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${url}"><link rel="icon" href="/3TWAN-Mark.svg">
<meta property="og:title" content="${heading}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}"><meta property="og:type" content="${data['@type'] === 'BlogPosting' ? 'article' : 'website'}"><meta property="og:image" content="${origin}/aurora.webp"><meta name="twitter:card" content="summary_large_image">
${schema({ url, name: title, description, ...data })}<style>${style}</style></head>
<body><main><nav><a href="/" aria-label="Mohamed Atwan home"><img alt="Atwan" src="/3TWAN-Night.svg"></a><a href="/#contact">Contact Mohamed</a></nav>
<header><small>${escape(context)}</small><h1>${escape(title)}</h1><p>${escape(description)}</p></header>
${body}<div class="links"><a href="/">Mohamed Atwan’s portfolio</a><a href="/#about">About Mohamed</a>${path === '/blog/' ? '' : '<a href="/blog/">All articles</a>'}</div></main></body></html>`,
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
    : '<a href="/#experience">Huawei Cloud experience</a>'
  const examples: Record<string, string> = {
    'arabic-speech':
      'I led a team of four to fifth place out of 120 teams at MTC-AIC2. We trained on noisy dialogue from Egyptian films and television.',
    'ai-assistants':
      'For my graduation project, I led a seven-person team building a Hadith assistant that showed the passages behind each answer.',
    'cloud-ai':
      'At Huawei Cloud, I tested MaaS against the Anthropic API inside a customer’s AI agent. The month-long proof of concept processed about 450 million tokens and helped secure a contract.',
  }
  const example = examples[s.id]
  return `<article id="${s.id}"><h2>${escape(s.title)}</h2><p>${escape(s.description)}</p><p>${escape(example)}</p><div class="links"><a class="primary" href="/#services/${s.id}">Discuss this service</a>${proof}</div>${related(s.id)}</article>`
})
const blogUrl = origin + '/blog/'
export const pages = [
  page(
    '/blog/',
    'AI engineering field notes',
    'Practical guides by Mohamed Atwan on Arabic speech recognition, retrieval, AI agents and deploying language models in the cloud.',
    'Mohamed Atwan · Blog',
    '<div class="reading">' +
      articles
        .map(
          (a) =>
            `<article><small>${escape(a.category)} · ${a.readTime}</small><h2><a href="/blog/${a.slug}/">${escape(a.title)}</a></h2><p>${escape(a.excerpt)}</p><a class="read" href="/blog/${a.slug}/" aria-label="Read ${escape(a.title)}">Read article →</a></article>`,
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
      : '<a href="/#experience">Huawei Cloud experience</a>'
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
      'By Mohamed Atwan · ' + a.category + ' · ' + a.readTime,
      `<article class="guide">${body}<div class="links"><a class="primary" href="/#services/${a.service}">${escape(a.action)}</a>${evidence}</div><h2>Further reading</h2>${related(a.service, a.slug)}<p><a href="/services/#${a.service}">Explore the service</a></p></article>`,
      {
        '@type': 'BlogPosting',
        headline: a.title,
        author: person,
        inLanguage: 'en',
        articleSection: a.category,
        mainEntityOfPage: blogUrl + a.slug + '/',
        isPartOf: { '@type': 'Blog', url: blogUrl },
        articleBody: a.sections.flat().join('\n'),
      },
    )
  }),
  page(
    '/services/',
    'AI and cloud architecture services',
    'I’m Mohamed Atwan, an AI & Cloud Solution Architect in Cairo, Egypt. I design cloud infrastructure, test AI services and build Arabic language and speech applications.',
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
            url: origin + '/services/#' + s.id,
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
      `<article><h2>${c.question}</h2><p>${c.problem}</p><h2>What I built</h2><p>${c.approach}</p><p>${c.method}</p><div class="links"><a href="/#projects/${c.slug}">Explore the interactive project</a></div>${related(c.service)}</article>
 <div class="links"><a class="primary" href="/#services/${c.service}">${c.action}</a><a href="/services/">All services</a></div>`,
      {
        '@type': 'TechArticle',
        headline: c.title,
        author: person,
        inLanguage: 'en',
      },
    ),
  ),
]
