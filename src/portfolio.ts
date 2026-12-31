// Profile, work history and skills follow MO7AMED3TWAN/MO7AMED3TWAN, Resume/My Resume.pdf
// Git blob 1656205239eb8ca7b79e38c28cb71c07395d9615. Freelance start date is unspecified.
export const profile = {
  name: 'Mohamed Atwan',
  email: 'Mo7amed3twan@gmail.com',
  phone: '+20 155 120 9560',
  whatsapp: 'https://wa.me/201551209560',
  github: 'https://github.com/MO7AMED3TWAN',
  linkedin: 'https://www.linkedin.com/in/mo7amed3twan/',
  resume:
    'https://github.com/MO7AMED3TWAN/MO7AMED3TWAN/blob/main/Resume/My%20Resume.pdf',
  certifications: [
    'HCIP-Cloud Service, Solutions Architect',
    'HCIA-Cloud Service',
    'HCIP-AI',
    'HCIA-AI',
    'HCCDP-AI',
    'HCCDA-AI',
  ],
  specialties: ['Agentic AI', 'LLMs', 'NLP', 'Deep Learning'],
  stats: [
    { value: '2', label: 'Years of experience' },
    { value: '6', label: 'Huawei certifications' },
    { value: '3', label: 'Roles at Huawei' },
  ],
  achievements: [
    '5th MTC-AIC2 · Arabic speech',
    'Top 8 Huawei Spark Infinity',
    'HCIP-AI Huawei certified',
    'HCDG Organizer · 2024–26',
  ],
  bio: [
    'I earned a BSc in Artificial Intelligence at Kafr Elsheikh University (2021–2025). For my graduation project, I led a team building a chatbot that retrieves authenticated hadiths and explains them. We fine-tuned Qwen 2.5 and used LangChain and Qdrant for retrieval.',
    'I led a team to fifth place at MTC-AIC2 with a speech recognition system for Modern Standard Arabic and Egyptian dialects. Another team I led reached the top eight at Huawei Spark Infinity North Africa 2024 with a supply chain solution.',
    'Alongside my work at Huawei Cloud, I take on freelance NLP projects through Upwork, Khamsat and LinkedIn. I’ve also taught AI and mentored students on their graduation projects. My goal is to become a technical team leader and help other engineers grow.',
  ],
}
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
    title: 'AI Strategy Consulting',
    description:
      'Comprehensive AI roadmap development for your business. From feasibility studies to implementation strategies, I help organizations leverage AI for competitive advantage.',
    features: [
      'AI Readiness Assessment',
      'ROI Analysis',
      'Technology Stack Recommendation',
      'Implementation Roadmap',
    ],
  },
  {
    title: 'NLP Solutions',
    description:
      'Custom Natural Language Processing solutions including chatbots, sentiment analysis, text classification, and document processing systems tailored to your needs.',
    features: [
      'Chatbot Development',
      'Sentiment Analysis',
      'Text Classification',
      'Named Entity Recognition',
    ],
  },
  {
    title: 'AI Automation',
    description:
      'End-to-end automation solutions using AI agents and LLMs. Streamline workflows, reduce manual tasks, and boost productivity with intelligent automation.',
    features: [
      'Workflow Automation',
      'AI Agents',
      'Process Optimization',
      'Intelligent Document Processing',
    ],
  },
]

export const projects = [
  {
    slug: 'hadith-ai',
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
    title: 'Arabic Speech Recognition',
    category: 'Deep Learning',
    description:
      'Deep Learning-based Speech-to-Text system for Modern Standard Arabic & Egyptian dialects in real-world noisy environments. Ranked 5th in MTC-AIC2 competition.',
    image: '/project-2.jpg',
    technologies: ['DeepSpeech 2', 'PyTorch', 'CNN', 'LSTM', 'GRU', 'MFCC'],
    features: [
      'DeepSpeech 2 architecture with CNNs & RNNs',
      'Noise reduction and signal processing',
      'Support for multiple Arabic dialects',
      'Real-time transcription capabilities',
    ],
    github: 'https://github.com/MO7AMED3TWAN/MTC-AIC2',
    demo: '/',
  },
  {
    slug: 'supply-chain',
    title: 'Supply Chain AI Solution',
    category: 'AI Automation',
    description:
      'AI-powered supply chain optimization solution that won Top 8 in Huawei Spark Infinity North Africa 2024. Features demand forecasting and inventory optimization.',
    image: '/project-3.jpg',
    technologies: [
      'Python',
      'TensorFlow',
      'Time Series',
      'Forecasting',
      'Optimization',
    ],
    features: [
      'Demand forecasting with ML models',
      'Inventory optimization algorithms',
      'Real-time analytics dashboard',
      'Automated reorder point calculation',
    ],
    github: 'https://github.com/MO7AMED3TWAN',
    demo: '/',
  },
]

export const testimonials = [
  {
    name: 'Dr. Samar Elbedwehy',
    role: 'Lecturer, Kafr Elsheikh Uni.',
    content:
      'I highly recommend Mohamed Atwan for any opportunity in NLP or Speech Recognition. As his supervisor, I was consistently impressed by his deep technical expertise, creativity, and ability to work independently on complex projects. He is highly proficient with modern tools like PyTorch and HuggingFace and combines strong analytical skills with a solid understanding of linguistics. Professional, reliable, and intellectually curious, Mohamed would be a valuable asset to any team.',
    rating: 5,
  },
  {
    name: 'Eng. Ahmed Hisham',
    role: 'Creator of Responify.com',
    content:
      'I had the pleasure of mentoring Mohammed Atwan in my Data Science course, and he stood out for his dedication and passion for learning. He consistently went above and beyond to master concepts and delivered an outstanding final project. Mohammed applied his skills with precision, analyzing complex data and presenting clear, meaningful insights. His hard work and determination were evident in the results he achieved. I highly recommend Mohammed to any team looking for a committed and skilled data scientist.',
    rating: 5,
  },
  {
    name: 'Eng. Mohamed Gomma',
    role: 'Co-founder & CEO of Daturial',
    content:
      'I had the pleasure of mentoring Mohamed Atwan in the Digital Egypt Pioneers Initiative, where he excelled as a Team Leader in a Data Engineering project. He demonstrated strong leadership and technical skills, guiding his team to success and applying data engineering concepts with creativity and precision. Mohamed’s ability to communicate clearly, support his teammates, and tackle challenges proactively was impressive. His dedication to learning and strong work ethic make him a valuable asset. I highly recommend him for any role requiring leadership and technical expertise.',
    rating: 5,
  },
  {
    name: 'Eng. Hossam Allam Allam',
    role: 'CEO of Integrated Training Academy (ITA)',
    content:
      "It’s a pleasure to recommend Mohamed, a highly skilled Data Scientist and AI Instructor. I’ve seen how he makes complex topics like machine learning and deep learning accessible and inspiring. He combines deep technical expertise with an engaging teaching style, using tools like Python, Power BI, and TensorFlow to bridge theory and practice. Beyond his technical skills, Mohamed truly cares about his students' growth—explaining concepts clearly and encouraging critical thinking. I highly recommend him for any opportunity in Data Science and Artificial Intelligence.",
    rating: 5,
  },
]

export const articles = [
  {
    slug: 'agentic-ai',
    title: 'The Future of Agentic AI in 2025',
    category: 'Agentic AI',
    excerpt:
      'Explore how autonomous AI agents are revolutionizing industries and what it means for businesses adopting this cutting-edge technology.',
    content: `
        <p>Agentic AI represents a paradigm shift in artificial intelligence, moving from passive tools to autonomous agents capable of making decisions and taking actions independently.</p>
        
        <h3>What is Agentic AI?</h3>
        <p>Agentic AI refers to AI systems that can operate autonomously, set goals, make decisions, and execute tasks without constant human oversight. Unlike traditional AI models that respond to specific prompts, agentic AI can:</p>
        <ul>
          <li>Break down complex goals into actionable steps</li>
          <li>Use tools and APIs to accomplish tasks</li>
          <li>Learn from feedback and adapt strategies</li>
          <li>Collaborate with other AI agents</li>
        </ul>

        <h3>Key Applications in 2025</h3>
        <p>We're seeing agentic AI transform several industries:</p>
        <ul>
          <li><strong>Customer Service:</strong> AI agents that can handle entire support workflows</li>
          <li><strong>Software Development:</strong> Autonomous coding assistants that can build features end-to-end</li>
          <li><strong>Research:</strong> AI systems that can conduct literature reviews and synthesize findings</li>
          <li><strong>Business Operations:</strong> Automated workflow optimization and decision-making</li>
        </ul>

        <h3>Getting Started</h3>
        <p>For businesses looking to adopt agentic AI, start with:</p>
        <ul>
          <li>Identifying repetitive decision-making processes</li>
          <li>Building robust feedback loops</li>
          <li>Implementing proper guardrails and oversight</li>
          <li>Starting with narrow, well-defined tasks</li>
        </ul>
      `,
    image: '/blog-1.svg',
    date: 'Jan 15, 2025',
    readTime: '8 min read',
  },
  {
    slug: 'nlp-pipelines',
    title: 'Building Production-Ready NLP Pipelines',
    category: 'NLP',
    excerpt:
      'A comprehensive guide to designing, building, and deploying scalable NLP systems that handle real-world complexity.',
    content: `
        <p>Building NLP pipelines that work in production requires careful consideration of data quality, model selection, and system architecture.</p>
        
        <h3>Pipeline Architecture</h3>
        <p>A production NLP pipeline typically consists of:</p>
        <ul>
          <li><strong>Data Ingestion:</strong> Handling various input formats and sources</li>
          <li><strong>Preprocessing:</strong> Text cleaning, normalization, and tokenization</li>
          <li><strong>Feature Extraction:</strong> Converting text to model-ready formats</li>
          <li><strong>Inference:</strong> Model prediction with batching and optimization</li>
          <li><strong>Post-processing:</strong> Result formatting and confidence scoring</li>
        </ul>

        <h3>Key Challenges</h3>
        <p>Common challenges in production NLP:</p>
        <ul>
          <li>Handling out-of-vocabulary words and domain-specific terminology</li>
          <li>Managing model drift and performance degradation</li>
          <li>Scaling to handle high-throughput requests</li>
          <li>Ensuring low latency for real-time applications</li>
        </ul>

        <h3>Best Practices</h3>
        <ul>
          <li>Implement comprehensive logging and monitoring</li>
          <li>Use model versioning and A/B testing</li>
          <li>Design for graceful degradation</li>
          <li>Plan for continuous retraining pipelines</li>
        </ul>
      `,
    image: '/blog-2.svg',
    date: 'Jan 10, 2025',
    readTime: '12 min read',
  },
  {
    slug: 'automation',
    title: 'AI Automation: From Concept to Deployment',
    category: 'AI Automation',
    excerpt:
      'Learn how to identify automation opportunities and implement AI solutions that deliver measurable ROI for your organization.',
    content: `
        <p>AI automation is transforming how businesses operate, but successful implementation requires a strategic approach.</p>
        
        <h3>Identifying Automation Opportunities</h3>
        <p>Look for processes that are:</p>
        <ul>
          <li>Repetitive and rule-based</li>
          <li>Data-intensive</li>
          <li>Prone to human error</li>
          <li>Time-consuming for employees</li>
        </ul>

        <h3>The Implementation Framework</h3>
        <p>Our proven 4-step framework:</p>
        <ol>
          <li><strong>Discovery:</strong> Map current processes and identify pain points</li>
          <li><strong>Design:</strong> Architect the AI solution with clear success metrics</li>
          <li><strong>Development:</strong> Build and test with iterative feedback</li>
          <li><strong>Deployment:</strong> Roll out with monitoring and support</li>
        </ol>

        <h3>Measuring Success</h3>
        <p>Key metrics to track:</p>
        <ul>
          <li>Time saved per process</li>
          <li>Error reduction percentage</li>
          <li>Cost savings</li>
          <li>Employee satisfaction scores</li>
          <li>ROI timeline</li>
        </ul>

        <h3>Common Pitfalls</h3>
        <p>Avoid these mistakes:</p>
        <ul>
          <li>Automating broken processes</li>
          <li>Underestimating change management</li>
          <li>Ignoring edge cases</li>
          <li>Insufficient testing</li>
        </ul>
      `,
    image: '/blog-3.svg',
    date: 'Jan 5, 2025',
    readTime: '10 min read',
  },
]
