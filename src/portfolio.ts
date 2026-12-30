// Preserve the original English copy, including complete article bodies.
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
  specialties: ['NLP', 'Agentic AI', 'AI Automation'],
  stats: [
    { value: '2+', label: 'Years Experience' },
    { value: '5+', label: 'Projects Completed' },
    { value: '2+', label: 'Awards Won' },
  ],
  achievements: [
    'Top 5 MTC-AIC2 Competition',
    'Top 8 Huawei Spark Infinity',
    'HCIA-AI Certified',
    'HCDG Organizer',
  ],
  bio: [
    'Results-driven Data Scientist with 2 years of experience in Machine Learning, Deep Learning, Natural Language Processing, and Data Science. Skilled in extracting insights and building data-driven solutions with a focus on Agentic AI & LLMs.',
    'Proven track record of leading teams to success, including achieving Top 5 in MTC-AIC2 AI Competition for Speech Recognition Systems and Top 8 in Huawei Spark Infinity North Africa 2024 for Supply Chain AI Solutions.',
    'Currently working as an AI Solution Architect at Huawei SA Team, designing and deploying advanced AI systems and NLP solutions for enterprise customers. Leading proof-of-concept (PoC) projects, conducting technical deep dives, and collaborating with sales teams to deliver cutting-edge AI solutions.',
  ],
}
export const experience = [
  {
    role: 'AI Solution Architect',
    company: 'Huawei Cloud SA Team',
    period: 'May 2026 - Present',
    description:
      'Designing and deploying advanced AI systems and NLP solutions for enterprise customers. Leading proof-of-concept (PoC) projects, conducting technical deep dives, and collaborating with sales teams to deliver cutting-edge AI solutions.',
  },
  {
    role: 'AI Engineer',
    company: 'Huawei Cloud Ecosystem Team',
    period: 'Oct 2025 - May 2026',
    description:
      'Full-time AI development, NLP systems, LLM integration, and cloud-native solutions.',
  },
  {
    role: 'Freelance NLP Consultant',
    company: 'upwork , Mostaql & khamsat',
    period: '2024 - present',
    description:
      'Providing NLP consulting and development services to clients worldwide, specializing in chatbots, Agentic AI Solutions, and custom NLP solutions.',
  },
]

export const skillCategories = [
  {
    title: 'AI Technologies',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'TTS',
      'STT',
      'LLMs',
      'Agentic AI',
      'RAG',
      'Fine-tuning',
      'Prompt Engineering',
    ],
  },
  {
    title: 'Programming',
    skills: ['Python', 'javaScript', 'SQL', 'Bash', 'HTML/CSS', 'Git', 'Linux'],
  },
  {
    title: 'Frameworks & Tools',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Mindspore',
      'Hugging Face',
      'LangChain',
      'Transformers',
      'OpenAI',
      'FastAPI',
      'Restfull API',
      'django',
      'Flask',
      'Streamlit',
      'Gradio',
      'Qdrant',
      'Milvus',
      'Faiss',
      'pinecone',
      'W&b',
      'TensorBoard',
      'Jupyter',
    ],
  },
  {
    title: 'Cloud & MLOps',
    skills: [
      'Huawei Cloud',
      'Azure',
      'Docker',
      'MLflow',
      'Git/GitHub',
      'CI/CD',
      'Cloud-Native AI',
      'AI Model Deployment',
      'AI Model Monitoring',
      'AI Model Scaling',
    ],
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
