type Guide = {
  slug: string
  category: string
  title: string
  excerpt: string
  service: 'ai-assistants' | 'arabic-speech' | 'cloud-ai'
  action: string
  sections: [string, string, string][]
}

const guides: Guide[] = [
  {
    slug: 'rag-or-fine-tuning',
    category: 'Retrieval & LLMs',
    title: 'RAG or fine-tuning for a document assistant?',
    excerpt:
      'A wrong answer can start with the search or with the model. A simple test shows where to invest first.',
    service: 'ai-assistants',
    action: 'Discuss a document assistant',
    sections: [
      [
        'Start with a question that has two plausible answers',
        'Suppose a support team asks how long a customer has to return an item. Two documents mention returns. One is an old policy, and the other applies only to wholesale orders. A fluent response can still send the customer to the wrong desk.',
        'Write the expected answer alongside the document, paragraph and effective date that support it. Add a second question whose answer depends on the customer type. A useful assistant should ask which type applies before giving a deadline.',
      ],
      [
        'Give the model the correct passage',
        'Run the question twice. First let the assistant search its documents. Then supply the correct paragraph yourself and keep the question unchanged. If the second answer improves, inspect what the search retrieved. Check document versions, section boundaries and whether the search preserved the relevant exception.',
        'Retrieval-augmented generation (RAG) brings passages into the model’s context at answer time. It is a practical starting point for changing policies because the reference collection can change independently of the model.',
      ],
      [
        'Decide what the model should learn',
        'If the passage is correct but the assistant repeatedly misses the same instruction, try clear examples and an explicit response format. Fine-tuning becomes worth testing when the desired behavior is stable and you have representative examples and a separate evaluation set.',
        'My graduation team used GATE-AraBERT, LangChain and ChromaDB to retrieve source passages. Separately, I supervised LoRA and QLoRA experiments with two sizes of Qwen2.5. We could examine what the assistant retrieved independently of how the model answered.',
      ],
    ],
  },
  {
    slug: 'egyptian-arabic-speech',
    category: 'Arabic speech',
    title: 'How to test Egyptian Arabic speech recognition',
    excerpt:
      'A clean voice sample tells you little about a busy street. Build a test set that reflects where your audio comes from.',
    service: 'arabic-speech',
    action: 'Discuss Arabic transcription',
    sections: [
      [
        'Define what a usable transcript looks like',
        'Consider an Egyptian Arabic recording that includes a product name in English and a reference number. A reader preparing subtitles may prefer a natural sentence. A support team searching for a transaction needs every digit in the correct order.',
        'Agree on transcription rules before comparing systems. Decide how to write numbers, whether to keep hesitations, and how to represent a switch between Arabic and English. Keep a verbatim transcript when the original wording matters.',
      ],
      [
        'Separate dialect from recording conditions',
        'Create groups for Egyptian Arabic and Modern Standard Arabic. Within each group, include the conditions you actually expect, such as a close microphone, a phone recording or background traffic. Keep recordings from the same speaker or session together when separating training and evaluation data.',
        'I led a four-person team to fifth place out of 120 teams at MTC-AIC2. I prepared about 50,000 samples from Egyptian films and TV series, cleaned the transcripts and trained DeepSpeech 2 from scratch in TensorFlow and Keras.',
      ],
      [
        'Review the errors that change meaning',
        'Word error rate counts substitutions, deletions and insertions relative to the reference transcript. Apply the same text normalization to both sides. Report scores by recording condition so a large set of clean clips cannot hide poor results on noisy calls.',
        'Then inspect errors in names, numbers and negation separately. Losing a single negative can reverse a customer’s intent. For a pilot, bring short, authorized and de-identified examples of the recordings the system will actually process.',
      ],
    ],
  },
  {
    slug: 'cloud-ai-proof-of-concept',
    category: 'Cloud architecture',
    title: 'What should a cloud AI proof of concept prove?',
    excerpt:
      'Turn a promising demo into a decision about answer quality, response time and the cost of serving a real workload.',
    service: 'cloud-ai',
    action: 'Plan a cloud AI pilot',
    sections: [
      [
        'Write the decision before the demo',
        'Imagine an internal assistant for a technical support team. A successful demonstration answers a familiar question. A useful proof of concept tells the team whether it should run a limited pilot, change the design or stop.',
        'Choose a recurring task and record how people complete it today. Ask a reviewer to define what a correct answer must include, what would make it unusable and which questions should go straight to a person.',
      ],
      [
        'Draw the path of one request',
        'Follow a question from the application through document retrieval, model inference and the final response. Mark which components handle customer data, which team owns each component and where a delay would be visible to the user.',
        'I tested Huawei Cloud MaaS against the Anthropic API inside a customer’s existing AI agent. Over a month, the trial processed about 450 million tokens. Keeping the customer’s application in the evaluation helped us test the service in context.',
      ],
      [
        'Compare cost per accepted answer',
        'Use the same set of questions for each design. Record response time, the passages returned, reviewer acceptance and how often the reviewer had to rewrite the answer. Include a burst of simultaneous requests to see where waiting time grows.',
        'Divide the cost of the test by the number of answers reviewers accepted. If none pass, investigate the failure before comparing cost. Finish with the evidence for the decision, the cases that remain unsupported and a clear owner for the next test.',
      ],
    ],
  },
  {
    slug: 'agentic-ai',
    category: 'AI agents',
    title: 'When should a chatbot become an AI agent?',
    excerpt:
      'Compare a chatbot, a fixed workflow and an AI agent using a delivery change. See where to ask for confirmation and how to test a failed update.',
    service: 'ai-assistants',
    action: 'Map an assistant workflow',
    sections: [
      [
        'Listen for the action in the request',
        '“How do I reschedule a delivery?” calls for a clear explanation of the policy. “Move my delivery to Friday” changes an order. The two requests sound similar, but the second requires a way to check the order, find valid slots and confirm the change.',
        'Start by listing the decisions a person makes today. For each one, write down the information it requires and which system can verify it. This often reveals that a search assistant and one explicit application button are enough.',
      ],
      [
        'Keep predictable steps predictable',
        'A fixed workflow works well when every request follows the same steps. An agent is worth evaluating when the next step depends on information the system discovers, such as a missing order number, an unavailable slot or a request involving multiple deliveries.',
        'In the delivery example, the assistant can propose a valid slot and show the expected change. Let the customer confirm the exact order and date. The application should check that the slot is still available before it records the change.',
      ],
      [
        'Test what happens when the answer is unclear',
        'Try a customer with two open orders, a Friday that falls on a holiday and a request that times out after submission. A safe response to an uncertain outcome starts by checking the current order status before trying again.',
        'At Huawei Cloud, I built agents with Python and LangChain and automated recurring work with Dify and n8n. For a first agent pilot, I would measure completed tasks, incorrect actions and handoffs separately.',
      ],
    ],
  },
  {
    slug: 'nlp-pipelines',
    category: 'NLP engineering',
    title: 'Debugging an NLP pipeline one stage at a time',
    excerpt:
      'Trace a missing search result through text preparation, embeddings and retrieval before changing the language model.',
    service: 'ai-assistants',
    action: 'Review a search pipeline',
    sections: [
      [
        'Save a failing query and its expected passage',
        'A user searches for “changing my booking,” but the relevant document says “amend a reservation.” A search system should recognize the connection and return the right section, including any exceptions that change the answer.',
        'Keep a small evaluation record with the query, expected source, supporting paragraph and a nearby passage that looks relevant but gives the wrong answer. Use the same record after each change.',
      ],
      [
        'Inspect what was actually indexed',
        'Find the original paragraph in the processed text. Check that the extraction step preserved its heading, that the paragraph was indexed and that the exception did not land in a separate chunk with no reference to the rule.',
        'For Arabic text, compare the original wording with the normalized search text. A spelling variant may help match a query, while an identifier or quoted phrase may need exact matching. Retain the source text for display and review.',
      ],
      [
        'Test retrieval before generation',
        'Inspect the highest-ranked passages without asking the model to write an answer. If the expected passage never appears, compare keyword and embedding searches. If the correct paragraph is present, examine the context sent to the model and the instructions it received.',
        'For the Arabic Hadith Assistant, I prepared Arabic source texts and oversaw embedding fine-tuning. A useful evaluation is to paraphrase a question and check whether it still retrieves the right passage.',
      ],
    ],
  },
  {
    slug: 'automation',
    category: 'MLOps & automation',
    title: 'How to release an AI workflow without losing track of changes',
    excerpt:
      'Version the documents, model and instructions together so you can explain a change in behavior and roll it back.',
    service: 'cloud-ai',
    action: 'Discuss workflow automation',
    sections: [
      [
        'Give each release a record',
        'Suppose an automated document assistant starts quoting an outdated procedure after a deployment. The model may be unchanged. The issue could come from a rebuilt search index, a missing document filter or a new instruction that asks for a shorter answer.',
        'Record the model version, prompt revision, document snapshot, embedding model and application build together. For each evaluation run, save the test set version and reviewer decisions. This makes it possible to recreate the comparison later.',
      ],
      [
        'Compare the same requests side by side',
        'Run the current and proposed versions on a shared set of approved examples. Include an ambiguous request and a question the documents cannot answer. Check the source passage alongside the final response.',
        'I coached colleagues on automating internal work with Dify and n8n. In a release review, I would separate retrieval errors from generation errors. If the wrong document appears in search, changing the wording of the prompt may leave the problem untouched.',
      ],
      [
        'Plan the return path',
        'Choose the release that the team can restore and identify who can make that decision. Check that the previous embedding model and its matching index can be restored together. A model rollback alone may leave the search system in an incompatible state.',
        'For the first pilot, agree on the signals that should pause the rollout. Examples include an increase in incorrect citations, a rise in reviewer corrections or delays during busy periods. Give each signal an owner who can investigate it.',
      ],
    ],
  },
]

export const articles = guides.map((guide) => ({
  ...guide,
  readTime:
    Math.ceil(guide.sections.flat().join(' ').split(/\s+/).length / 200) +
    ' min read',
}))
