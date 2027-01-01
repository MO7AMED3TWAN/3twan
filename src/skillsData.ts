// Source: Mohamed Atwan Master CV.
export type Skill = readonly [name: string, mark: string, description: string]
export const skillGroups: { title: string; items: Skill[] }[] = [
  {
    title: 'NLP & Agents',
    items: [
      [
        'LangChain',
        'langchain',
        'I built internal agents with LangChain at Huawei Cloud. My graduation team also used it in our retrieval demo.',
      ],
      [
        'Qwen2.5',
        'qwen',
        'I supervised experiments comparing the 0.5B and 1.5B variants.',
      ],
      [
        'DeepSeek',
        'deepseek',
        'I supported an Ethiopian mobile money project that used Huawei-hosted DeepSeek and Qwen.',
      ],
      [
        'RAG',
        'retrieval',
        'Our Arabic Hadith Assistant displayed supporting passages alongside its answers.',
      ],
      [
        'ChromaDB',
        'database',
        'The vector database in our graduation project’s retrieval demo.',
      ],
      [
        'GATE-AraBERT',
        'brain',
        'Our team used this model in the Arabic semantic search demo.',
      ],
      [
        'Semantic search',
        'story',
        'I oversaw embedding fine-tuning to match Arabic questions to relevant passages.',
      ],
      [
        'LoRA & QLoRA',
        'tuning',
        'I supervised both approaches to adapting Qwen2.5.',
      ],
      [
        'LLaMA-Factory',
        'llamafactory',
        'One supervised training run used 24,160 examples.',
      ],
    ],
  },
  {
    title: 'ML & Speech',
    items: [
      [
        'TensorFlow',
        'tensorflow',
        'I trained DeepSpeech 2 from scratch in TensorFlow and Keras.',
      ],
      [
        'Keras',
        'keras',
        'I used Keras for the Arabic speech recognition model.',
      ],
      [
        'DeepSpeech 2',
        'sound',
        'Our speech recognition model had 26.6 million parameters.',
      ],
      [
        'Arabic ASR',
        'speech',
        'I led a team of four to fifth place out of 120 teams at MTC-AIC2.',
      ],
      [
        'Noise reduction',
        'tuning',
        'I reduced noise in dialogue from Egyptian films and TV series.',
      ],
      [
        'Transcript cleanup',
        'story',
        'I cleaned and normalized transcripts for speech recognition.',
      ],
      [
        'Acoustic features',
        'sequence',
        'I extracted acoustic features from the recordings.',
      ],
      [
        'GRUs',
        'workflow',
        'Gated recurrent units modeled sequences of acoustic features.',
      ],
      [
        'Convolution',
        'layers',
        'Our model combined convolutional layers with GRUs.',
      ],
    ],
  },
  {
    title: 'Engineering',
    items: [
      [
        'Python',
        'python',
        'I developed AI agents with Python and LangChain at Huawei Cloud.',
      ],
      ['Dify', 'dify', 'I used Dify to automate recurring internal work.'],
      ['n8n', 'n8n', 'I used n8n to automate tasks for internal teams.'],
      ['Git', 'git', 'Version control for code and changes.'],
      [
        'Hugging Face',
        'huggingface',
        'Tools for working with machine learning models and datasets.',
      ],
      [
        'AI APIs',
        'network',
        'I advised banking and telecom customers on AI APIs and cloud services.',
      ],
      [
        'AI agents',
        'messages',
        'I built internal agents and coached colleagues on implementation.',
      ],
      [
        'CodeArts Agent',
        'huaweicloud',
        'I demonstrated AI-assisted coding and testing at Cairo ICT 2026.',
      ],
      [
        'Automation',
        'workflow',
        'I selected tools for recurring tasks and supported colleagues as they implemented them.',
      ],
    ],
  },
  {
    title: 'Huawei Cloud',
    items: [
      [
        'Huawei Cloud',
        'huaweicloud',
        'I design cloud infrastructure for web and AI workloads.',
      ],
      [
        'ModelArts',
        'brain',
        'Huawei Cloud’s platform for machine learning development.',
      ],
      [
        'MaaS',
        'huaweicloud',
        'I compared Model as a Service with the Anthropic API in a customer’s existing AI agent.',
      ],
      ['ECS', 'clusters', 'Elastic cloud servers for compute workloads.'],
      [
        'VPC & ELB',
        'network',
        'Virtual private networks in the cloud and load balancing across resources.',
      ],
      [
        'WAF',
        'vision',
        'I included a web application firewall in a customer’s web infrastructure trial.',
      ],
      [
        'RDS & OBS',
        'database',
        'Managed relational databases and object storage.',
      ],
      ['IAM', 'team', 'Identity and access management for cloud resources.'],
      ['CDN', 'workflow', 'Content delivery across distributed locations.'],
    ],
  },
  {
    title: 'Presales & Data',
    items: [
      [
        'Cloud design',
        'layers',
        'I produce high-level and low-level designs for customer applications.',
      ],
      [
        'Sizing',
        'tuning',
        'I estimate the compute and memory a workload needs.',
      ],
      [
        'Cost analysis',
        'chart',
        'Sizing and pricing reviews identified potential savings of 30–40% on selected workloads.',
      ],
      [
        'Proofs of concept',
        'puzzle',
        'I agree on acceptance criteria and performance targets with customers before testing.',
      ],
      [
        'RFP, RFI & BOQ',
        'story',
        'I prepare bills of quantities and respond to requests for proposals and information.',
      ],
      ['SQL', 'database', 'SQL was part of my training at ITI and DEPI.'],
      [
        'Warehousing',
        'clusters',
        'Data warehousing was part of my data engineering training at DEPI.',
      ],
      [
        'Power BI',
        'powerbi',
        'I studied Power BI during my business intelligence training at ITI.',
      ],
      [
        'Tableau',
        'tableau',
        'I studied Tableau during my business intelligence training at ITI.',
      ],
    ],
  },
  {
    title: 'Leadership',
    items: [
      [
        'Team leadership',
        'team',
        'I led a seven-person graduation team and a four-person speech recognition team.',
      ],
      [
        'Teaching',
        'teach',
        'I delivered over 600 hours of HCIA-AI instruction to more than 500 students.',
      ],
      [
        'Mentoring',
        'heart',
        'I supervised 10 graduation projects at Shabab Mobtakeron.',
      ],
      [
        'Community',
        'huaweicloud',
        'I founded a Huawei Cloud Developer Group and grew it to over 1,000 members.',
      ],
      [
        'Ambassadorship',
        'microsoft',
        'As a Microsoft Learn Beta Ambassador, I reached over 1,000 students.',
      ],
      [
        'Workshops',
        'messages',
        'I delivered about 20 AI workshops for developers and students.',
      ],
      [
        'Presentations',
        'speech',
        'I presented the regional launch of CodeArts Agent at Cairo ICT 2026.',
      ],
      ['Arabic', 'languages', 'Native speaker.'],
      ['English', 'story', 'B2+ on the EF four-skills test.'],
    ],
  },
]
