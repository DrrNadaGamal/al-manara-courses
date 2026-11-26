// Content for Al Manara. Every text is {ar, en}. Names, numbers and reviews are sample content.
export const site = {
  name: { ar: 'المنارة', en: 'Al Manara' },
  tag: { ar: 'منصة تعلّم تُضيء طريقك', en: 'A learning platform that lights your way' },
};

export const categories = [
  { id: 'code', accent: '#FF9A3D', name: { ar: 'البرمجة والتطوير', en: 'Programming' }, desc: { ar: 'من أول سطر كود إلى تطبيق يعمل.', en: 'From your first line of code to a working app.' }, n: 28 },
  { id: 'design', accent: '#FF6B6B', name: { ar: 'التصميم وتجربة المستخدم', en: 'Design and UX' }, desc: { ar: 'واجهات تُحَب وتُباع.', en: 'Interfaces people love and pay for.' }, n: 19 },
  { id: 'marketing', accent: '#F5C451', name: { ar: 'التسويق الرقمي', en: 'Digital Marketing' }, desc: { ar: 'إعلانات ومحتوى وبيانات تقود النمو.', en: 'Ads, content and data that drive growth.' }, n: 22 },
  { id: 'business', accent: '#5EC8B6', name: { ar: 'إدارة الأعمال', en: 'Business' }, desc: { ar: 'قيادة وتخطيط وأرقام بلغة بسيطة.', en: 'Leadership, planning and numbers in plain words.' }, n: 17 },
  { id: 'languages', accent: '#7FB2FF', name: { ar: 'اللغات والترجمة', en: 'Languages' }, desc: { ar: 'تحدّث بثقة في العمل والسفر.', en: 'Speak with confidence at work and abroad.' }, n: 14 },
  { id: 'ai', accent: '#C79BFF', name: { ar: 'الذكاء الاصطناعي', en: 'Artificial Intelligence' }, desc: { ar: 'استخدم الأدوات الجديدة قبل غيرك.', en: 'Use the new tools before everyone else.' }, n: 20 },
];

export const instructors = [
  { id: 'karim', cat: 'code', name: { ar: 'د. كريم الشناوي', en: 'Dr. Karim El-Shennawy' }, role: { ar: 'مهندس برمجيات Full Stack', en: 'Full Stack software engineer' }, bio: { ar: 'يعمل في تطوير المنتجات الرقمية منذ أكثر من 12 عاماً، ويُدرّب الفرق على بناء أنظمة سريعة وقابلة للتوسع.', en: 'Has built digital products for over 12 years and trains teams to ship fast, scalable systems.' }, courses: 6, students: '5,400' },
  { id: 'layla', cat: 'design', name: { ar: 'م. ليلى حمدي', en: 'Layla Hamdy' }, role: { ar: 'مصممة منتجات و UI/UX', en: 'Product and UI/UX designer' }, bio: { ar: 'صمّمت واجهات لتطبيقات مالية وتعليمية، وتؤمن أن التصميم الجيد يُشرح نفسه.', en: 'Designed interfaces for fintech and education apps. Believes good design explains itself.' }, courses: 4, students: '3,900' },
  { id: 'youssef', cat: 'marketing', name: { ar: 'أ. يوسف عزّت', en: 'Youssef Ezzat' }, role: { ar: 'مستشار تسويق ونمو', en: 'Marketing and growth consultant' }, bio: { ar: 'أدار حملات بميزانيات متوسطة وكبيرة، ويُركّز على قياس كل جنيه يُصرف.', en: 'Ran mid and large budget campaigns. Focused on measuring every pound spent.' }, courses: 5, students: '4,700' },
  { id: 'heba', cat: 'ai', name: { ar: 'د. هبة رأفت', en: 'Dr. Heba Raafat' }, role: { ar: 'باحثة في الذكاء الاصطناعي', en: 'AI researcher' }, bio: { ar: 'تُبسّط التعلم الآلي لغير المتخصصين، وتربط كل أداة بمشكلة حقيقية في العمل.', en: 'Makes machine learning simple for non-specialists and ties every tool to a real work problem.' }, courses: 3, students: '2,800' },
  { id: 'mona', cat: 'languages', name: { ar: 'أ. منى فؤاد', en: 'Mona Fouad' }, role: { ar: 'مدرّبة لغة إنجليزية معتمدة', en: 'Certified English trainer' }, bio: { ar: 'تُدرّب على الإنجليزية للعمل والمقابلات، بتمارين قصيرة تناسب يومك.', en: 'Trains English for work and interviews with short exercises that fit your day.' }, courses: 4, students: '3,300' },
  { id: 'omar', cat: 'business', name: { ar: 'أ. عمر سالم', en: 'Omar Salem' }, role: { ar: 'مدير عمليات ومدرّب قيادة', en: 'Operations lead and leadership coach' }, bio: { ar: 'قاد فرقاً من 5 إلى 80 شخصاً، ويُعلّم أدوات إدارة بسيطة تعمل من أول أسبوع.', en: 'Led teams from 5 to 80 people and teaches simple management tools that work from week one.' }, courses: 3, students: '2,100' },
];

const lv = { beginner: { ar: 'مبتدئ', en: 'Beginner' }, mid: { ar: 'متوسط', en: 'Intermediate' }, adv: { ar: 'متقدم', en: 'Advanced' } };
export const levels = lv;

export const courses = [
  { slug: 'fullstack-laravel-vue', cat: 'code', level: 'mid', price: 1490, was: 2200, hours: 64, lessons: 212, students: 3120, rating: 4.9, inst: 'karim', badge: 'best',
    title: { ar: 'دبلومة تطوير المواقع الشاملة بـ Laravel و Vue.js', en: 'Full Stack Web Diploma with Laravel and Vue.js' },
    desc: { ar: 'ابنِ منصة كاملة من قاعدة البيانات حتى الواجهة، وانشرها على سيرفر حقيقي.', en: 'Build a complete platform from database to interface and deploy it to a real server.' },
    learn: { ar: ['تصميم قاعدة بيانات وعلاقات سليمة', 'بناء API آمن بـ Laravel', 'واجهات تفاعلية بـ Vue.js', 'النشر والمراقبة على سيرفر حقيقي'], en: ['Design a sound database and relations', 'Build a secure API with Laravel', 'Interactive interfaces with Vue.js', 'Deploy and monitor on a real server'] },
    mods: { ar: [['أساسيات PHP والويب', 18], ['Laravel من الصفر', 52], ['Vue.js والواجهات', 60], ['مشروع التخرج والنشر', 24]], en: [['PHP and web basics', 18], ['Laravel from scratch', 52], ['Vue.js and interfaces', 60], ['Capstone and deployment', 24]] } },
  { slug: 'python-zero-to-hero', cat: 'code', level: 'beginner', price: 0, hours: 22, lessons: 96, students: 8450, rating: 4.8, inst: 'karim', badge: 'free',
    title: { ar: 'بايثون من الصفر: أول خطوة في البرمجة', en: 'Python from Zero: Your First Step into Code' },
    desc: { ar: 'كورس مجاني بتمارين يومية قصيرة، تنتهي بأداة صغيرة تبنيها بنفسك.', en: 'A free course with short daily exercises that ends with a small tool you build yourself.' },
    learn: { ar: ['المتغيرات والشروط والحلقات', 'التعامل مع الملفات والبيانات', 'كتابة دوال نظيفة', 'بناء مشروع صغير كامل'], en: ['Variables, conditions and loops', 'Working with files and data', 'Writing clean functions', 'Building a complete small project'] },
    mods: { ar: [['البداية والمفاهيم', 20], ['التحكم في التدفق', 26], ['الدوال والملفات', 30], ['مشروع الختام', 20]], en: [['Getting started', 20], ['Control flow', 26], ['Functions and files', 30], ['Final project', 20]] } },
  { slug: 'ui-ux-from-research-to-figma', cat: 'design', level: 'beginner', price: 1190, was: 1600, hours: 38, lessons: 134, students: 2760, rating: 4.9, inst: 'layla', badge: 'new',
    title: { ar: 'UI/UX من البحث إلى Figma', en: 'UI/UX from Research to Figma' },
    desc: { ar: 'تعلّم رحلة المنتج كاملة: بحث، هيكلة، تصميم، ثم اختبار مع مستخدمين.', en: 'Learn the whole product journey: research, structure, design, then testing with users.' },
    learn: { ar: ['بحث المستخدمين وبناء Personas', 'هيكلة التطبيق وتدفقات الشاشات', 'نظام تصميم قابل لإعادة الاستخدام', 'اختبار قابلية الاستخدام'], en: ['User research and personas', 'App structure and screen flows', 'A reusable design system', 'Usability testing'] },
    mods: { ar: [['مبادئ التصميم', 24], ['البحث والهيكلة', 34], ['Figma باحتراف', 52], ['ملف أعمال جاهز', 24]], en: [['Design principles', 24], ['Research and structure', 34], ['Figma in depth', 52], ['A portfolio-ready case study', 24]] } },
  { slug: 'brand-identity-studio', cat: 'design', level: 'adv', price: 1390, hours: 30, lessons: 88, students: 1240, rating: 4.7, inst: 'layla', badge: '',
    title: { ar: 'استوديو الهوية البصرية للعلامات التجارية', en: 'Brand Identity Studio' },
    desc: { ar: 'من الفكرة إلى دليل هوية كامل يقدّمه المصمم بثقة للعميل.', en: 'From idea to a full identity guide a designer can present to a client with confidence.' },
    learn: { ar: ['صياغة قصة العلامة', 'الشعار والألوان والخطوط', 'تطبيقات الهوية', 'عرض المشروع على العميل'], en: ['Shaping the brand story', 'Logo, color and type', 'Identity applications', 'Presenting to the client'] },
    mods: { ar: [['الاستراتيجية', 18], ['الشعار', 26], ['النظام البصري', 28], ['التسليم والعرض', 16]], en: [['Strategy', 18], ['The logo', 26], ['Visual system', 28], ['Delivery and pitch', 16]] } },
  { slug: 'performance-marketing', cat: 'marketing', level: 'mid', price: 1290, was: 1750, hours: 42, lessons: 150, students: 2980, rating: 4.8, inst: 'youssef', badge: 'best',
    title: { ar: 'التسويق بالأداء: إعلانات تُحقق عائداً', en: 'Performance Marketing: Ads That Pay Back' },
    desc: { ar: 'تعلّم Meta و Google Ads وقياس العائد، بحملات تطبيقية بميزانية صغيرة.', en: 'Learn Meta and Google Ads and measure return, with hands-on campaigns on a small budget.' },
    learn: { ar: ['هيكلة حساب إعلاني سليم', 'كتابة إعلان يُقنع', 'تتبّع التحويلات بـ Analytics', 'تحسين الحملة بالأرقام'], en: ['Structure a healthy ad account', 'Write an ad that persuades', 'Track conversions with Analytics', 'Optimize campaigns with numbers'] },
    mods: { ar: [['أساس التسويق', 22], ['Meta Ads', 44], ['Google Ads', 50], ['القياس والتقارير', 34]], en: [['Marketing basics', 22], ['Meta Ads', 44], ['Google Ads', 50], ['Measurement and reports', 34]] } },
  { slug: 'content-that-sells', cat: 'marketing', level: 'beginner', price: 0, hours: 14, lessons: 58, students: 6120, rating: 4.7, inst: 'youssef', badge: 'free',
    title: { ar: 'محتوى يبيع: أساسيات الكتابة التسويقية', en: 'Content That Sells: Copywriting Basics' },
    desc: { ar: 'كورس مجاني يعلّمك صياغة العناوين والعروض ورسائل البريد.', en: 'A free course on writing headlines, offers and emails.' },
    learn: { ar: ['فهم العميل ورغباته', 'عناوين لا تُتجاهل', 'هيكل الصفحة التسويقية', 'رسائل بريد تُفتح وتُقرأ'], en: ['Understand the customer', 'Headlines people read', 'Structure of a sales page', 'Emails that get opened'] },
    mods: { ar: [['العميل أولاً', 12], ['العناوين والعروض', 16], ['الصفحات', 16], ['البريد', 14]], en: [['Customer first', 12], ['Headlines and offers', 16], ['Pages', 16], ['Email', 14]] } },
  { slug: 'lead-your-team', cat: 'business', level: 'mid', price: 990, hours: 26, lessons: 72, students: 1860, rating: 4.8, inst: 'omar', badge: '',
    title: { ar: 'قيادة الفريق من أول يوم', en: 'Lead Your Team from Day One' },
    desc: { ar: 'أدوات عملية للاجتماعات والتفويض والتغذية الراجعة، بلا نظريات ثقيلة.', en: 'Practical tools for meetings, delegation and feedback, without heavy theory.' },
    learn: { ar: ['وضع أهداف واضحة للفريق', 'تفويض المهام بثقة', 'تغذية راجعة تبني ولا تهدم', 'اجتماعات أقصر وأنفع'], en: ['Set clear team goals', 'Delegate with confidence', 'Feedback that builds', 'Shorter, better meetings'] },
    mods: { ar: [['دور القائد', 14], ['الأهداف والمتابعة', 20], ['التواصل', 22], ['حالات عملية', 16]], en: [['The leader role', 14], ['Goals and follow-up', 20], ['Communication', 22], ['Case studies', 16]] } },
  { slug: 'business-english', cat: 'languages', level: 'mid', price: 790, hours: 32, lessons: 110, students: 3540, rating: 4.8, inst: 'mona', badge: 'new',
    title: { ar: 'الإنجليزية للعمل والمقابلات', en: 'Business English and Interviews' },
    desc: { ar: 'مفردات وجمل جاهزة للاجتماعات والإيميلات ومقابلات العمل بالإنجليزية.', en: 'Vocabulary and ready phrases for meetings, emails and job interviews in English.' },
    learn: { ar: ['كتابة إيميلات احترافية', 'الكلام في الاجتماعات', 'الإجابة عن أسئلة المقابلة', 'نطق أوضح وثقة أكبر'], en: ['Write professional emails', 'Speak up in meetings', 'Answer interview questions', 'Clearer speech, more confidence'] },
    mods: { ar: [['الأساسيات', 24], ['الكتابة', 30], ['المحادثة', 34], ['المقابلات', 22]], en: [['Foundations', 24], ['Writing', 30], ['Speaking', 34], ['Interviews', 22]] } },
  { slug: 'ai-for-work', cat: 'ai', level: 'beginner', price: 1090, was: 1500, hours: 24, lessons: 80, students: 4210, rating: 4.9, inst: 'heba', badge: 'new',
    title: { ar: 'الذكاء الاصطناعي في العمل اليومي', en: 'AI for Everyday Work' },
    desc: { ar: 'استخدم أدوات الذكاء الاصطناعي لتختصر ساعات من عملك، بأمان ودون خبرة تقنية.', en: 'Use AI tools to save hours of work, safely and with no technical background.' },
    learn: { ar: ['كتابة أوامر تعطي نتائج دقيقة', 'أتمتة المهام المتكررة', 'تحليل البيانات بسرعة', 'حدود الأدوات وأمان المعلومات'], en: ['Write prompts that give precise results', 'Automate repeated tasks', 'Analyze data fast', 'Tool limits and data safety'] },
    mods: { ar: [['فهم الأدوات', 14], ['الأوامر الفعّالة', 22], ['الأتمتة', 26], ['مشروع تطبيقي', 18]], en: [['Understanding the tools', 14], ['Effective prompts', 22], ['Automation', 26], ['Applied project', 18]] } },
];

export const paths = [
  { id: 'web', cat: 'code', title: { ar: 'مطوّر ويب محترف', en: 'Professional Web Developer' }, desc: { ar: 'ثلاث محطات من الصفر حتى أول وظيفة أو عميل.', en: 'Three stops from zero to your first job or client.' }, steps: ['python-zero-to-hero', 'fullstack-laravel-vue', 'ui-ux-from-research-to-figma'] },
  { id: 'growth', cat: 'marketing', title: { ar: 'مسوّق نمو', en: 'Growth Marketer' }, desc: { ar: 'من كتابة المحتوى إلى إدارة حملات بميزانية.', en: 'From writing copy to running budgeted campaigns.' }, steps: ['content-that-sells', 'performance-marketing', 'ai-for-work'] },
  { id: 'lead', cat: 'business', title: { ar: 'قائد فريق عصري', en: 'Modern Team Lead' }, desc: { ar: 'مهارات قيادة وتواصل بالإنجليزية وأدوات حديثة.', en: 'Leadership skills, English communication and modern tools.' }, steps: ['business-english', 'lead-your-team', 'ai-for-work'] },
];

export const posts = [
  { slug: 'how-to-study-after-work', date: '2026-10-12', min: 5, cat: 'tips', title: { ar: 'كيف تذاكر بعد الشغل دون أن تحترق', en: 'How to Study After Work Without Burning Out' },
    excerpt: { ar: 'خطة 40 دقيقة يومياً تكفي لإنهاء كورس في ثلاثة أشهر.', en: 'A 40 minute daily plan is enough to finish a course in three months.' },
    body: { ar: ['أكبر خطأ نقع فيه هو انتظار يوم فارغ للتعلم. هذا اليوم لا يأتي. الأفضل أن تحجز 40 دقيقة ثابتة في نفس الوقت كل يوم.', 'قسّم الكورس إلى دروس قصيرة، واكتب بعد كل درس جملة واحدة: ماذا سأفعل بهذه المعلومة غداً؟ هذه الجملة تحوّل المشاهدة إلى مهارة.', 'وفي نهاية كل أسبوع خصّص ساعة للتطبيق فقط. لا مشاهدة جديدة، فقط ما بنيته بيدك.'], en: ['The biggest mistake is waiting for an empty day to learn. That day never comes. Book a fixed 40 minutes at the same time every day instead.', 'Split the course into short lessons. After each one, write a single sentence: what will I do with this tomorrow? That sentence turns watching into skill.', 'At the end of each week, give one hour to practice only. No new videos, just what you built with your own hands.'] } },
  { slug: 'first-portfolio-project', date: '2026-10-28', min: 6, cat: 'career', title: { ar: 'أول مشروع في ملف أعمالك: ماذا تبني؟', en: 'Your First Portfolio Project: What to Build' },
    excerpt: { ar: 'مشروع واحد يحل مشكلة حقيقية أفضل من خمسة نسخ من دروس.', en: 'One project that solves a real problem beats five copies of tutorials.' },
    body: { ar: ['العميل لا يهتم بعدد الكورسات التي أنهيتها. يهتم بسؤال واحد: هل تستطيع حل مشكلتي؟', 'اختر مشكلة صغيرة حولك: متجر صديق، عيادة، جمعية. ابنِ لها حلاً واكتب كيف فكّرت خطوة بخطوة.', 'ثم اعرض النتيجة بصور واضحة وقصة قصيرة: المشكلة، الحل، الأثر. هذا ما يُقنع.'], en: ['Clients do not care how many courses you finished. They care about one question: can you solve my problem?', 'Pick a small problem near you: a friend\'s shop, a clinic, a charity. Build a solution and write how you thought it through, step by step.', 'Then show the result with clear images and a short story: the problem, the fix, the effect. That is what convinces.'] } },
  { slug: 'prompts-that-work', date: '2026-11-09', min: 4, cat: 'ai', title: { ar: 'أوامر الذكاء الاصطناعي: ثلاث قواعد تغيّر النتيجة', en: 'AI Prompts: Three Rules That Change the Result' },
    excerpt: { ar: 'حدّد الدور والهدف والشكل، وستحصل على إجابات أدق.', en: 'Set the role, the goal and the format, and you get sharper answers.' },
    body: { ar: ['الأمر العام يعطي إجابة عامة. ابدأ بتحديد الدور: تصرّف كمحاسب أو كمحرر أو كمدرّب.', 'ثم اشرح الهدف بجملة واحدة، وأخيراً حدّد الشكل: جدول، نقاط، أو رسالة من ثلاث فقرات.', 'جرّب، ثم عدّل الأمر بدل أن تبدأ من جديد. التحسين التدريجي هو السر.'], en: ['A general prompt gets a general answer. Start by naming the role: act as an accountant, an editor or a coach.', 'Then state the goal in one sentence and finally set the format: a table, bullet points or a three paragraph message.', 'Try it, then edit the prompt instead of starting over. Gradual improvement is the secret.'] } },
];

export const testimonials = [
  { name: { ar: 'سارة محمود', en: 'Sara Mahmoud' }, role: { ar: 'مصممة واجهات', en: 'UI designer' }, text: { ar: 'أنهيت كورس UI/UX وبنيت أول ملف أعمال لي في ستة أسابيع. أخذت أول عميل بعد شهر.', en: 'I finished the UI/UX course and built my first portfolio in six weeks. I landed my first client a month later.' } },
  { name: { ar: 'أحمد وليد', en: 'Ahmed Walid' }, role: { ar: 'مطوّر ويب', en: 'Web developer' }, text: { ar: 'الشرح مباشر والمشاريع حقيقية. أول مرة أفهم الـ API فعلاً وليس حفظاً.', en: 'The teaching is direct and the projects are real. First time I truly understood APIs instead of memorizing.' } },
  { name: { ar: 'نور الهدى', en: 'Nour El-Hoda' }, role: { ar: 'مسؤولة تسويق', en: 'Marketing lead' }, text: { ar: 'خفّضت تكلفة العميل في حملاتنا بنحو الثلث بعد تطبيق ما تعلمته في التسويق بالأداء.', en: 'We cut our cost per lead by about a third after applying what I learned in Performance Marketing.' } },
];

export const faqs = [
  { q: { ar: 'هل الشهادات معتمدة؟', en: 'Are the certificates accredited?' }, a: { ar: 'تحصل على شهادة إتمام رقمية بعد إنهاء الكورس واجتياز الاختبار النهائي، ويمكن التحقق منها برابط فريد.', en: 'You get a digital completion certificate after finishing the course and passing the final test. It can be verified with a unique link.' } },
  { q: { ar: 'هل أحتاج خبرة سابقة؟', en: 'Do I need prior experience?' }, a: { ar: 'لا. كل كورس مكتوب عليه مستواه بوضوح، وكورسات المبتدئين تبدأ من الصفر.', en: 'No. Each course shows its level clearly and beginner courses start from zero.' } },
  { q: { ar: 'هل أستطيع التعلم من الموبايل؟', en: 'Can I learn on my phone?' }, a: { ar: 'نعم. المنصة تعمل على كل الأجهزة، ويمكنك تحميل الدروس والمشاهدة دون إنترنت.', en: 'Yes. The platform works on every device, and you can download lessons to watch offline.' } },
  { q: { ar: 'ماذا لو لم يناسبني الكورس؟', en: 'What if the course is not for me?' }, a: { ar: 'لديك 14 يوماً لاسترداد المبلغ كاملاً دون أسئلة.', en: 'You have 14 days to get a full refund, no questions asked.' } },
  { q: { ar: 'كيف أدفع؟', en: 'How do I pay?' }, a: { ar: 'بالبطاقات البنكية أو المحافظ الإلكترونية أو فوري. ويوجد تقسيط على الدبلومات.', en: 'By bank card, mobile wallet or Fawry. Installments are available on diplomas.' } },
  { q: { ar: 'هل توجد جلسات مباشرة؟', en: 'Are there live sessions?' }, a: { ar: 'نعم، جلسة مباشرة شهرية مع كل مدرب للإجابة عن أسئلتك ومراجعة مشاريعك.', en: 'Yes, a monthly live session with each instructor to answer questions and review your projects.' } },
];

export const skillWords = {
  ar: ['Python', 'Figma', 'Laravel', 'SEO', 'الهوية البصرية', 'Vue.js', 'التحليلات', 'Prompting', 'القيادة', 'الإنجليزية', 'UX', 'Meta Ads', 'API', 'الكتابة', 'الأتمتة', 'التفاوض', 'قواعد البيانات', 'العروض', 'Analytics', 'التصميم'],
  en: ['Python', 'Figma', 'Laravel', 'SEO', 'Branding', 'Vue.js', 'Analytics', 'Prompting', 'Leadership', 'English', 'UX', 'Meta Ads', 'API', 'Copywriting', 'Automation', 'Negotiation', 'Databases', 'Pitching', 'Data', 'Design'],
};
