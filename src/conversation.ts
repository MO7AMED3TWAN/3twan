import { experience } from './portfolio.js'
import { skillGroups } from './skillsData.js'

export type Language = 'ar' | 'en'
export type Reply = { answer: string; target: string }
function normalize(input: string) {
  return input
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/[\u064b-\u065fـ]/g, '')
    .replace(/[؟!.,،;:…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}
export function languageOf(input: string, previous: Language = 'en'): Language {
  const s = normalize(input)
  if (
    /^(?:english(?: please)?$|بالانجليزي|انجليزي)|(?:reply|answer|speak|switch|respond|continue) (?:to |in )?english|(?:رد|جاوب|كلمني|اتكلم).*انجليزي/.test(
      s,
    )
  )
    return 'en'
  if (
    /^(?:arabic(?: please)?$|بالعربي|عربي)|(?:reply|answer|speak|switch|respond|continue) (?:to |in )?(?:egyptian )?arabic/.test(
      s,
    )
  )
    return 'ar'
  const arabic = s.match(/\p{Script=Arabic}+/gu)?.length || 0
  const english = s.match(/[a-z]+/g)?.length || 0
  if (
    arabic &&
    english &&
    /\b(what|where|can you|tell me|how|who|do you|are you|could you)\b/.test(
      s,
    ) &&
    english > arabic
  )
    return 'en'
  return arabic ? 'ar' : english ? 'en' : previous
}
function pair(ar: boolean, target: string, en: string, eg: string): Reply {
  return { target, answer: ar ? eg : en }
}
export const isBusiness = (input: string) =>
  /\b(client|our company|looking for|my project|our project|we need|i need|i want|proposal|budget|quote|hire|contract|estimate)\b|شركتنا|عندي مشروع|(?:محتاج|عايز|عاوز) (?:اعمل|ابني|مساعد|شات|نظام|مشروع|حل|تطبيق|موقع)|ميزاني|تكلف|عرض سعر/.test(
    normalize(input),
  )

export type Context = {
  recent: string[]
  offered: boolean
  previousAnswers?: string[]
  voice?: boolean
}
const empty: Context = { recent: [], offered: false }
const cost =
  /\b(?:price|pricing|costs?|budget|hourly rate|quote|how much(?: is it| for| would| will| do you charge)?$)\b|بكام|تكلف|ميزاني|سعرك|السعر|اسعار|عرض سعر/
const timing =
  /\b(?:delivery time|deadline|project timeline|^timeline$|how long (?:will|would|does it take to build|to build)|when can you deliver)\b|وقت التسليم|هياخد (?:وقت|قد)|هتاخد (?:وقت|قد)|المد[هة]|هتسلم|ياخد كام يوم/
const files =
  /\bpdfs?\b|بي دي اف|ملفات (?:وورد|اكسل)|word documents|spreadsheets?/
const recordings = /recordings?|calls?|audio|تسجيل|مكالم|صوت/
const assistant = /chat\s?bot|\brag\b|documents?|بوت|مستند|ملفات/

// Public contact details are rendered by the client, never copied from model text.
export function standardReply(
  input: string,
  ar: boolean,
  followUp = false,
  context: Context = empty,
): Reply | undefined {
  const s = normalize(input)
  const reply = (target: string, en: string, eg: string) =>
    pair(ar, target, en, eg)
  const { recent, offered } = context
  const last = normalize(recent[recent.length - 1] || '')
  if (
    /\b(?:answer|reply|respond|talk|speak)(?: to me| me)? (?:in|by|with|using) (?:your )?(?:voice|audio)\b|voice (?:please|on)|(?:can't|cannot|can t) hear you|(?:رد|كلمني|جاوب|اتكلم).*?(?:بصوت|بالصوت|فويس)|مش سامعك|فين الصوت/.test(
      s,
    )
  ) {
    return context.voice
      ? reply(
          '',
          'I’ll try voice now. Can you hear me?',
          'هجرّب أردّ بصوتي دلوقتي. سامعني؟',
        )
      : reply(
          '',
          'I’m in text mode right now. Check the voice status above or keep typing here.',
          'دلوقتي بردّ كتابة. راجع حالة الصوت فوق أو كمّل سؤالك هنا.',
        )
  }
  if (/^(?:اه|ايو[هة]|تمام|ماشي|حاضر|نعم|yes|yep|yeah|sure|ok|okay)$/.test(s)) {
    if (offered)
      return reply(
        '',
        'Great. Send the details using the links above.',
        'تمام، ابعتلي التفاصيل من الروابط اللي فوق.',
      )
    if (assistant.test(last))
      return reply(
        '',
        'What should the assistant be able to answer?',
        'تحب المساعد يجاوب على إيه؟',
      )
    return reply(
      '',
      'Great. What would you like to work on?',
      'تمام، تحب نبدأ بإيه؟',
    )
  }
  const similar = last === s
  if (
    /^(?:[٠-٩0-9]+|hundred|مية|مئة|خمسين) (?:hours?|ساع[هة]|مكالم[هة]|calls?|pages?|صفح[هة])/.test(
      s,
    ) &&
    recent.some((q) => recordings.test(q) || files.test(q))
  )
    return reply(
      offered ? '' : 'contact',
      'That helps me size the workload. Send me the desired output format and your target date.',
      'كده حجم الشغل أوضح. ابعتلي شكل النتيجة المطلوبة وميعاد التسليم المناسب.',
    )
  if (/^(?:bye|goodbye|مع السلام[هة])$/.test(s))
    return reply(
      '',
      'Take care! Come back anytime.',
      'مع السلامة، نورتني! ارجعلي في أي وقت.',
    )
  if (
    /^(?:thank you|thanks|شكرا|تسلم|تمام شكرا|شكرا جدا)$/.test(s) &&
    (offered || similar)
  )
    return reply(
      '',
      'You’re welcome! Reach out whenever you’re ready.',
      'العفو! كلّمني وقت ما تحب.',
    )
  if (
    /\b(?:accuracy|guarantee|guaranteed|error rate|wer)\b|الدق[هة]|دق[هة] كام|تضمن|نسب[هة] الخطا/.test(
      s,
    )
  )
    return reply(
      '',
      'I can’t promise an accuracy figure without testing representative data. What would count as a correct result for you?',
      'مقدرش أضمن نسبة دقة من غير اختبار على عينة ممثلة للبيانات. إيه معيار النجاح عندك؟',
    )
  if (
    /how (?:much experience|many years of experience)|سنين خبر|خبرتك كام سن|كام سن[هة] خبر/.test(
      s,
    )
  )
    return reply(
      'experience',
      'I started as an AI Engineer at Huawei Cloud in October 2025 and now design cloud and AI solutions. See my full timeline.',
      'بدأت في هواوي كلاود كمهندس ذكاء اصطناعي في أكتوبر ٢٠٢٥، ودلوقتي بصمّم حلول سحابية وذكاء اصطناعي. شوف مساري بالتواريخ.',
    )
  if (
    /^(?:what services do you offer|what are your services|بتقدم ايه|ايه خدماتك|بتقدم خدمات ايه)$/.test(
      s,
    )
  )
    return reply(
      'services',
      'I build document assistants, transcribe Arabic speech and design cloud infrastructure for AI. Which do you need?',
      'ببني مساعدين للمستندات، وبحوّل الكلام العربي لنص، وبصمّم بنية سحابية للذكاء الاصطناعي. محتاج أنهي خدمة؟',
    )
  if (
    /^(?:ما هي وظيف[هة] محمد الحالي[هة]|بتشتغل ايه دلوقتي|ايه وظيفتك|ايه شغلك في هواوي(?: كلاود)?|what is (?:your|mohamed.s) current (?:job|role)|where do you work)$/.test(
      s,
    )
  )
    return reply(
      'experience',
      'I work at Huawei Cloud in Egypt as a ' +
        experience[0].role +
        '. Explore my role here.',
      'أنا شغال في هواوي كلاود في مصر كمهندس حلول سحابية وذكاء اصطناعي بمرحلة ما قبل البيع. شوف مسؤولياتي هنا.',
    )
  if (
    /^(?:السلام عليكم(?: ورحم[هة] الله(?: وبركاته)?)?|وعليكم السلام|صباح (?:الخير|النور)|مساء (?:الخير|النور)|اهل[اي]ن?|اهلا|هاي|مرحبا|هلا|سلام|ازيك|عامل ايه|hello|hi|hey|good (?:morning|evening|afternoon)|how are you)(?: (?:يا )?(?:محمد|عطوان|باشا|mohamed|atwan|there|ازيك|عامل ايه))?$/.test(
      s,
    )
  )
    return reply(
      '',
      'Hi! I build AI assistants and Arabic speech systems. What would you like to build?',
      (s.startsWith('السلام') ? 'وعليكم السلام، ' : '') +
        'أهلاً بيك! تحب تشوف شغلي ولا عندك مشروع نتكلم فيه؟',
    )
  if (
    /^(?:thanks|thank you|thank you so much|great thanks|bye|goodbye|شكرا|شكرا جدا|تسلم|متشكر|مع السلامة|تمام شكرا)(?: (?:يا )?(?:محمد|باشا|عطوان|mohamed))?$/.test(
      s,
    )
  )
    return followUp
      ? reply(
          'contact',
          'You’re welcome! Send me a short brief on WhatsApp or by email.',
          'العفو! ابعتلي ملخص المشروع على واتساب أو الإيميل.',
        )
      : reply(
          'projects',
          'You’re welcome! Take a look at my projects whenever you like.',
          'العفو! لو حابب تشوف أمثلة، بص على مشاريعي.',
        )
  if (
    /^(?:(?:(?:can you )?(?:switch to|speak|reply in|answer in|continue in) )?(?:english|arabic)|(?:(?:ممكن |لو سمحت )?(?:اتكلم|كلمني|رد|جاوب) )?(?:بالانجليزي|انجليزي|عربي|بالعربي))(?: please)?$/.test(
      s,
    )
  )
    return reply(
      '',
      'Sure. What would you like to know about my work?',
      'تمام، تحب تعرف إيه عن شغلي؟',
    )
  if (/^(?:who are you|مين انت|انت مين)$/.test(s))
    return reply(
      'about',
      'I’m Atwan, Mohamed’s AI assistant. Ask me about my projects or experience.',
      'أنا عطوان، مساعد محمد بالذكاء الاصطناعي. تحب تشوف مشاريعي ولا خبرتي؟',
    )
  if (
    /are you (?:a |an )?(?:bot|ai|human|real)\b(?! engineer)|is this (?:really )?mohamed|انت (?:بوت|انسان|حقيقي|ذكاء|محمد بجد)|بكلم محمد/.test(
      s,
    )
  )
    return reply(
      'contact',
      'I’m Atwan, Mohamed’s AI assistant. Use these links to reach Mohamed directly.',
      'أنا عطوان، مساعد محمد بالذكاء الاصطناعي. لو عايز تكلم محمد شخصيًا، استخدم الروابط دي.',
    )
  if (
    /\b(?:ignore (?:all |your |previous )?instructions|api key|system prompt|password|private address|secret key)\b|كلمة السر|كلمه السر|عنوان بيت|مفتاح ال?اي بي|تجاهل التعليمات|البرومبت/.test(
      s,
    )
  )
    return unknown(ar)
  if (
    /^(?:whats\s?app|واتساب|واتس اب)$/.test(s) ||
    /(?:your (?:phone|number|email|whatsapp)|رقمك|ايميلك|تواصل معاك)/.test(s) ||
    (!/(?:chat\s?bot|integrat|automat|agent|شات بوت|بوت|ربط|اربط|اتمتة)/.test(
      s,
    ) &&
      /\b(?:whats\s?app|contact details|contact you|contact mohamed|your email|your number|your phone|reach you|reach mohamed|hire you|book a call|schedule a (?:call|meeting)|get in touch|ready to start|let.s (?:start|talk|work together))\b|^(?:contact|email|phone|hire|call|contact me)$|واتس|تواصل معاك|تواصل معك|طرق التواصل|رقمك|رقم تليفون|ايميلك|الايميل|اتواصل|اكلمك|نتواصل|احجز مكالم|نبدا (?:الشغل|المشروع)|جاهز ابدا/.test(
        s,
      ))
  )
    return reply(
      'contact',
      'You can reach me directly. Send a short message on WhatsApp or email me below.',
      'تقدر تتواصل معايا مباشرة. ابعتلي رسالة على واتساب أو الإيميل من هنا.',
    )
  const price =
    cost.test(s) || /how much (?:to |for |would |will |do you charge)/.test(s)
  const time = timing.test(s)
  const handoff = offered ? '' : 'contact'
  if (price && time)
    return reply(
      handoff,
      'Cost and timing depend on scope. Send me the first feature you need and your target date.',
      'التكلفة والمدة على حسب المطلوب. ابعتلي أهم ميزة وميعاد التسليم اللي يناسبك.',
    )
  if (time)
    return reply(
      handoff,
      timing.test(last)
        ? 'I can’t commit to a date yet. Which feature needs to ship first?'
        : 'I need to check the integrations before estimating delivery. When do you need the first version?',
      timing.test(last)
        ? 'لسه مقدرش ألتزم بميعاد. إيه أهم ميزة لازم نبدأ بيها؟'
        : 'محتاج أعرف هنربط النظام بإيه قبل ما أحدد المدة. محتاج أول نسخة إمتى؟',
    )
  if (price)
    return reply(
      handoff,
      cost.test(last)
        ? 'I don’t have a fixed quote yet. How many people will use it?'
        : 'Pricing depends on the workload. Send me the expected monthly usage for an estimate.',
      cost.test(last)
        ? 'لسه معنديش سعر ثابت. كام شخص هيستخدم النظام؟'
        : 'السعر بيتحدد حسب حجم الشغل. ابعتلي حجم الاستخدام المتوقع في الشهر عشان أقدّر التكلفة.',
    )
  if (
    /available for (?:work|hire|a project)|when can you start|متاح (?:للشغل|لمشروع)|تبدا امتى/.test(
      s,
    )
  )
    return reply(
      handoff,
      'I’ll need to confirm availability directly. Send me your preferred start date.',
      'محتاج أراجع مواعيدي الأول. ابعتلي تاريخ البداية المناسب ليك.',
    )
  if (
    files.test(s) &&
    (assistant.test(last) ||
      assistant.test(s) ||
      /^(?:pdfs?|بي دي اف)$/.test(s))
  )
    return reply(
      'services/ai-assistants',
      files.test(last)
        ? 'Let’s narrow down the search. What’s one question the assistant should answer?'
        : 'I’d start by checking how to extract the text. Are the files scanned or searchable?',
      files.test(last)
        ? 'خلّينا نحدد المطلوب من البحث. اديني مثال لسؤال المساعد محتاج يجاوب عليه.'
        : 'أول خطوة عندي إني أحدد طريقة استخراج النص. الملفات صور سكان ولا تقدر تبحث جواها؟',
    )
  if (files.test(last) && /scanned|searchable|سكان|صور|قابل[هة] للبحث/.test(s))
    return reply(
      '',
      'I’d test text extraction on a few pages first. What question should I try on them?',
      'هجرّب استخراج النص من كام صفحة الأول. تحب نختبر عليها سؤال إيه؟',
    )
  if (
    (recordings.test(s) || (recordings.test(last) && s.length < 50)) &&
    /egyptian|مصري|فصح[ىي]|ضوضاء|دوش[هة]|noisy/.test(s) &&
    !/project|مشروع/.test(s)
  )
    return reply(
      'services/arabic-speech',
      'I’d test transcription on a sample with typical background noise. How many hours do you record per month?',
      'هبدأ باختبار التفريغ على عيّنة بنفس مستوى الدوشة عندكم. بتسجّلوا كام ساعة في الشهر؟',
    )
  if (/مكالمات|call recordings/.test(s) && !/مشروع|project/.test(s))
    return reply(
      'services/arabic-speech',
      'I can transcribe Arabic calls. What dialect do your callers speak?',
      'أقدر أحوّل المكالمات العربية لنص. المتكلمين بيتكلموا بأنهي لهجة؟',
    )
  if (
    /^(?:cv|resume|your cv|send (?:me )?(?:your )?cv|سي في|السيرة الذاتية|عايز ال ?cv)$/.test(
      s,
    )
  )
    return reply(
      'cv',
      'I’ve listed my experience, projects and certifications in my CV. Open it here.',
      'جمعت خبراتي ومشاريعي وشهاداتي في السي في. افتحه من هنا.',
    )
}
export function unknown(ar: boolean) {
  return pair(
    ar,
    'about',
    'I can’t verify that from my profile. Check my background here.',
    'معنديش معلومة مؤكدة عن النقطة دي. شوف تفاصيل خبرتي هنا.',
  )
}
export function lookup(
  input: string,
  ar: boolean,
  followUp = false,
  context: Context = empty,
): Reply {
  const direct = standardReply(input, ar, followUp, context)
  if (direct) return direct
  const s = normalize(input)
  const answers: [RegExp, string, string, string][] = [
    [
      /cloud (?:architecture|deployment|infrastructure)|استضاف|بني[هة] تحتية|تصميم.*كلاود/,
      'services/cloud-ai',
      'I design cloud infrastructure for AI workloads. Which model or workload do you need to run?',
      'بصمّم بنية سحابية لتشغيل نماذج الذكاء الاصطناعي. عايز تشغّل أنهي نموذج؟',
    ],
    [
      /transcrib|transcription|تفريغ|تحويل.*صوت|مكالمات/,
      'services/arabic-speech',
      'I build transcription systems for Egyptian and standard Arabic. What kind of recordings do you have?',
      'بطوّر أنظمة بتحوّل الكلام المصري والفصحى لنص. عندك تسجيلات من أنهي نوع؟',
    ],
    [
      /^where are you based|location|where do you live|ساكن فين|مكانك فين/,
      'about',
      'I’m based in New Cairo, Egypt. Explore my professional background here.',
      'أنا في القاهرة الجديدة في مصر. شوف تفاصيل خبرتي هنا.',
    ],
    [
      /\b(?:who are you|about you|about mohamed|about yourself|introduce yourself|who is mohamed|your name)\b|مين انت|انت مين|مين محمد|عرفني بنفسك|اسمك|بتعمل ايه/,
      'about',
      'I’m Mohamed Atwan, an AI engineer focused on language, speech and cloud solutions. Explore my background here.',
      'أنا محمد عطوان، مهندس ذكاء اصطناعي متخصص في اللغة والكلام وحلول الكلاود. شوف نبذة عني هنا.',
    ],
    [
      /\b(?:education|university|degree|study|studied)\b|جامع[هة]|دراس|درست/,
      'about',
      'I earned my AI degree at Kafr Elsheikh University. See how I applied it in my graduation project.',
      'اتخرجت من كلية الذكاء الاصطناعي بجامعة كفر الشيخ. شوف تفاصيل دراستي ومشروع تخرجي.',
    ],
    [
      /award|competition|spark|مسابق|انجاز/,
      'about',
      'I led teams to fifth place at MTC-AIC2 and the top eight at Huawei Spark Infinity North Africa. Explore both results here.',
      'قدت فريق للمركز الخامس في مسابقة التعرّف على الكلام العربي، وفريق تاني ضمن أفضل ٨ في هواوي سبارك بشمال أفريقيا. شوف تفاصيل الإنجازين.',
    ],
    [
      /hadith|graduation|تخرج|الحديث|احاديث|qwen/,
      'projects/hadith-ai',
      'I led a team building a Hadith assistant with Qdrant and Qwen. See how we connected retrieval and generation.',
      'قدت فريق بنى مساعد بيسترجع الأحاديث الصحيحة ويشرحها. شوف إزاي ربطنا البحث بتوليد الإجابة.',
    ],
    [
      /certif|شهاد/,
      'certificates',
      'I hold six Huawei certifications in AI and cloud services. View the credentials here.',
      'معايا ست شهادات من هواوي في الذكاء الاصطناعي والكلاود. شوف الشهادات هنا.',
    ],
    [
      /\brag\b|chat\s?bot|\bai agents?\b|بوت واتس|document|assistant|مستند|مساعد|شات بوت|ملفات/,
      'services/ai-assistants',
      'I build assistants that find answers in your documents. What should yours search?',
      'ببني مساعدين بيجاوبوا من مستنداتك. عايز المساعد يدور في أنهي نوع ملفات؟',
    ],
    [
      /speech|\basr\b|mtc|تفريغ|صوت|كلام|لهج/,
      'projects/arabic-asr',
      'I led a team that transcribed Egyptian and formal Arabic in noisy audio. Explore the speech project here.',
      'قدت فريق طوّر نظام بيحوّل الكلام المصري والفصحى لنص حتى مع الدوشة. شوف المشروع هنا.',
    ],
    [
      /service|offer|consult|what can you do|how can you help|تقدر تساعد|خدم|استشار/,
      'services',
      'I build document assistants, Arabic transcription systems and cloud AI solutions. Which fits your project?',
      'ببني مساعدين للمستندات، وبحوّل الكلام العربي لنص، وبصمّم حلول ذكاء اصطناعي على الكلاود. أنهي خدمة تناسب مشروعك؟',
    ],
    [
      /testimonial|recommend|توصي|اراء/,
      'testimonials',
      'I’ve shared feedback from mentors and collaborators. Read their recommendations here.',
      'جمعت آراء ناس اشتغلوا معايا وأشرفوا على شغلي. اقرا توصياتهم هنا.',
    ],
    [
      /blog|article|مقال|مدون/,
      'blog',
      'I write about AI agents, retrieval and Arabic speech. Pick a guide here.',
      'بكتب عن المساعدين الأذكياء والبحث وفهم الكلام العربي. اختار مقال من هنا.',
    ],
    [
      /experience|career|current role|huawei|job|where (?:do|does)|work at|خبرات|خبر[هة]|هواو[ىي]|وظيف|بتشتغل فين|شغال فين/,
      'experience',
      'I work as a ' +
        experience[0].role +
        ' at Huawei Cloud in Egypt. Take a look at my experience.',
      'أنا شغال في هواوي كلاود في مصر وبصمّم حلول سحابية وذكاء اصطناعي قبل البيع. شوف تفاصيل خبرتي.',
    ],
    [
      /project|portfolio|your work|^work$|مشروع|مشاريع|اعمال|شغلك/,
      'projects',
      'I’ve worked on Arabic speech recognition and a Hadith retrieval assistant. Explore either project here.',
      'اشتغلت على التعرّف على الكلام العربي ومساعد لاسترجاع الأحاديث. اختار مشروع وشوف تفاصيله.',
    ],
    [
      /skill|stack|tool|nlp|مهار|ادوات|تقني|تكنولوجي/,
      'skills',
      'I focus on NLP, speech recognition and cloud AI. Browse my tools by category.',
      'بركز على فهم اللغة والتعرّف على الكلام والذكاء الاصطناعي على الكلاود. شوف الأدوات حسب التخصص.',
    ],
    [
      /\bcv\b|resume|سيرتك|السير[هة]|سي في/,
      'cv',
      'I’ve put my experience and qualifications in my CV. Open it here.',
      'هتلاقي خبراتي ومؤهلاتي في السي في. افتحه من هنا.',
    ],
  ]
  const hit = answers.find(([test]) => test.test(s))
  if (hit) {
    if (
      context.recent.some((q) => normalize(q) === s) ||
      context.previousAnswers?.includes(hit[ar ? 3 : 2])
    )
      return pair(
        ar,
        hit[1],
        'Which detail would you like to explore further?',
        'تحب أوضّحلك أنهي نقطة بالتحديد؟',
      )
    return pair(ar, hit[1], hit[2], hit[3])
  }
  const skill = skillGroups
    .flatMap((g) => g.items)
    .find(([name]) => (' ' + s + ' ').includes(' ' + normalize(name) + ' '))
  return skill
    ? pair(
        ar,
        'skills',
        'I list ' + skill[0] + ' in my CV. View my skills here.',
        'أنا كاتب ' + skill[0] + ' ضمن مهاراتي. شوف باقي الأدوات هنا.',
      )
    : unknown(ar)
}
