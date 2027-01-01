export { profile } from './profile.js'
export const experience = [
  {
    role: 'Presales Cloud and AI Solution Architect',
    company: 'Huawei Cloud · Egypt Team',
    period: 'Oct 2026 – Present',
    description:
      'As the team’s AI specialist, I advise enterprise and public-sector customers, define performance targets and oversee deployment. I design web and AI infrastructure, size compute and memory, and prepare HLDs, LLDs, BOQs and responses to RFPs and RFIs.',
  },
  {
    role: 'Presales Cloud Solution Architect Assistant',
    company: 'Huawei Cloud · Regional Team',
    period: 'May 2026 – Oct 2026',
    description:
      'I worked with local architects on banking and telecom accounts in Ethiopia, Morocco and Tunisia, reviewing application requirements and advising customers on cloud services and AI APIs.',
  },
  {
    role: 'AI Engineer',
    company: 'Huawei Cloud · Overseas Ecosystem Team',
    period: 'Oct 2025 – May 2026',
    description:
      'I built Python and LangChain agents, automated internal work with Dify and n8n and coached colleagues. I also supported a mobile money project in Ethiopia that used Huawei-hosted DeepSeek and Qwen for voice and text transactions.',
  },
]
export const evaluations = [
  {
    title: 'AI services',
    result: '≈450 million tokens',
    detail:
      'Over a month, I compared Huawei Cloud MaaS with the Anthropic API inside a customer’s existing AI agent. The trial helped secure a contract.',
  },
  {
    title: 'Web infrastructure',
    result: 'One-week trial',
    detail:
      'I tested cloud servers, a managed relational database and a web application firewall. The customer chose Huawei Cloud over Azure and moved the website into production.',
  },
  {
    title: 'LLM hosting',
    result: 'Two-week validation',
    detail:
      'I validated the infrastructure for hosting large language models. The sales team won the deal against AWS.',
  },
  {
    title: 'Cost analysis',
    result: '30–40% potential savings',
    detail:
      'I compared total cost of ownership across providers. Sizing and pricing reviews revealed these savings on selected workloads. I checked costs again after deployment.',
  },
]
export const otherWork = [
  {
    role: 'AI Instructor',
    company: 'Shabab Mobtakeron · Part-time',
    period: 'Oct 2024 – Apr 2025',
    description:
      'I delivered 600+ hours of HCIA-AI instruction to 500+ students in a program overseen by Egypt’s Ministry of Youth and Sports. I supervised 10 graduation projects, including work presented to the minister.',
  },
  {
    role: 'Founder',
    company: 'Huawei Cloud Developer Group',
    period: 'Dec 2024 – May 2026',
    description:
      'I led 10+ organizers and grew the local community to over 1,000 members through campus outreach and cloud workshops.',
  },
  {
    role: 'Beta Ambassador',
    company: 'Microsoft Learn Student Ambassadors',
    period: 'Sep 2024 – Oct 2025',
    description:
      'I reached over 1,000 students through sessions on AI, data science and cloud computing.',
  },
  {
    role: 'Business Intelligence Development',
    company: 'Information Technology Institute (ITI)',
    period: 'Jul 2024 – Sep 2024',
    description: 'Training in SQL, Power BI and Tableau.',
  },
  {
    role: 'Data Engineering',
    company: 'Digital Egypt Pioneers Initiative (DEPI)',
    period: 'Jul 2024 – Oct 2024',
    description: 'Training in Python, SQL and data warehousing.',
  },
  {
    role: 'Developer workshops',
    company: 'Huawei Cloud · Overseas Ecosystem Team',
    period: 'Oct 2025 – May 2026',
    description:
      'I delivered about 20 AI workshops for hundreds of developers and students and helped organize technical events at Creativa Giza and Ain Shams University.',
  },
]

export const services = [
  {
    id: 'ai-assistants',
    title: 'AI assistants & RAG',
    description:
      'Help people find answers in your documents. I build assistants that retrieve relevant passages and use them to explain the answer.',
    prompt: 'Who will use the assistant, and which documents should it search?',
  },
  {
    id: 'arabic-speech',
    title: 'Arabic speech recognition',
    description:
      'Turn noisy Arabic recordings into text. I prepare audio, normalize transcripts and train speech recognition models.',
    prompt:
      'What kind of recordings do you have? Mention the dialect and background noise.',
  },
  {
    id: 'cloud-ai',
    title: 'Cloud AI architecture',
    description:
      'Test a cloud design before deployment. I size infrastructure for AI and web workloads, compare costs and validate performance in a proof of concept.',
    prompt:
      'What workload are you planning, and what should the proof of concept demonstrate?',
  },
]

export const projects = [
  {
    slug: 'hadith-ai',
    period: 'Sep 2024 – Jun 2025',
    title: 'Arabic Hadith Assistant',
    summary:
      'An Arabic question-answering assistant that shows source passages from Sahih al-Bukhari and Sahih Muslim.',
    description:
      'I led a team of seven and prepared the Arabic texts. We compared Qwen2.5 0.5B and 1.5B using LoRA and QLoRA. Our graduation project earned an Excellent grade.',
    technologies: [
      'LangChain',
      'ChromaDB',
      'GATE-AraBERT',
      'Qwen2.5',
      'LoRA',
      'QLoRA',
      'LLaMA-Factory',
    ],
    features: [
      'One supervised training run used 24,160 examples in LLaMA-Factory.',
      'I oversaw embedding fine-tuning for Arabic semantic search and supervised model fine-tuning experiments. Our RAG demo displayed sources alongside answers.',
    ],
    github:
      'https://github.com/MO7AMED3TWAN/Protofolio/tree/main/Graduation%20Project%20',
  },
  {
    slug: 'arabic-asr',
    period: 'May 2024 – Sep 2024',
    title: 'Arabic Speech Recognition',
    summary:
      'A speech recognition model trained from scratch on noisy dialogue from Egyptian films and TV series.',
    description:
      'I led a four-person team to fifth place out of 120 teams at MTC-AIC2. I prepared roughly 80 hours of speech across about 50,000 samples and trained a 26.6M-parameter DeepSpeech 2 model.',
    technologies: [
      'DeepSpeech 2',
      'TensorFlow',
      'Keras',
      'Convolutional layers',
      'GRUs',
    ],
    features: [
      'I cleaned transcripts, reduced noise and extracted acoustic features.',
      '5th out of 120 teams at MTC-AIC2 in 2024.',
    ],
    github: 'https://github.com/MO7AMED3TWAN/MTC-AIC2',
  },
]

// Excerpts from the supplied LinkedIn screenshots. Keep the original spelling.
export const testimonials = [
  {
    name: 'Hossam Allam Allam',
    role: 'Mentor · Integrated Training Academy',
    date: 'Jun 11, 2025',
    content:
      'Mohamed combines deep technical expertise with an engaging teaching style that empowers learners of all levels.',
    photo: '/people/hossam.png',
    handle: 'hossam-allam-allam-a17ba7204',
  },
  {
    name: 'Mohamed Gomaa',
    role: 'Director of Technology & AI at Sila Vision',
    date: 'Oct 23, 2024',
    content:
      'Mohamed consistently displayed a deep understanding of data engineering concepts and applied his knowledge with creativity and precision. He communicated complex ideas clearly and supported his team with patience and enthusiasm.',
    photo: '/people/mohamed.png',
    handle: 'devgomaa',
  },
  {
    name: 'Samar Elbedwehy',
    role: 'Assistant Professor at Damietta University',
    date: 'Oct 16, 2024',
    content:
      'Mohamed Atwan consistently demonstrated deep technical knowledge, creativity in problem-solving, and an ability to work independently on complex tasks.',
    photo: '/people/samar.png',
    handle: 'samar-elbedwehy-6a8299128',
  },
  {
    name: 'Ahmed Hisham',
    role: 'Engineering Manager at TJM Labs',
    date: 'Sep 28, 2024',
    content:
      'His ability to analyze complex data, derive meaningful insights, and present his findings clearly was commendable. The results he achieved were a testament to his hard work and determination.',
    photo: '/people/ahmed.png',
    handle: 'ahmed-hisham-maghrabi',
  },
]
