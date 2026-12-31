import { services } from './src/portfolio.ts'

export const origin = 'https://www.3twan.com'
const person = {
  '@type': 'Person',
  '@id': origin + '/#mohamed-atwan',
  name: 'Mohamed Atwan',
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
  name: 'Mohamed Atwan | AI Engineer specializing in NLP',
  mainEntity: { '@id': person['@id'] },
})
const cases = [
  {
    slug: 'arabic-asr',
    service: 'arabic-speech',
    label: 'Arabic Speech Recognition',
    title: 'Arabic Speech Recognition for Noisy Audio',
    description:
      'Mohamed Atwan led the team that placed fifth at MTC-AIC2 with a speech recognition system for Egyptian Arabic and Modern Standard Arabic.',
    context: 'MTC-AIC2 · 5th place · 2024',
    question:
      'How do you transcribe speech from films and street conversations?',
    problem:
      'A street recording carries background noise, pauses and changes in dialect. Our team worked with both Modern Standard Arabic and Egyptian Arabic, so the system had to handle more than clean, formal speech.',
    approach:
      'I built a preprocessing pipeline to reduce noise, remove silence and clean transcripts. I extracted acoustic features including MFCCs and spectrograms, and augmented the training data.',
    method:
      'I used a DeepSpeech 2 architecture with convolutional layers and recurrent GRU and LSTM layers. The goal was to turn a changing sequence of sound features into Arabic text.',
    action: 'Discuss Arabic transcription',
  },
  {
    slug: 'hadith-ai',
    service: 'ai-assistants',
    label: 'Hadith Retrieval Assistant',
    title: 'Hadith Retrieval Assistant with RAG',
    description:
      'Mohamed Atwan led the development of a chatbot that uses semantic search to find authenticated hadiths and explain them with a fine-tuned Qwen model.',
    context: 'Graduation project · 2024–2025',
    question: 'How do you find a passage when you only remember its meaning?',
    problem:
      'A reader may know the subject of a hadith without knowing its exact wording. Our assistant retrieves relevant hadiths from a curated collection and provides explanations and practical lessons.',
    approach:
      'I prepared a dataset of authenticated hadiths and optimized embeddings for semantic search. I built the retrieval pipeline with LangChain and Qdrant to supply relevant passages to the language model.',
    method:
      'For the generation step, I fine-tuned Qwen 2.5 1.5B with LoRA. This approach combines retrieval-augmented generation (RAG) with a model adapted to the task of explaining the retrieved material.',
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
article{border:1px solid #26464c;border-radius:1.4em;background:#0b2028b8;margin:1.2em 0;padding:clamp(1.2rem,4vw,2.4rem)}
.links{margin-top:1.5rem}.primary{color:#062d30;background:#89e5d6;padding:.72em 1.2em;border-radius:2em;text-decoration:none;font-weight:bold}.primary:hover{color:#062d30;background:#ffe0b7}
`
function page(
  path: string,
  title: string,
  description: string,
  context: string,
  body: string,
  data: object,
) {
  const url = origin + path
  const heading = escape(title) + ' | Mohamed Atwan'
  return {
    path,
    html: `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${heading}</title><meta name="description" content="${escape(description)}"><link rel="canonical" href="${url}"><link rel="icon" href="/3TWAN-Mark.svg">
<meta property="og:title" content="${heading}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><meta property="og:image" content="${origin}/aurora.webp"><meta name="twitter:card" content="summary_large_image">
${schema({ url, name: title, description, ...data })}<style>${style}</style></head>
<body><main><nav><a href="/" aria-label="Mohamed Atwan home"><img alt="Atwan" src="/3TWAN-Night.svg"></a><a href="/#contact">Contact Mohamed</a></nav>
<header><small>${escape(context)}</small><h1>${escape(title)}</h1><p>${escape(description)}</p></header>
${body}<div class="links"><a href="/">Mohamed Atwan’s portfolio</a><a href="/#about">About Mohamed</a></div></main></body></html>`,
  }
}
const serviceItems = services.map((s) => {
  const project = cases.find((c) => c.service === s.id)
  const proof = project
    ? '<a href="/projects/' + project.slug + '/">' + project.label + '</a>'
    : '<a href="/#experience">Huawei Cloud experience</a>'
  const examples: Record<string, string> = {
    'arabic-speech':
      'I led the team that placed fifth at MTC-AIC2. Our system processed speech from films and street conversations.',
    'ai-assistants':
      'For my graduation project, I led a team building a chatbot that finds authenticated hadiths by meaning and explains the passages it retrieves.',
    'cloud-ai':
      'At Huawei Cloud, I work with enterprise customers in Egypt to turn technical requirements into cloud designs for language models and machine learning.',
  }
  const example = examples[s.id]
  return `<article id="${s.id}"><h2>${escape(s.title)}</h2><p>${escape(s.description)}</p><p>${escape(example)}</p><div class="links"><a class="primary" href="/#services/${s.id}">Discuss this service</a>${proof}</div></article>`
})
export const pages = [
  page(
    '/services/',
    'AI engineering services',
    'I’m Mohamed Atwan, an AI engineer in New Cairo, Egypt. I build retrieval assistants, Arabic speech recognition systems and cloud AI proofs of concept.',
    'Mohamed Atwan · AI & NLP',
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
      `<article><h2>${c.question}</h2><p>${c.problem}</p><h2>What I built</h2><p>${c.approach}</p><p>${c.method}</p><div class="links"><a href="/#projects/${c.slug}">Explore the interactive project</a></div></article>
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
