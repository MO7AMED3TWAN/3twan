export { profile } from './profile.js'
export const experience = [
  {
    role: 'Presales Cloud and AI Solution Architect',
    company: 'Huawei Cloud · Egypt Team',
    period: 'Oct 2026 – Present',
    description:
      'I lead AI projects for enterprise clients in Egypt, from technical consultations to proofs of concept. I design cloud infrastructure for their language models and machine learning workloads.',
  },
  {
    role: 'Presales Cloud Solution Architect Assistant',
    company: 'Huawei Cloud · Regional Team',
    period: 'May 2026 – Oct 2026',
    description:
      'I led proofs of concept for customers and partners across North Africa, integrating LLMs into workflows with ModelArts and MaaS.',
  },
  {
    role: 'AI Engineer',
    company: 'Huawei Cloud · Overseas Team',
    period: 'Oct 2025 – May 2026',
    description:
      'I built NLP systems and chatbots, fine-tuned language models and automated deployment through MLOps pipelines.',
  },
]
export const otherWork = [
  {
    role: 'Freelance NLP Engineer',
    company: 'Upwork, Khamsat & LinkedIn',
    period: 'Ongoing',
  },
  {
    role: 'AI Instructor',
    company: 'Shabab Mobtakeron · Part-time',
    period: 'Oct 2024 – Apr 2025',
    description:
      'I taught AI and deep learning, tracked student progress and supervised graduation projects.',
  },
  {
    role: 'Business Intelligence Development Trainee',
    company: 'Information Technology Institute (ITI)',
    period: 'Jul 2024 – Sep 2024',
    description:
      'I worked on data warehouses, advanced SQL and interactive dashboards in Power BI and Tableau.',
  },
  {
    role: 'Data Engineering Trainee',
    company: 'Digital Egypt Pioneers Initiative (DEPI)',
    period: 'Jul 2024 – Oct 2024',
    description:
      'I used SQL and Python for data engineering and applied MLflow and Hugging Face in machine learning workflows.',
  },
  {
    role: 'Huawei Cloud Developer Group Organizer',
    company: 'HCDG · Volunteer',
    period: 'Dec 2024 – May 2026',
    description:
      'I promoted developer certifications and helped organize university workshops, hackathons and seminars.',
  },
  {
    role: 'Alpha and Beta Ambassador',
    company: 'Microsoft Learn Student Ambassadors · Volunteer',
    period: 'Sep 2024 – Oct 2025',
    description:
      'I shared data science, AI and cloud skills through workshops, events and collaborative projects.',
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
      'Turn Egyptian and Modern Standard Arabic recordings into text. I build speech pipelines that account for background noise and dialect differences.',
    prompt:
      'What kind of recordings do you have? Mention the dialect and background noise.',
  },
  {
    id: 'cloud-ai',
    title: 'Cloud AI architecture',
    description:
      'Test an AI use case before committing to a deployment. I design cloud infrastructure for language models and build proofs of concept.',
    prompt:
      'What workload are you planning, and what should the proof of concept demonstrate?',
  },
]

export const projects = [
  {
    slug: 'hadith-ai',
    summary: 'RAG · LangChain · Qdrant',
    title: 'Hadith Chatbot System',
    category: 'NLP & LLMs',
    description:
      'An advanced chatbot system that delivers authenticated hadiths, explanations, and actionable lessons. Built with RAG architecture using LangChain and Qdrant vector database.',
    image: '/project-1.jpg',
    technologies: [
      'Python',
      'LangChain',
      'Qdrant',
      'QWEN 2.5',
      'Hugging Face',
      'PEFT',
    ],
    features: [
      'Retrieval-Augmented Generation (RAG) for accurate responses',
      'Fine-tuned QWEN 2.5 1.5B model using LoRA',
      'Custom dataset of authenticated hadiths',
      'Semantic search with optimized embeddings',
    ],
    github: 'https://github.com/MO7AMED3TWAN',
    demo: '/',
  },
  {
    slug: 'arabic-asr',
    summary: 'Egyptian Arabic & MSA · 5th in MTC-AIC2',
    title: 'Arabic Speech Recognition',
    category: 'Deep Learning',
    description:
      'Deep Learning-based Speech-to-Text system for Modern Standard Arabic & Egyptian dialects in real-world noisy environments. Ranked 5th in MTC-AIC2 competition.',
    image: '/project-2.jpg',
    technologies: ['DeepSpeech 2', 'CNN', 'LSTM', 'GRU', 'MFCC'],
    features: [
      'DeepSpeech 2 architecture with CNNs & RNNs',
      'Noise reduction and signal processing',
      'Support for multiple Arabic dialects',
      'Training on augmented audio and spectrogram features',
    ],
    github: 'https://github.com/MO7AMED3TWAN/MTC-AIC2',
    demo: '/',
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
