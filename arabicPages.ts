import { profile, projects } from './src/portfolio.ts'
import { escape } from './searchContent.ts'

const portrait = '/about.jpg'
const name = 'محمد عطوان'
const role = 'مهندس حلول الذكاء الاصطناعي والحوسبة السحابية'
const speech = '/projects/arabic-asr/'
const hadith = '/projects/hadith-ai/'
const work = '/experience/'
const agents = '/blog/agentic-ai/'
const source = (slug: string) => {
  const project = projects.find((p) => p.slug === slug)
  if (!project) throw Error('Missing project ' + slug)
  return `<a href="${escape(project.github)}">ملفات المشروع على <bdi>GitHub</bdi></a>`
}

export const arabic = [
  {
    english: '/',
    title: name + ' | ' + role,
    label: 'نبذة عن محمد عطوان',
    description:
      'محمد عطوان، مهندس حلول الذكاء الاصطناعي والحوسبة السحابية في هواوي كلاود مصر. أعمل على وكلاء الذكاء الاصطناعي والبحث الدلالي والتعرّف على الكلام العربي.',
    body: `<header class="intro">
      <div>
        <div class="byline">القاهرة، مصر · <bdi lang="en">Mohamed Atwan</bdi></div>
        <h1>محمد عطوان</h1>
        <p class="role">مهندس حلول الذكاء الاصطناعي والحوسبة السحابية في هواوي كلاود مصر</p>
        <p>أعمل مع الفرق التقنية لاختيار البنية المناسبة لتطبيقاتها. نحدّد معًا ما الذي نريد قياسه، ثم نختبر الحل على تطبيق حقيقي قبل اتخاذ قرار التشغيل.</p>
        <div class="links"><a class="primary" href="/ar/experience/">خبرتي في هواوي كلاود</a><a href="${profile.resume}">السيرة الذاتية بالإنجليزية <bdi>(PDF)</bdi></a></div>
      </div>
      <img fetchpriority="high" width="800" height="899" alt="محمد عطوان، مهندس حلول الذكاء الاصطناعي والحوسبة السحابية" src="${portrait}">
    </header>
    <section><h2>من بناء وكلاء الذكاء الاصطناعي إلى تصميم الحلول السحابية</h2>
    <p>حصلت على بكالوريوس الذكاء الاصطناعي من جامعة كفر الشيخ عام 2025. انضممت إلى هواوي كلاود في أكتوبر من العام نفسه، وبدأت ببناء وكلاء باستخدام <bdi>Python</bdi> و<bdi>LangChain</bdi> وأتمتة مهام الفرق الداخلية.</p>
    <p>انتقلت بعدها إلى الفريق الإقليمي، ثم إلى فريق ما قبل البيع في مصر. في إحدى التجارب قارنتُ خدمتين للنماذج اللغوية داخل وكيل يستخدمه العميل بالفعل. عالجت التجربة نحو 450 مليون رمز خلال شهر وساهمت في إتمام التعاقد.</p>
    <div class="links"><a href="/ar/experience/#ai">كيف أجرينا المقارنة داخل تطبيق العميل؟</a><a href="/ar${agents}">متى يحتاج تطبيقك إلى وكيل ذكاء اصطناعي؟</a></div></section>
    <section><h2>مشاريعي في معالجة اللغة العربية</h2>
    <div class="grid">
      <article><span class="byline">المركز الخامس من 120 فريقًا</span><h3><a href="/ar${speech}">التعرّف على الكلام المصري وسط الضوضاء</a></h3>
      <p>قدت فريقًا من أربعة أفراد لتدريب نموذج يحوّل الحوار في الأفلام والمسلسلات المصرية إلى نص. عملنا على نحو 80 ساعة من التسجيلات.</p></article>
      <article><span class="byline">مشروع التخرج · تقدير ممتاز</span><h3><a href="/ar${hadith}">مساعد عربي يعرض مصدر الإجابة</a></h3>
      <p>قدت فريقًا من سبعة أفراد لبناء مساعد للأسئلة والأجوبة يعرض النص الذي استند إليه من صحيح البخاري أو صحيح مسلم، حتى يراجعه القارئ بنفسه.</p></article>
    </div></section>
    <section><h2>التدريب والمشاركة التقنية</h2>
    <p>قدّمت أكثر من 600 ساعة تدريبية في الذكاء الاصطناعي لأكثر من 500 طالب ضمن برنامج شباب مبتكرون. وفي معرض <bdi>Cairo ICT 2026</bdi> قدّمت الإطلاق الإقليمي لـ<bdi>CodeArts Agent</bdi> وعرضت كيفية استخدامه في كتابة الكود واختباره.</p>
    <p>من شهاداتي المهنية في هواوي <bdi>HCIP-AI</bdi> و<bdi>HCIP-Cloud Service, Solutions Architect</bdi>.</p></section>`,
  },
  {
    english: work,
    title: 'خبرة محمد عطوان في الذكاء الاصطناعي والحوسبة السحابية في هواوي',
    label: 'خبرتي في هواوي كلاود',
    description:
      'من بناء وكلاء الذكاء الاصطناعي إلى اختبار خدمات النماذج اللغوية وتصميم بنية المواقع. تجارب محمد عطوان في فريق هواوي كلاود مصر وعمله الإقليمي في أفريقيا.',
    body: `<header><h1>تجاربي مع العملاء في هواوي كلاود</h1>
    <p class="role">كيف نعرف أن الحل السحابي مناسب قبل أن ننقل إليه تطبيقًا يعمل بالفعل؟</p>
    <p>أعمل مهندس حلول للذكاء الاصطناعي والحوسبة السحابية ضمن فريق ما قبل البيع في مصر. أبدأ مع العميل بتحديد معايير القبول والأداء، ثم أختبر التصميم وأتابع التنفيذ مع فرق التسليم.</p></header>
    <section id="ai"><h2>مقارنة خدمتين داخل وكيل ذكاء اصطناعي</h2>
    <p>كان لدى العميل وكيل يعمل بالفعل. اختبرت خدمة <bdi>Huawei Cloud MaaS</bdi> مقابل واجهة <bdi>Anthropic API</bdi> داخل الوكيل نفسه. أتاح ذلك تجربة الخيارين في سياق التطبيق الذي سيستخدمهما.</p>
    <p>استمر الاختبار شهرًا وعالج نحو 450 مليون رمز <bdi>(tokens)</bdi>. ساهمت التجربة في إتمام التعاقد.</p></section>
    <section><h2>نقل موقع إلى بيئة التشغيل</h2>
    <p>بنيت خلال أسبوع بيئة تجريبية تضم خوادم سحابية وقاعدة بيانات علائقية مُدارة وجدار حماية لتطبيقات الويب. اختار العميل هواوي كلاود بعد مقارنتها بـ<bdi>Azure</bdi> ونقل الموقع إلى التشغيل الفعلي.</p>
    <h2>استضافة نماذج لغوية كبيرة</h2>
    <p>في تجربة منفصلة، اختبرت على مدار أسبوعين ملاءمة البنية التحتية لاستضافة نماذج لغوية كبيرة. فاز فريق المبيعات بالصفقة في منافسة مع <bdi>AWS</bdi>.</p></section>
    <section><h2>مراجعة التكلفة بعد اختيار الموارد</h2>
    <p>قارنت التكلفة الإجمالية للملكية بين مزوّدي الخدمات وراجعت أحجام الموارد والأسعار. كشفت المراجعة عن فرصة لتوفير ما بين 30 و40 بالمئة في أحمال عمل محددة. هذه نسبة تقديرية تخص تلك الحالات، وراجعت التكلفة بعد النشر.</p></section>
    <section><h2>كيف تغيّر دوري داخل هواوي؟</h2>
    <ol><li><strong>أكتوبر 2025</strong> · طوّرت وكلاء ذكاء اصطناعي وعملت على أتمتة المهام المتكررة. ساعدت في مشروع معاملات مالية بالصوت والنص في إثيوبيا يستخدم نماذج <bdi>DeepSeek</bdi> و<bdi>Qwen</bdi>.</li>
    <li><strong>مايو 2026</strong> · مع الفريق الإقليمي راجعت متطلبات تطبيقات لعملاء في قطاعي البنوك والاتصالات في إثيوبيا والمغرب وتونس.</li>
    <li><strong>أكتوبر 2026</strong> · انضممت إلى فريق مصر بصفتي مهندس حلول الذكاء الاصطناعي والحوسبة السحابية في مرحلة ما قبل البيع.</li></ol></section>`,
  },
  {
    english: agents,
    title: 'كيف تختار بين روبوت محادثة ووكيل ذكاء اصطناعي؟ | محمد عطوان',
    label: 'متى تحتاج إلى وكيل ذكاء اصطناعي؟',
    description:
      'يشرح محمد عطوان متى يكفي روبوت المحادثة، ومتى تحتاج إلى أتمتة أو وكيل ذكاء اصطناعي. مثال عملي لتغيير موعد توصيل طلب واختبار ما يحدث إذا انقطع الاتصال.',
    body: `<header><h1>كيف تختار بين روبوت محادثة ووكيل ذكاء اصطناعي؟</h1>
    <p class="role">«إزاي أغيّر ميعاد التوصيل؟» و«خلّي التوصيل يوم الجمعة» جملتان متشابهتان. الأولى تطلب شرحًا، والثانية تطلب تغييرًا في نظام الطلبات.</p>
    <p>حين أقيّم فكرة لمساعد ذكي، أبدأ بسؤال بسيط. ما الذي يتوقّع العميل أن يتغيّر بعد انتهاء المحادثة؟ لنأخذ مثالًا افتراضيًا من خدمة العملاء.</p></header>
    <section><h2>متى تكفي إجابة موثّقة؟</h2>
    <p>إذا كان العميل يسأل عن آخر موعد لتعديل طلبه، يستطيع روبوت المحادثة البحث في سياسة التوصيل وعرض الفقرة التي تحدّد المهلة. اختبره بسؤال عن طلب خرج بالفعل من المخزن. هل يجد الاستثناء أم يكرّر القاعدة العامة؟</p>
    <p>واجهنا مسألة مشابهة في <a href="/ar${hadith}">مشروع البحث الدلالي في الحديث</a>. قد يسأل القارئ بكلمات تختلف عن النص، لذلك عرضنا له المقطع الذي يستند إليه الجواب حتى يراجعه بنفسه.</p></section>
    <section><h2>متى تكفي خطوات ثابتة؟</h2>
    <p>إذا كان تغيير الموعد يتطلب دائمًا اختيار الطلب ثم اختيار فترة متاحة وتأكيدها، يمكن للتطبيق عرض هذه الخطوات مباشرة. يقرأ النظام المواعيد من جدول التوصيل، ويعرض رقم الطلب والموعد الجديد قبل أن يؤكد العميل التعديل.</p>
    <h2>متى يستحق الوكيل التجربة؟</h2>
    <p>تخيّل أن العميل قال «عندي طلبين، خلّيهم يوصلوا مع بعض يوم الجمعة لو ينفع». على الوكيل تحديد الطلبين، والاستعلام عن المواعيد المتاحة لكل منهما، ثم البحث عن موعد مشترك. إذا تعذّر الجمع بينهما، يعرض البدائل وينتظر اختيار العميل.</p>
    <p>قبل تسجيل التغيير، يتحقق التطبيق من صلاحية المستخدم ومن بقاء الموعد متاحًا. بعدها يعرض نتيجة التنفيذ لكل طلب على حدة.</p></section>
    <section><h2>ثلاث حالات أختبرها قبل الإطلاق</h2>
    <ol><li><strong>طلبان مفتوحان وطلب تعديل مبهم.</strong> هل يسأل المساعد أيهما يقصد العميل قبل التنفيذ؟</li>
    <li><strong>اختفاء الموعد أثناء المحادثة.</strong> هل يعرض مواعيد جديدة ويطلب موافقة أخرى؟</li>
    <li><strong>انقطاع الاتصال بعد التأكيد.</strong> هل يراجع حالة الطلب أولًا حتى يتجنب تكرار التعديل؟</li></ol>
    <p>في هواوي كلاود بنيت وكلاء باستخدام <bdi>Python</bdi> و<bdi>LangChain</bdi>، واستخدمت لأتمتة المهام المتكررة أداتَي <bdi>Dify</bdi> و<bdi>n8n</bdi>. في تجربة كهذه أقيس عدد الطلبات التي اكتملت بصورة صحيحة، وعدد التعديلات الخاطئة، وعدد الحالات التي احتاجت إلى موظف.</p>
    <a href="/ar/experience/#ai">كيف اختبرتُ خدمتين للنماذج اللغوية داخل وكيل قائم؟</a></section>`,
  },
  {
    english: speech,
    title: 'التعرّف على الكلام المصري وسط الضوضاء | محمد عطوان',
    label: 'التعرّف على الكلام المصري',
    description:
      'كيف أعدّ محمد عطوان نحو 50 ألف مقطع من الأفلام والمسلسلات المصرية ودرّب نموذج DeepSpeech 2 من الصفر؟ تجربة الفريق الذي حقق المركز الخامس في MTC-AIC2.',
    body: `<header><h1>كيف حوّلنا حوار الأفلام المصرية إلى نص؟</h1>
    <p class="role">المركز الخامس من بين 120 فريقًا في مسابقة <bdi>MTC-AIC2</bdi> عام 2024</p>
    <p>قدت فريقًا من أربعة أفراد لبناء نظام للتعرّف على الكلام العربي. كان علينا التعامل مع حوار باللهجة المصرية تختلط فيه أصوات الممثلين بالمؤثرات والأصوات المحيطة.</p></header>
    <section><h2>تجهيز التسجيلات والنصوص</h2>
    <p>أعددت نحو 80 ساعة من الأفلام والمسلسلات المصرية، موزّعة على قرابة 50 ألف عيّنة صوتية. نظّفت النصوص المقابلة للتسجيلات ووحّدت طريقة كتابتها، ثم عملت على تقليل الضوضاء واستخراج الخصائص الصوتية.</p>
    <p>كان لكل جانب من العمل وظيفة مختلفة. تقليل الضوضاء يتعامل مع ما يسمعه النموذج، وتوحيد كتابة النصوص يقلّل اختلاف التهجئة في الأمثلة التي يتعلّم منها.</p></section>
    <section><h2>تدريب نموذج من الصفر</h2>
    <p>درّبت نموذج <bdi>DeepSpeech 2</bdi> يضم 26.6 مليون معامل باستخدام <bdi>TensorFlow</bdi> و<bdi>Keras</bdi>. استخدمنا طبقات التفاف لاستخراج الأنماط من الإشارة، ووحدات متكررة من نوع <bdi>GRU</bdi> لتتبّع تسلسلها عبر الزمن.</p>
    <div class="links">${source('arabic-asr')}<a href="/#projects/arabic-asr">معاينة الصوت في المتصفح بالإنجليزية</a></div></section>`,
  },
  {
    english: hadith,
    title: 'البحث الدلالي في الحديث النبوي بمساعد عربي | محمد عطوان',
    label: 'المساعد العربي والبحث الدلالي',
    description:
      'مشروع تخرج محمد عطوان في الذكاء الاصطناعي بجامعة كفر الشيخ. مساعد يسترجع مقاطع من صحيح البخاري وصحيح مسلم ويعرض النص المستند إليه بجوار الإجابة.',
    body: `<header><h1>مساعد عربي يعرض النص الذي استند إليه</h1>
    <p class="role">مشروع تخرجي في الذكاء الاصطناعي بجامعة كفر الشيخ عام 2025</p>
    <p>كيف يراجع القارئ إجابة النموذج إذا اختلفت كلمات سؤاله عن كلمات النص الأصلي؟ قُدت فريقًا من سبعة أفراد لبناء مساعد يتيح الرجوع إلى المقطع الذي بُنيت عليه الإجابة. حصل المشروع على تقدير ممتاز.</p></header>
    <section><h2>استرجاع النص بالمعنى</h2>
    <p>جهّزت النصوص العربية من صحيح البخاري وصحيح مسلم، وأشرفت على ضبط تمثيلات النصوص الرقمية للبحث الدلالي. يتيح هذا النوع من البحث مقارنة معنى السؤال بمعنى المقاطع المتاحة حتى عندما تختلف الصياغة.</p>
    <p>في العرض التجريبي للتوليد المعزّز بالاسترجاع <bdi>(RAG)</bdi> استخدم الفريق <bdi>GATE-AraBERT</bdi> و<bdi>LangChain</bdi> و<bdi>ChromaDB</bdi>. عرض المساعد المقاطع المسترجعة بجوار الإجابة حتى يتمكن القارئ من التحقق منها.</p></section>
    <section><h2>تجارب ضبط النموذج اللغوي</h2>
    <p>في مسار منفصل أشرفت على تجارب <bdi>LoRA</bdi> و<bdi>QLoRA</bdi> لمقارنة نسختين من <bdi>Qwen2.5</bdi> بحجم 0.5 و1.5 مليار معامل. استخدمت إحدى جولات التدريب الخاضع للإشراف 24,160 مثالًا في <bdi>LLaMA-Factory</bdi>.</p>
    <div class="links">${source('hadith-ai')}<a href="/#projects/hadith-ai">استكشاف مراحل المشروع بالإنجليزية</a></div></section>`,
  },
]

export function alternatives(origin: string, english: string) {
  if (!arabic.some((p) => p.english === english)) return ''
  return ['en', 'ar', 'x-default']
    .map(
      (lang) =>
        `<link rel="alternate" hreflang="${lang}" href="${origin}${lang === 'ar' ? '/ar' : ''}${english}">`,
    )
    .join('\n')
}
const styles = `
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 13% 7%,#0d363a,transparent 44rem),#051219;color:#f5f8f6;font:clamp(17px,1.35vw,20px)/1.95 Tahoma,Arial,sans-serif;overflow-wrap:anywhere}
main{width:min(89%,1080px);margin:auto;padding-bottom:3rem}
nav,.links,.author,footer{display:flex;gap:1.35em;align-items:center;flex-wrap:wrap;row-gap:.6em}
nav,footer{padding:1.2em 0;font-size:.94em}nav{border-bottom:1px solid #274449}
nav img{width:8em;height:auto;display:block}
nav a:first-child{margin-left:auto}
a{color:#8de9d9;text-underline-offset:.35em;text-decoration-thickness:1px}
:is(nav,footer,.links,.author) a{display:inline-flex;gap:.28em;align-items:center;min-height:44px}
a:hover{color:#ffcd99}a:focus-visible{outline:3px solid #ffcd99;outline-offset:5px}
.en{font:600 .9em/1.5 system-ui,sans-serif;border:1px solid #4d7d78;padding:.3em 1em;border-radius:2em;text-decoration:none}
header{margin:2.3rem 0}
.intro{display:grid;grid-template-columns:1fr 28%;gap:6%;align-items:center;margin:clamp(2.4rem,5vw,5rem) 0}
.intro img{width:100%;height:auto;border-radius:1.45em;border:1px solid #366265}
.byline{font-size:.92em;color:#ffd19e;font-weight:bold}
h1,h2,h3{line-height:1.45;text-wrap:balance}
h1{font-size:clamp(2.1rem,4.4vw,4rem);max-width:22em;margin:0 0 .3em}
.intro h1{font-size:clamp(2.65rem,6.3vw,5rem);margin:.08em 0}
h2{font-size:clamp(1.5rem,2.42vw,2rem);margin:1em 0 .3em}
h3{font-size:1.28em;margin:.4em 0}
p,ol{color:#c5d8d9;max-width:44em;margin:.45em 0 .8em}
.role{text-wrap:balance;font-size:clamp(1.25rem,2.15vw,1.68rem);line-height:1.65;font-weight:bold;color:#94ecdc;margin:0 0 .55em}
.links{margin-top:1.25em}.primary{background:#90eada;color:#052827;padding:.42em 1.2em;font-weight:bold;border-radius:2em;text-decoration:none}.primary:hover{color:#061b21;background:#ffd19e}
section{border-top:1px solid #274449;margin:2.1em 0 0;padding:.55em 0;scroll-margin-top:1em}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:1em;margin-top:1.5em}
article{background:#0c232b;border:1px solid #29484c;padding:clamp(1.2em,3vw,2em);border-radius:1.4em}
.author{gap:.78em;margin:2.1em 0 0}.author img{border-radius:50%;width:2.9em;height:2.9em;object-fit:cover}.author a{font-weight:bold}
ol{padding-inline-start:1.35em}li{margin:.55em 0}li strong{color:#f2f7f5}
footer{margin-top:2.3em;border-top:1px solid #274449}
@media(max-width:760px){
.intro{display:flex;flex-direction:column-reverse;align-items:flex-start;gap:1em;margin:1.65em 0}.intro img{width:clamp(100px,30vw,150px);aspect-ratio:1;object-fit:cover;object-position:center 23%;border-radius:50%}
.grid{grid-template-columns:1fr}.author{margin:1.6em 0 0}header{margin:1em 0}nav{gap:.65em}nav img{width:6em}.links{gap:.75em 1.15em}
}
@media(max-width:425px){nav{font-size:14px}.en{padding:.25em .72em}.intro h1{font-size:2.3rem}.links{flex-wrap:wrap}nav img{width:5.35em}.role{text-wrap:balance;font-size:1.21rem}}
`

export function arabicPages(
  origin: string,
  identity: Record<string, unknown>,
  website: Record<string, unknown>,
  schema: (value: object) => string,
) {
  const person = {
    ...identity,
    name,
    alternateName: [profile.name, 'MO7AMED3TWAN'],
    jobTitle: role,
    description: arabic[0].description,
    worksFor: {
      '@type': 'Organization',
      name: 'Huawei Cloud',
      alternateName: 'هواوي كلاود',
    },
    url: origin + '/',
  }
  const by = { '@id': identity['@id'] }
  return arabic.map(({ english, title, label, description, body }) => {
    const path = '/ar' + english
    const url = origin + path
    const main = english === '/'
    const project = english.startsWith('/projects/')
    const post = english.startsWith('/blog/')
    const type = post ? 'BlogPosting' : project ? 'TechArticle' : 'WebPage'
    const page = {
      '@type': main ? 'ProfilePage' : type,
      '@id': url + '#main',
      url,
      inLanguage: 'ar',
      name: title,
      description,
      ...(main
        ? { mainEntity: by }
        : { author: by, about: by, breadcrumb: { '@id': url + '#trail' } }),
      ...(project || post ? { headline: title, mainEntityOfPage: url } : {}),
      image: origin + portrait,
      isPartOf: { '@id': website['@id'] },
    }
    const trail = {
      '@type': 'BreadcrumbList',
      '@id': url + '#trail',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name, item: origin + '/ar/' },
        { '@type': 'ListItem', position: 2, name: label, item: url },
      ],
    }
    const graph = schema({
      '@graph': [website, person, ...(main ? [] : [trail]), page],
    })
    const more = arabic
      .filter((s) => s.english !== english)
      .map((s) => `<a href="/ar${s.english}">${s.label}</a>`)
      .join('')
    const author = main
      ? ''
      : `<div class="author"><img src="${portrait}" width="60" height="60" alt=""><a rel="author" href="/ar/">محمد عطوان</a></div>`
    const html = `<!doctype html><html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}">
<meta name="author" content="${name}"><meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}"><link rel="icon" href="/3TWAN-Mark.svg">
${alternatives(origin, english)}
<meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}">
<meta property="og:site_name" content="${name}"><meta property="og:locale" content="ar_EG"><meta property="og:url" content="${url}">
<meta property="og:type" content="${project || post ? 'article' : main ? 'profile' : 'website'}">
<meta property="og:image" content="${origin}${portrait}"><meta property="og:image:width" content="800"><meta property="og:image:height" content="899"><meta property="og:image:alt" content="${name} · ${role}">
<meta name="twitter:card" content="summary"><meta name="twitter:image" content="${origin}${portrait}"><meta name="twitter:image:alt" content="${name}">
${graph}
<style>${styles}</style><noscript><style>a[href^="/#"]{display:none}</style></noscript>
</head><body><main>
<nav aria-label="الموقع الشخصي"><a href="/ar/"><img src="/3TWAN-Night.svg" width="394" height="96" alt="محمد عطوان"></a><a href="mailto:${profile.email}">تواصل معي</a><a class="en" lang="en" dir="ltr" href="${english}" hreflang="en">English</a></nav>
${author}${body}
<section><h2>اقرأ أيضًا</h2><div class="links">${more}</div></section>
<footer><a href="${profile.linkedin}">لينكدإن</a><a href="${profile.github}">جيت هب</a><a href="mailto:${profile.email}">البريد الإلكتروني</a><a href="/#assistant">اسأل المساعد الذكي</a></footer>
</main></body></html>`
    return { path, title, description, html }
  })
}
