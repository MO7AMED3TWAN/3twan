// Source: the resume linked from profile.resume, Skills & abilities, Projects and Experience.
// Only describe a project association when the resume names it.
export type Skill = readonly [name: string, mark: string, description: string]
export const skillGroups: { title: string; items: Skill[] }[] = [
  {
    title: 'NLP & Agents',
    items: [
      [
        'Hugging Face',
        'huggingface',
        'For my graduation project, I used Hugging Face and Python to fine-tune a language model for a Hadith chatbot.',
      ],
      [
        'Qwen 2.5 / 3',
        'qwen',
        'My team fine-tuned Qwen 2.5 (1.5B) to generate explanations in our Hadith chatbot. My fine-tuning work also covers Qwen 3.',
      ],
      [
        'DeepSeek',
        'deepseek',
        'One of the language model families I work with for fine-tuning, alongside Qwen, Phi and Llama.',
      ],
      [
        'Llama 2 / 3',
        'meta',
        'My language model fine-tuning work covers both the second and third generations of Meta’s Llama.',
      ],
      [
        'Phi',
        'microsoft',
        'Microsoft’s Phi family is part of my toolkit for adapting language models to specific tasks.',
      ],
      [
        'Transformers',
        'huggingface',
        'I use the Hugging Face Transformers library for natural language processing and language model work.',
      ],
      [
        'LLaMA-Factory',
        'llamafactory',
        'A framework in my toolkit for adapting pretrained language models.',
      ],
      [
        'Unsloth',
        'unsloth',
        'A language model training framework in my fine-tuning toolkit.',
      ],
      [
        'vLLM',
        'vllm',
        'My NLP stack includes vLLM for running and serving language models.',
      ],
      [
        'LangChain',
        'langchain',
        'I used LangChain to connect our Hadith chatbot to Qdrant so it could retrieve authenticated sources before answering.',
      ],
      [
        'LangGraph',
        'langgraph',
        'Part of my agent toolkit for workflows that carry state between steps.',
      ],
      [
        'CrewAI',
        'crewai',
        'Part of my toolkit for coordinating agents that work together on a task.',
      ],
      [
        'MCP',
        'mcp',
        'Model Context Protocol connects AI applications to external tools and data.',
      ],
      [
        'A2A',
        'a2a',
        'Agent2Agent is a protocol for communication between AI agents.',
      ],
      [
        'Qdrant',
        'qdrant',
        'We used Qdrant for semantic retrieval in the Hadith chatbot, connecting questions to relevant source texts.',
      ],
      [
        'RAG',
        'retrieval',
        'For our Hadith chatbot, we combined retrieval from Qdrant with language generation using LangChain.',
      ],
    ],
  },
  {
    title: 'ML & Speech',
    items: [
      [
        'DeepSpeech 2',
        'nvidia',
        'I led the team that placed fifth at MTC-AIC2. Our DeepSpeech 2 system transcribed Modern Standard Arabic and Egyptian dialects in noisy audio.',
      ],
      [
        'Speech to text',
        'speech',
        'For Arabic speech recognition, I worked on noise reduction, silence removal, data augmentation, MFCCs and spectrograms.',
      ],
      [
        'Text to speech',
        'sound',
        'Speech synthesis is part of my work in speech processing, alongside automatic speech recognition.',
      ],
      [
        'Colab Pro',
        'colab',
        'We used Colab Pro to train our Arabic speech recognition models when local computing resources were limited.',
      ],
      [
        'CNNs',
        'vision',
        'My work covers convolutional networks for computer vision and feature extraction in Arabic speech recognition.',
      ],
      [
        'RNNs & LSTMs',
        'sequence',
        'I work with recurrent models for time series. Our speech model combined GRU and LSTM layers.',
      ],
      [
        'GANs',
        'layers',
        'Generative adversarial networks are part of my deep learning toolkit for generative modeling.',
      ],
      [
        'Transfer learning',
        'network',
        'I adapt pretrained models such as ResNet and EfficientNet to domain-specific tasks.',
      ],
      [
        'Supervised ML',
        'chart',
        'My supervised learning work covers regression for numeric predictions and classification for category labels.',
      ],
      [
        'Unsupervised ML',
        'clusters',
        'My unsupervised learning skills include clustering and dimensionality reduction.',
      ],
      [
        'PEFT & LoRA',
        'huggingface',
        'I used parameter-efficient fine-tuning with LoRA on the Hadith chatbot project. My skills also include QLoRA.',
      ],
      [
        'SFT & RLHF',
        'tuning',
        'My language model training skills include supervised fine-tuning and reinforcement learning from human feedback.',
      ],
    ],
  },
  {
    title: 'Engineering',
    items: [
      [
        'Python',
        'python',
        'I used Python for the Hadith chatbot and for data processing and automation during my DEPI training.',
      ],
      [
        'JavaScript',
        'javascript',
        'One of my programming languages, alongside Python.',
      ],
      [
        'Node.js',
        'nodejs',
        'The JavaScript runtime in my development toolkit.',
      ],
      [
        'FastAPI',
        'fastapi',
        'A Python framework in my toolkit for building APIs.',
      ],
      ['Flask', 'flask', 'A web framework in my Python development stack.'],
      [
        'Git',
        'git',
        'Version control for software and machine learning projects.',
      ],
      [
        'GitHub',
        'github',
        'I share data science, deep learning and NLP projects on GitHub.',
      ],
      [
        'PostgreSQL',
        'postgresql',
        'A relational database in my development stack, alongside MySQL and SQL Server.',
      ],
      [
        'MySQL',
        'mysql',
        'One of the relational database systems in my programming toolkit.',
      ],
      [
        'SQL Server',
        'sqlserver',
        'I worked with SQL Server and its business intelligence tools during my training at ITI.',
      ],
      [
        'FAISS',
        'meta',
        'A library from Meta for similarity search over vectors, part of my database toolkit.',
      ],
      [
        'Pinecone',
        'pinecone',
        'A managed vector database in my cloud toolkit.',
      ],
    ],
  },
  {
    title: 'Cloud & MLOps',
    items: [
      [
        'Huawei Cloud',
        'huaweicloud',
        'I design cloud infrastructure for Egyptian enterprises and lead AI projects from consultation to proof of concept.',
      ],
      [
        'ModelArts',
        'huaweicloud',
        'I used Huawei Cloud ModelArts to build and deploy NLP systems, chatbots and AI workflows.',
      ],
      [
        'MaaS',
        'huaweicloud',
        'I used Huawei Cloud ModelArts and MaaS to integrate language models for customers and partners.',
      ],
      [
        'AWS',
        'aws',
        'Amazon Web Services is one of the cloud platforms in my toolkit.',
      ],
      [
        'Docker',
        'docker',
        'Containerization is part of my deployment toolkit.',
      ],
      [
        'Kubernetes',
        'kubernetes',
        'My deployment skills include orchestration of containerized workloads with Kubernetes.',
      ],
      [
        'Terraform',
        'terraform',
        'Infrastructure as code is part of my cloud deployment skill set.',
      ],
      [
        'Grafana',
        'grafana',
        'Part of my monitoring and visualization toolkit.',
      ],
      [
        'MLflow',
        'mlflow',
        'I used MLflow during my data engineering training at the Digital Egypt Pioneers Initiative.',
      ],
      [
        'W&B',
        'wandb',
        'Weights & Biases is part of my toolkit for tracking machine learning experiments.',
      ],
      [
        'Lightning AI',
        'lightning',
        'One of the platforms in my machine learning and cloud toolkit.',
      ],
      [
        'Together AI',
        'together',
        'Part of my cloud toolkit for working with AI models.',
      ],
      ['n8n', 'n8n', 'Workflow automation is part of my cloud and AI toolkit.'],
      [
        'Dify',
        'dify',
        'A platform in my stack for building language model applications.',
      ],
      [
        'OpenRouter',
        'openrouter',
        'Part of my toolkit for accessing language models through a common API.',
      ],
      [
        'MLOps',
        'workflow',
        'As an AI engineer at Huawei Cloud, I built cloud-native pipelines to automate the path from development to deployment.',
      ],
    ],
  },
  {
    title: 'Data & BI',
    items: [
      [
        'Power BI',
        'powerbi',
        'At ITI I built interactive dashboards and applied Power BI to business intelligence problems.',
      ],
      [
        'Tableau',
        'tableau',
        'My business intelligence training at ITI covered Tableau and interactive dashboard design.',
      ],
      [
        'Excel',
        'excel',
        'Microsoft Excel is part of my data analysis toolkit.',
      ],
      [
        'SQL',
        'database',
        'I studied advanced SQL at ITI and practiced data management and optimization during DEPI.',
      ],
      [
        'Azure Data Factory',
        'factory',
        'Azure Data Factory is part of my cloud data integration toolkit.',
      ],
      [
        'Azure Synapse',
        'azure',
        'Azure Synapse Analytics is part of my cloud analytics toolkit.',
      ],
      [
        'Data warehouses',
        'layers',
        'I designed and optimized data warehouses during my training at ITI and DEPI.',
      ],
      [
        'SQL Server BI',
        'sqlserver',
        'My Microsoft SQL Server business intelligence training covered SSMS, SSIS and SSRS.',
      ],
      [
        'SSMS',
        'sqlserver',
        'I worked with SQL Server Management Studio during my business intelligence training at ITI.',
      ],
      [
        'SSIS',
        'sqlserver',
        'I used SQL Server Integration Services as part of my ITI business intelligence training.',
      ],
      [
        'SSRS',
        'sqlserver',
        'I used SQL Server Reporting Services as part of my ITI business intelligence training.',
      ],
      [
        'Data engineering',
        'workflow',
        'My training at DEPI combined Python automation, SQL optimization and data warehouse design.',
      ],
    ],
  },
  {
    title: 'People & Languages',
    items: [
      [
        'Leadership',
        'team',
        'I led the Arabic speech recognition team to fifth place at MTC-AIC2 and a supply chain team to the top eight at Huawei Spark Infinity.',
      ],
      [
        'Mentorship',
        'teach',
        'I supervised graduation projects and helped students troubleshoot technical issues as an AI instructor.',
      ],
      [
        'Communication',
        'speech',
        'I taught interactive AI classes and shared cloud and data skills through student workshops.',
      ],
      [
        'Teamwork',
        'network',
        'I collaborated with solution architects and product teams to refine solutions for customers and partners.',
      ],
      [
        'Problem solving',
        'puzzle',
        'My team addressed noisy recordings and limited computing resources in our Arabic speech recognition project.',
      ],
      [
        'Critical thinking',
        'brain',
        'I assess customer requirements and translate them into technical proofs of concept.',
      ],
      [
        'Adaptability',
        'workflow',
        'My experience spans teaching, engineering, technical consulting and solution architecture.',
      ],
      [
        'Storytelling',
        'story',
        'Storytelling is part of my communication skill set.',
      ],
      [
        'Influence',
        'messages',
        'Persuasion and influence are among my interpersonal skills.',
      ],
      [
        'Emotional intelligence',
        'heart',
        'Emotional intelligence complements my work in leadership, mentoring and coaching.',
      ],
      [
        'Arabic',
        'languages',
        'Native speaker. I also work with Modern Standard Arabic and Egyptian dialects in speech recognition.',
      ],
      [
        'English',
        'languages',
        'B2+ on the EF four-skills English test (90 minutes).',
      ],
    ],
  },
]
