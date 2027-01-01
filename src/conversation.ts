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

// Public contact details are rendered by the client, never copied from model text.
export function standardReply(
  input: string,
  ar: boolean,
  followUp = false,
): Reply | undefined {
  const s = normalize(input)
  const reply = (target: string, en: string, eg: string) =>
    pair(ar, target, en, eg)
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
  if (
    /\b(?:price|pricing|cost|budget|how much|hourly rate|quote|delivery time|deadline|timeline|how long (?:will|would|does)|availability|available for)\b|بكام|تكلف|ميزاني|سعرك|السعر|اسعار|عرض سعر|متاح|وقت التسليم|هياخد وقت|هتاخد وقت/.test(
      s,
    )
  )
    return reply(
      'contact',
      'I need the scope before I can confirm cost or timing. Send me the desired outcome and deadline by email or WhatsApp.',
      'عشان أحدد التكلفة والمدة محتاج أعرف نطاق الشغل. ابعتلي المطلوب وميعاد التسليم على واتساب أو الإيميل.',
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
export function lookup(input: string, ar: boolean, followUp = false): Reply {
  const direct = standardReply(input, ar, followUp)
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
  if (hit) return pair(ar, hit[1], hit[2], hit[3])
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
