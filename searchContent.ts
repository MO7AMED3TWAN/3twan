import {
  experience,
  evaluations,
  otherWork,
  profile,
  projects,
  services,
  testimonials,
} from './src/portfolio.ts'
import { skillGroups } from './src/skillsData.ts'

export const escape = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('"', '&quot;')
const cv = `<a class="primary" href="${profile.resume}">View CV (PDF)</a>`
const credentials = profile.certifications
  .map((c) => `<li>${escape(c)}</li>`)
  .join('')
const roles = (jobs: typeof experience) =>
  jobs
    .map(
      (j) =>
        `<section class="job"><small>${escape(j.period)}</small><h3>${escape(j.role)}</h3><strong>${escape(j.company)}</strong><p>${escape(j.description)}</p></section>`,
    )
    .join('')
const projectLinks = projects
  .map(
    (p) =>
      `<article><small>${escape(p.period)}</small><h2><a href="/projects/${p.slug}/">${escape(p.title)}</a></h2><p>${escape(p.summary)}</p><p>${escape(p.description)}</p><a class="read" href="/projects/${p.slug}/">Read the case study</a></article>`,
  )
  .join('')
const skillLinks = [
  '/projects/hadith-ai/',
  '/projects/arabic-asr/',
  '/experience/',
  '/services/cloud-ai/',
  '/experience/',
  '/about/',
]

export const sections = [
  {
    path: 'about',
    title: 'About Mohamed Atwan',
    context: 'Cairo, Egypt · Open to relocation',
    description:
      'I’m an AI & Cloud Solution Architect at Huawei Cloud in Egypt. I work with engineering teams to test AI services and design the infrastructure that runs them.',
    body: `<div class="portrait"><img src="/about.jpg" width="800" height="899" alt="Mohamed Atwan"><section><h2>From building agents to evaluating cloud platforms</h2>${profile.bio.map((t) => '<p>' + escape(t) + '</p>').join('')}<p>${escape(profile.achievements[0])}</p><div class="links">${cv}<a href="/experience/">Work experience</a><a href="/contact/">Contact me</a></div></section></div>
    <article><h2>Certifications</h2><ul>${credentials}</ul><p>Languages · ${escape(profile.languages)}</p></article>
    <section><h2>My work in AI engineering</h2><p>At Huawei Cloud I built AI agents with Python and LangChain and automated recurring tasks with Dify and n8n. My Arabic NLP projects explore how to find a source passage by meaning and how to transcribe speech in noisy recordings.</p><div class="links"><a href="/blog/agentic-ai/">Choosing when to use an AI agent</a><a href="/projects/">Arabic NLP projects</a><a rel="me" href="${profile.github}">My work on GitHub</a><a rel="me" href="${profile.linkedin}">LinkedIn profile</a></div></section>
    <section><h2>Teaching and community</h2><p>${escape(otherWork[0].description)} ${escape(otherWork[1].description)}</p><div class="links"><a href="/testimonials/">Read LinkedIn recommendations</a><a href="/skills/">Explore my skills</a></div></section>`,
  },
  {
    path: 'experience',
    title: 'Cloud and AI experience at Huawei Cloud',
    context: 'Mohamed Atwan · Technical presales',
    description:
      'I advised more than 10 customers and three partners across four countries. My technical evaluations in Egypt helped win two deals and move a website into production.',
    body: `<section id="evaluations"><h2>What did the customer need to decide?</h2><div class="reading">${evaluations.map((e) => `<article><small>${escape(e.title)}</small><h3>${escape(e.result)}</h3><p>${escape(e.detail)}</p></article>`).join('')}</div>
    <div class="links"><a href="/services/cloud-ai/">Plan a cloud evaluation</a><a href="/blog/cloud-ai-proof-of-concept/">How to define a cloud proof of concept</a></div></section>
    <section><h2>My roles at Huawei Cloud</h2>${roles(experience)}<p>${escape(profile.achievements[1])}</p></section>
    <section><h2>Teaching, community and training</h2>${roles(otherWork)}</section><div class="links">${cv}<a href="/about/">Education and certifications</a></div>`,
  },
  {
    path: 'projects',
    title: 'Arabic NLP projects',
    context: 'Mohamed Atwan · Applied AI',
    description:
      'Two projects I led in Egyptian Arabic speech recognition and Arabic question answering. Explore the datasets, the models we trained and how we used retrieval.',
    body: `<div class="reading">${projectLinks}</div><div class="links"><a href="/experience/#evaluations">Customer evaluations at Huawei Cloud</a><a href="/skills/">Technical skills</a></div>`,
  },
  {
    path: 'skills',
    title: 'AI engineering and cloud skills',
    context: 'Mohamed Atwan · Tools and methods',
    description:
      'How I use Python, LangChain, TensorFlow and Huawei Cloud across AI agents, speech recognition, semantic search and cloud presales.',
    body: `<div class="reading">${skillGroups.map((g, i) => `<article><h2>${escape(g.title)}</h2><p>${escape(g.items[0][2])}</p><ul class="tags">${g.items.map(([title]) => `<li>${escape(title)}</li>`).join('')}</ul><a class="read" href="${skillLinks[i]}">Explore ${escape(g.title)} work</a></article>`).join('')}</div><div class="links"><a href="/#skills">Interactive skills map</a><a href="/about/">Certifications</a></div>`,
  },
  {
    path: 'testimonials',
    title: 'LinkedIn recommendations',
    context: 'Mohamed Atwan · Teaching and teamwork',
    description:
      'Excerpts from recommendations by mentors, instructors and engineering leaders who have worked with Mohamed Atwan.',
    body: `<div class="reading">${testimonials.map((t) => `<article><small>${t.date}</small><h2>${escape(t.name)}</h2><strong>${escape(t.role)}</strong><blockquote>${escape(t.content)}</blockquote><a class="read" href="https://www.linkedin.com/in/${t.handle}/">View ${escape(t.name)} on LinkedIn</a></article>`).join('')}</div><div class="links"><a href="${profile.linkedin}details/recommendations/">Full recommendations on LinkedIn</a></div>`,
  },
  {
    path: 'contact',
    title: 'Contact Mohamed Atwan',
    context: 'Cairo, Egypt · Arabic and English',
    description:
      'Get in touch about an AI and cloud architecture role, a document assistant, an Arabic speech project or a cloud proof of concept.',
    body: `<article><h2>Hiring or discussing a project?</h2><p>For roles, please include the team, location and scope. For a project, tell me who will use it and what you want to test. Leave out confidential documents and customer data.</p><div class="links"><a class="primary" href="/#contact">Open contact form</a><a href="mailto:${profile.email}">${profile.email}</a><a href="${profile.linkedin}">LinkedIn</a><a href="${profile.whatsapp}">WhatsApp</a></div></article><div class="links">${cv}<a href="/services/">Explore services</a></div>`,
  },
]

const briefs: Record<
  string,
  {
    title: string
    description: string
    question: string
    trial: string
    check: string
    proof: string
    result: string
    path: string
    link: string
  }
> = {
  'ai-assistants': {
    title: 'AI assistants for document search and RAG',
    description:
      'I build assistants that answer questions from company documents and show the passages behind each answer. I work with Arabic and English content.',
    question:
      'Can the team verify an answer without reading the whole document?',
    trial:
      'Start with a small set of approved files and real questions. For each question, mark the passage that should support the answer. Add a case where an older policy conflicts with the current one.',
    check:
      'Test retrieval and the written answer separately. If the right passage is missing, review document splitting, filters and search. If it is present, check how the model uses the text and whether it admits when evidence is missing.',
    proof: 'Arabic Hadith Assistant',
    result:
      'I led a team of seven. Our retrieval demo used GATE-AraBERT, LangChain and ChromaDB to display source passages alongside answers. We ran separate fine-tuning experiments with Qwen2.5.',
    path: '/projects/hadith-ai/',
    link: 'Read the Arabic retrieval case study',
  },
  'arabic-speech': {
    title: 'Arabic speech recognition for noisy audio',
    description:
      'I prepare audio, normalize transcripts and train speech recognition models for Arabic recordings, including Egyptian Arabic with background noise.',
    question: 'Which errors make a transcript unusable?',
    trial:
      'For a call center, a wrong account reference can matter more than a missed filler word. Start with consented, anonymized samples that reflect phone quality, speaker overlap and the dialects in use.',
    check:
      'Agree on spelling and number conventions before scoring. Compare clean and noisy clips separately, keep test speakers out of training and inspect errors on names and numbers alongside word error rate.',
    proof: 'Fifth place out of 120 teams at MTC-AIC2',
    result:
      'I led four people including myself and prepared about 80 hours of Egyptian film and TV dialogue. I trained a DeepSpeech 2 model from scratch in TensorFlow and Keras.',
    path: '/projects/arabic-asr/',
    link: 'Read the speech recognition case study',
  },
  'cloud-ai': {
    title: 'Cloud architecture and AI proofs of concept',
    description:
      'I help teams decide where to run AI models and web applications by testing performance, sizing cloud resources and comparing operating costs.',
    question: 'Should the team use a hosted model API or run its own model?',
    trial:
      'Start with the workload. For an AI agent, agree on the tasks it must complete, expected traffic, response time and cost per successful task. Use the same requests and acceptance criteria for each option.',
    check:
      'Measure output quality alongside latency and failure rate. For self-hosting, include idle capacity and operations. For an API, check token volume, retries and peaks in demand. Document the conditions under which the recommendation changes.',
    proof: 'A month-long AI service comparison',
    result:
      'At Huawei Cloud, I compared MaaS with the Anthropic API inside an existing customer agent. The evaluation processed roughly 450 million tokens and helped secure a contract.',
    path: '/experience/#evaluations',
    link: 'See all four cloud evaluations',
  },
}
export const offers = services.map((s) => ({ ...s, ...briefs[s.id] }))
