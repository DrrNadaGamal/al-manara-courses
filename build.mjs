import fs from 'node:fs';
import path from 'node:path';
import { site, categories, instructors, levels, courses, paths, posts, testimonials, faqs, skillWords } from './data.mjs';

const OUT = 'public';
const T = (o, l) => o[l];
const catOf = (id) => categories.find((c) => c.id === id);
const instOf = (id) => instructors.find((i) => i.id === id);
const courseOf = (s) => courses.find((c) => c.slug === s);

const icons = {
  code: 'M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14',
  design: 'M4 20h4L18 10l-4-4L4 16v4zM13 7l4 4',
  marketing: 'M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM15 9a4 4 0 010 6M18 6.5a8 8 0 010 11',
  business: 'M3 8h18v11H3zM8 8V5h8v3M3 13h18',
  languages: 'M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M12 5c0 4-3 7-7 8M13 21l4-10 4 10M14.5 17.5h5',
  ai: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 3v4M17 5h4',
  star: 'M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z',
  clock: 'M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v4l3 2',
  play: 'M8 5l11 7-11 7z',
  users: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 19c0-3 3-5 6-5s6 2 6 5M16 5a3 3 0 010 6M18 14c2 .6 3 2.2 3 5',
  check: 'M5 12l4 4 10-10',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4',
  cert: 'M5 4h14v11H5zM9 15l-1 5 4-2 4 2-1-5M8 8h8M8 11h5',
  live: 'M4 7h11v10H4zM15 11l5-3v8l-5-3',
  mobile: 'M8 3h8v18H8zM11 18h2',
  shield: 'M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
  pin: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z',
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[n]}"/></svg>`;

const ui = {
  home: { ar: 'الرئيسية', en: 'Home' }, courses: { ar: 'الكورسات', en: 'Courses' }, paths: { ar: 'المسارات', en: 'Paths' },
  instructors: { ar: 'المدربون', en: 'Instructors' }, blog: { ar: 'المدونة', en: 'Blog' }, about: { ar: 'من نحن', en: 'About' }, contact: { ar: 'اتصل بنا', en: 'Contact' },
  login: { ar: 'تسجيل الدخول', en: 'Log in' }, start: { ar: 'ابدأ مجاناً', en: 'Start free' },
  free: { ar: 'مجاني', en: 'Free' }, hours: { ar: 'ساعة', en: 'hrs' }, lessons: { ar: 'درس', en: 'lessons' }, students: { ar: 'طالب', en: 'students' },
  egp: { ar: 'ج.م', en: 'EGP' }, viewAll: { ar: 'عرض كل الكورسات', en: 'Browse all courses' }, view: { ar: 'التفاصيل', en: 'Details' },
  enroll: { ar: 'سجّل في الكورس', en: 'Enroll now' }, skipMain: { ar: 'انتقل للمحتوى', en: 'Skip to content' },
  best: { ar: 'الأكثر مبيعاً', en: 'Best seller' }, newb: { ar: 'جديد', en: 'New' },
  lang: { ar: 'English', en: 'العربية' }, read: { ar: 'اقرأ المقال', en: 'Read article' }, min: { ar: 'دقائق قراءة', en: 'min read' },
};
const price = (c, l) => (c.price === 0 ? T(ui.free, l) : l === 'ar' ? `${c.price.toLocaleString('en-US')} ${ui.egp.ar}` : `${ui.egp.en} ${c.price.toLocaleString('en-US')}`);
const fmtDate = (d, l) => new Date(d).toLocaleDateString(l === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

const initials = (n, l) => {
  if (l === 'ar') return n.replace(/^(د\.|م\.|أ\.)\s*/, '').trim().charAt(0);
  return n.replace(/^Dr\.\s*/, '').split(' ').slice(0, 2).map((w) => w[0]).join('');
};
const avatar = (i, l, size = '') => `<span class="avatar ${size}" style="--ac:${catOf(i.cat).accent}">${initials(T(i.name, l), l)}</span>`;

function art(c) {
  const a = catOf(c.cat).accent;
  const id = 'g' + c.slug.length + c.hours;
  return `<svg class="art" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><radialGradient id="${id}" cx="50%" cy="100%" r="90%"><stop offset="0" stop-color="${a}" stop-opacity=".55"/><stop offset=".6" stop-color="${a}" stop-opacity=".06"/><stop offset="1" stop-color="#0B1426" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="240" fill="#0E1A31"/><rect width="400" height="240" fill="url(#${id})"/>
<g fill="${a}" opacity=".16"><path d="M200 240 L40 0 H110Z"/><path d="M200 240 L250 0 H360Z" opacity=".7"/></g>
<g stroke="${a}" stroke-opacity=".28" fill="none"><circle cx="200" cy="240" r="90"/><circle cx="200" cy="240" r="150"/><circle cx="200" cy="240" r="210"/></g>
<g transform="translate(148 52) scale(4.3)" color="#FFF3DE" opacity=".95">${`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[c.cat]}"/></svg>`}</g></svg>`;
}

const stars = (r) => `<span class="rate">${ic('star')}<b>${r}</b></span>`;

function courseCard(c, l, P) {
  const cat = catOf(c.cat), i = instOf(c.inst);
  const badge = c.badge === 'best' ? `<span class="badge hot">${T(ui.best, l)}</span>` : c.badge === 'new' ? `<span class="badge">${T(ui.newb, l)}</span>` : c.badge === 'free' ? `<span class="badge ok">${T(ui.free, l)}</span>` : '';
  return `<article class="ccard reveal" data-cat="${c.cat}" data-level="${c.level}" data-free="${c.price === 0 ? 1 : 0}" data-title="${(T(c.title, 'ar') + ' ' + T(c.title, 'en') + ' ' + T(c.desc, l)).toLowerCase()}" style="--ac:${cat.accent}">
<a class="ccard-art" href="${P}/courses/${c.slug}/" tabindex="-1" aria-hidden="true">${art(c)}${badge}</a>
<div class="ccard-body">
<div class="ccard-top"><span class="chip">${T(cat.name, l)}</span><span class="lvl">${T(levels[c.level], l)}</span></div>
<h3><a href="${P}/courses/${c.slug}/">${T(c.title, l)}</a></h3>
<p class="by">${avatar(i, l, 'sm')}<span>${T(i.name, l)}</span></p>
<div class="meta"><span>${ic('clock')}${c.hours} ${T(ui.hours, l)}</span><span>${ic('play')}${c.lessons} ${T(ui.lessons, l)}</span>${stars(c.rating)}</div>
<div class="ccard-foot"><span class="price ${c.price === 0 ? 'free' : ''}">${price(c, l)}${c.was ? `<s>${l === 'ar' ? c.was.toLocaleString('en-US') : c.was.toLocaleString('en-US')}</s>` : ''}</span><a class="link-arrow" href="${P}/courses/${c.slug}/">${T(ui.view, l)}${ic('arrow')}</a></div>
</div></article>`;
}

const lighthouse = `<svg class="lh" viewBox="0 0 200 380" aria-hidden="true">
<defs>
<linearGradient id="tw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3DE"/><stop offset=".2" stop-color="#FFF3DE"/><stop offset=".2" stop-color="#FF8A2B"/><stop offset=".42" stop-color="#FF8A2B"/><stop offset=".42" stop-color="#FFF3DE"/><stop offset=".62" stop-color="#FFF3DE"/><stop offset=".62" stop-color="#FF8A2B"/><stop offset=".82" stop-color="#FF8A2B"/><stop offset=".82" stop-color="#FFF3DE"/><stop offset="1" stop-color="#FFF3DE"/></linearGradient>
<linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FF7A1A"/><stop offset="1" stop-color="#FFD27A"/></linearGradient>
<radialGradient id="lamp"><stop offset="0" stop-color="#FFF6D6"/><stop offset="1" stop-color="#FFB23E"/></radialGradient>
</defs>
<path d="M10 380 C30 345 60 338 100 338 C140 338 170 345 190 380Z" fill="#162645"/>
<path d="M72 340 L128 340 L116 140 L84 140Z" fill="url(#tw)"/>
<path d="M72 340 L128 340 L124 270 L76 270Z" fill="#000" opacity=".08"/>
<rect x="76" y="128" width="48" height="14" rx="3" fill="#2B3A5C"/><rect x="70" y="140" width="60" height="6" rx="3" fill="#3A4C74"/>
<rect x="86" y="92" width="28" height="36" rx="4" fill="url(#lamp)"/><path d="M92 92v36M100 92v36M108 92v36" stroke="#2B3A5C" stroke-width="2"/>
<path d="M80 92 L120 92 L100 68Z" fill="#2B3A5C"/>
<g class="flame"><path d="M100 66 C92 56 92 46 100 36 C108 46 108 56 100 66Z" fill="url(#fl)"/></g>
<path d="M100 36 C88 22 70 22 58 28 L58 4 C72 0 90 4 100 16 C110 4 128 0 142 4 L142 28 C130 22 112 22 100 36Z" fill="url(#fl)" opacity=".95" transform="translate(0 -2)"/>
<rect x="84" y="196" width="32" height="40" rx="16" fill="#0E1A31" opacity=".0"/>
</svg>`;

function head(l, title, desc, alt, extra = '') {
  const dir = l === 'ar' ? 'rtl' : 'ltr';
  return `<!DOCTYPE html>
<html lang="${l}" dir="${dir}">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | ${T(site.name, l)}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0B1426">
<link rel="icon" href="/assets/mark.png">
<link rel="alternate" hreflang="${l === 'ar' ? 'en' : 'ar'}" href="${alt}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=El+Messiri:wght@500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<script>document.documentElement.classList.add("js")</script>
<link rel="stylesheet" href="/assets/style.css">
${extra}
</head>`;
}

function header(l, P, cur, altUrl) {
  const nav = [['', 'home'], ['/courses/', 'courses'], ['/paths/', 'paths'], ['/instructors/', 'instructors'], ['/blog/', 'blog'], ['/about/', 'about'], ['/contact/', 'contact']];
  return `<a class="skip" href="#main">${T(ui.skipMain, l)}</a>
<div class="beam-progress" id="beamProgress"><i></i></div>
<header class="site-header" id="siteHeader"><div class="wrap bar">
<a class="brand" href="${P || '/'}/"><span class="brand-mark"><img src="/assets/mark.png" alt="" width="26" height="44"></span><span class="brand-name">${T(site.name, l)}</span></a>
<nav class="nav" id="nav" aria-label="main">${nav.map(([h, k]) => `<a href="${P}${h || '/'}" class="${cur === k ? 'on' : ''}">${T(ui[k], l)}</a>`).join('')}
<div class="nav-m"><a class="btn ghost" href="${P}/login/">${T(ui.login, l)}</a><a class="btn" href="${P}/courses/?free=1">${T(ui.start, l)}</a></div></nav>
<div class="bar-end"><a class="lang" href="${altUrl}" hreflang="${l === 'ar' ? 'en' : 'ar'}">${T(ui.lang, l)}</a><a class="btn ghost hide-s" href="${P}/login/">${T(ui.login, l)}</a><a class="btn hide-s" href="${P}/courses/?free=1">${T(ui.start, l)}</a>
<button class="burger" id="burger" aria-label="menu" aria-expanded="false"><i></i><i></i><i></i></button></div>
</div></header>`;
}

function footer(l, P) {
  const nl = l === 'ar';
  return `<footer class="site-footer"><div class="horizon" aria-hidden="true"><svg viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0 60V40c120-14 240-14 360 0s240 14 360 0 240-14 360 0 240 14 360 0V60z" fill="#0A1222"/></svg></div>
<div class="wrap fgrid">
<div class="fbrand"><a class="brand" href="${P || '/'}/"><span class="brand-mark"><img src="/assets/mark.png" alt="" width="26" height="44"></span><span class="brand-name">${T(site.name, l)}</span></a>
<p>${nl ? 'نُضيء الطريق لمن يريد أن يتعلم مهارة ويغيّر مساره. كورسات عملية بمدربين يعملون في السوق.' : 'We light the way for anyone ready to learn a skill and change direction. Practical courses by instructors who work in the field.'}</p>
<form class="nl" data-demo-form><label class="sr" for="nlm">Email</label><input id="nlm" type="email" required placeholder="${nl ? 'بريدك الإلكتروني' : 'Your email'}"><button class="btn" type="submit">${nl ? 'اشترك' : 'Subscribe'}</button><p class="ok-msg" hidden>${nl ? 'تم الاشتراك. شكراً لك.' : 'Subscribed. Thank you.'}</p></form></div>
<div><h4>${nl ? 'تعلّم' : 'Learn'}</h4><ul>${categories.slice(0, 6).map((c) => `<li><a href="${P}/courses/?cat=${c.id}">${T(c.name, l)}</a></li>`).join('')}</ul></div>
<div><h4>${nl ? 'المنصة' : 'Platform'}</h4><ul><li><a href="${P}/paths/">${T(ui.paths, l)}</a></li><li><a href="${P}/instructors/">${T(ui.instructors, l)}</a></li><li><a href="${P}/blog/">${T(ui.blog, l)}</a></li><li><a href="${P}/about/">${T(ui.about, l)}</a></li><li><a href="${P}/contact/">${T(ui.contact, l)}</a></li></ul></div>
<div><h4>${T(ui.contact, l)}</h4><ul class="clist"><li>${ic('mail')}hello@almanara.example</li><li>${ic('phone')}<span dir="ltr">+20 100 000 0000</span></li><li>${ic('pin')}${nl ? 'القاهرة، مصر' : 'Cairo, Egypt'}</li></ul></div>
</div>
<div class="wrap fbase"><span>© 2026 ${T(site.name, l)}. ${nl ? 'نسخة تجريبية: الأسماء والأرقام والآراء أمثلة.' : 'Demo build: names, numbers and reviews are samples.'}</span></div></footer>
<script src="/assets/main.js" defer></script></body></html>`;
}

function page(l, route, cur, title, desc, body, extraHead = '') {
  const P = l === 'ar' ? '' : '/en';
  const altP = l === 'ar' ? '/en' : '';
  const altUrl = `${altP}${route}` || '/';
  const html = head(l, title, desc, altUrl, extraHead) + `\n<body class="l-${l}">\n` + header(l, P, cur, altUrl) + `\n<main id="main">${body}</main>\n` + footer(l, P);
  const dir = path.join(OUT, P, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const sectionHead = (eyebrow, h, p = '', dark = false) => `<div class="sec-head reveal ${dark ? 'dk' : ''}"><span class="eyebrow">${eyebrow}</span><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>`;
const pageHero = (l, eyebrow, h, p) => `<section class="phero"><div class="stars-bg" aria-hidden="true"></div><div class="wrap"><span class="eyebrow">${eyebrow}</span><h1>${h}</h1><p>${p}</p></div></section>`;

function faqBlock(l) {
  return `<div class="faq">${faqs.map((f, k) => `<details class="reveal" ${k === 0 ? 'open' : ''}><summary>${T(f.q, l)}<i></i></summary><p>${T(f.a, l)}</p></details>`).join('')}</div>`;
}

function ctaBand(l, P) {
  const nl = l === 'ar';
  return `<section class="cta"><div class="wrap"><div class="cta-box reveal"><div class="cta-glow" aria-hidden="true"></div>
<h2>${nl ? 'جاهز تُشعل أول خطوة؟' : 'Ready to light the first step?'}</h2><p>${nl ? 'ابدأ بكورس مجاني اليوم. بدون بطاقة بنكية.' : 'Start with a free course today. No credit card.'}</p>
<div class="cta-row"><a class="btn lg" href="${P}/courses/?free=1">${nl ? 'ابدأ مجاناً' : 'Start free'}</a><a class="btn lg ghost-l" href="${P}/courses/">${T(ui.viewAll, l)}</a></div></div></div></section>`;
}

function voyage(l) {
  const nl = l === 'ar';
  const steps = nl
    ? [['أنشئ حسابك', 'دقيقة واحدة وتبدأ. بدون بطاقة بنكية.'], ['اختر مسارك', 'اختر كورساً أو مساراً كاملاً يناسب هدفك ومستواك.'], ['ابنِ وطبّق', 'مشاريع حقيقية ومراجعة من المدرب في كل مرحلة.'], ['احصل على شهادتك', 'شهادة رقمية يمكن التحقق منها وإضافتها لملفك المهني.']]
    : [['Create your account', 'One minute to start. No credit card.'], ['Pick your route', 'Choose a course or a full path that fits your goal and level.'], ['Build and apply', 'Real projects and instructor review at every stage.'], ['Earn your certificate', 'A verifiable digital certificate for your professional profile.']];
  return `<div class="voyage" id="voyage"><div class="v-line"><i id="vFill"></i></div><ol>${steps.map((s, k) => `<li class="v-step" data-k="${k}"><span class="lantern">${k + 1}<em></em></span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol></div>`;
}

function build() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
  fs.copyFileSync('assets/mark.png', path.join(OUT, 'assets/mark.png'));
  fs.copyFileSync('assets/style.css', path.join(OUT, 'assets/style.css'));
  fs.copyFileSync('assets/main.js', path.join(OUT, 'assets/main.js'));

  for (const l of ['ar', 'en']) {
    const nl = l === 'ar';
    const P = nl ? '' : '/en';

    // HOME
    const words = skillWords[l];
    const wordLayer = (cls) => `<div class="${cls}" aria-hidden="true">${words.map((w, k) => { const x = ((k * 37) % 91) + 3, y = ((k * 53 + 11) % 84) + 6; return `<span style="left:${x}%;top:${y}%;font-size:${14 + ((k * 7) % 10)}px">${w}</span>`; }).join('')}</div>`;
    const stats = nl ? [['120', '+', 'كورساً متاحاً'], ['15000', '+', 'طالب نشط'], ['1800', '+', 'درس تطبيقي'], ['600', '+', 'ساعة تعلّم']] : [['120', '+', 'courses available'], ['15000', '+', 'active students'], ['1800', '+', 'hands-on lessons'], ['600', '+', 'hours of learning']];
    const featured = courses.slice(0, 6);
    const home = `
<section class="hero" id="hero">
${wordLayer('skills dim')}${wordLayer('skills lit')}
<div class="stars-bg" aria-hidden="true"></div>
<div class="wrap hero-grid">
<div class="hero-copy">
<span class="eyebrow pill">${ic('star')}${nl ? 'منصة تعلّم عربية بمدربين من السوق' : 'A learning platform with instructors from the field'}</span>
<h1>${nl ? 'أضئ طريقك نحو <em>مهارة</em> تغيّر مستقبلك' : 'Light your way to a <em>skill</em> that changes your future'}</h1>
<p class="lead">${nl ? 'انضم إلى أكثر من 15,000 طالب يتعلمون مع مدربين يعملون في المجال فعلاً، بمشاريع تطبيقية وشهادة تُضاف لملفك المهني.' : 'Join over 15,000 students learning from instructors who actually work in the field, with hands-on projects and a certificate for your profile.'}</p>
<form class="hsearch" action="${P}/courses/" method="get" role="search"><span>${ic('search')}</span><input name="q" type="search" placeholder="${nl ? 'ابحث عن بايثون، التصميم، التسويق...' : 'Search Python, design, marketing...'}" aria-label="search"><button class="btn lg" type="submit">${nl ? 'ابحث' : 'Search'}</button></form>
<div class="tags">${categories.slice(0, 5).map((c) => `<a href="${P}/courses/?cat=${c.id}">${T(c.name, l)}</a>`).join('')}</div>
<p class="hint">${nl ? 'حرّك الماوس: المنارة تكشف المهارات المخفية.' : 'Move your cursor: the beacon reveals hidden skills.'}</p>
</div>
<div class="hero-vis" aria-hidden="true"><div class="beam"></div><div class="beam b2"></div>${lighthouse}
<div class="chip-f c1">${ic('cert')}<span>${nl ? 'شهادات معتمدة' : 'Certificates'}</span></div>
<div class="chip-f c2">${ic('live')}<span>${nl ? 'جلسات مباشرة' : 'Live sessions'}</span></div>
<div class="chip-f c3">${ic('star')}<span dir="ltr">4.9 / 5</span></div></div>
</div></section>

<section class="statband"><div class="wrap sgrid">${stats.map((s) => `<div class="stat reveal"><b dir="ltr"><span class="count" data-to="${s[0]}">0</span>${s[1]}</b><span>${s[2]}</span></div>`).join('')}</div></section>

<section class="sec"><div class="wrap">${sectionHead(nl ? 'التصنيفات' : 'Categories', nl ? 'اختر المجال الذي يُشعل شغفك' : 'Choose the field that lights you up')}
<div class="cats">${categories.map((c) => `<a class="cat reveal" href="${P}/courses/?cat=${c.id}" style="--ac:${c.accent}"><span class="cat-ic">${ic(c.id)}</span><h3>${T(c.name, l)}</h3><p>${T(c.desc, l)}</p><span class="cat-n">${c.n} ${nl ? 'كورس' : 'courses'}${ic('arrow')}</span></a>`).join('')}</div></div></section>

<section class="sec alt"><div class="wrap">${sectionHead(nl ? 'الأكثر طلباً' : 'Popular now', nl ? 'كورسات يختارها طلابنا أولاً' : 'Courses our students pick first')}
<div class="cgrid">${featured.map((c) => courseCard(c, l, P)).join('')}</div>
<div class="center"><a class="btn lg" href="${P}/courses/">${T(ui.viewAll, l)}</a></div></div></section>

<section class="sec dark voy"><div class="stars-bg" aria-hidden="true"></div><div class="wrap">${sectionHead(nl ? 'الرحلة' : 'The voyage', nl ? 'أربع محطات من أول خطوة إلى الشهادة' : 'Four stops from your first step to the certificate', nl ? 'كلما تقدّمت أضاءت لك المنارة المحطة التالية.' : 'As you move, the beacon lights the next stop.', true)}${voyage(l)}</div></section>

<section class="sec"><div class="wrap split">
<div class="reveal"><span class="eyebrow">${nl ? 'الشهادة' : 'Certificate'}</span><h2>${nl ? 'شهادة تُثبت ما تعلّمته فعلاً' : 'A certificate that proves what you actually learned'}</h2>
<p class="lead2">${nl ? 'بعد إتمام الكورس واجتياز المشروع النهائي تحصل على شهادة رقمية برقم تحقق فريد، يراها أصحاب العمل بنقرة.' : 'After finishing the course and passing the final project you get a digital certificate with a unique verification ID that employers can check in one click.'}</p>
<ul class="ticks"><li>${ic('check')}${nl ? 'رابط تحقق فريد لكل شهادة' : 'A unique verification link for each certificate'}</li><li>${ic('check')}${nl ? 'تُضاف إلى LinkedIn بنقرة' : 'Add it to LinkedIn in one click'}</li><li>${ic('check')}${nl ? 'مراجعة المشروع من المدرب' : 'Project reviewed by your instructor'}</li></ul></div>
<div class="certwrap reveal"><div class="cert"><div class="cert-in"><img src="/assets/mark.png" alt="" width="34" height="64"><small>${nl ? 'شهادة إتمام' : 'Certificate of completion'}</small><h3>${nl ? 'سارة محمود' : 'Sara Mahmoud'}</h3><p>${nl ? 'أتمّت بنجاح' : 'has successfully completed'}<br><b>${T(courses[2].title, l)}</b></p><div class="cert-foot"><span>${T(site.name, l)}</span><span dir="ltr">ID: MNR-2026-0481</span></div></div></div></div>
</div></section>

<section class="sec alt"><div class="wrap">${sectionHead(nl ? 'مدربون' : 'Instructors', nl ? 'يعلّمك من يعمل في المجال' : 'Taught by people who work in the field')}
<div class="igrid">${instructors.slice(0, 4).map((i) => `<article class="icard reveal" style="--ac:${catOf(i.cat).accent}">${avatar(i, l, 'lg')}<h3>${T(i.name, l)}</h3><p class="role">${T(i.role, l)}</p><p class="meta2"><span>${i.courses} ${nl ? 'كورسات' : 'courses'}</span><span>${i.students} ${T(ui.students, l)}</span></p></article>`).join('')}</div>
<div class="center"><a class="btn ghost-d" href="${P}/instructors/">${nl ? 'تعرّف على كل المدربين' : 'Meet every instructor'}</a></div></div></section>

<section class="sec"><div class="wrap">${sectionHead(nl ? 'آراء الطلاب' : 'Student voices', nl ? 'ماذا يقول من سبقوك؟' : 'What those before you say')}
<div class="tgrid">${testimonials.map((t) => `<figure class="tcard reveal"><div class="q">“</div><blockquote>${T(t.text, l)}</blockquote><figcaption><span class="avatar" style="--ac:#FF9A3D">${initials(T(t.name, l), l)}</span><span><b>${T(t.name, l)}</b><small>${T(t.role, l)}</small></span></figcaption></figure>`).join('')}</div></div></section>

<section class="sec alt"><div class="wrap narrow">${sectionHead(nl ? 'أسئلة شائعة' : 'FAQ', nl ? 'إجابات سريعة قبل أن تبدأ' : 'Quick answers before you start')}${faqBlock(l)}</div></section>
${ctaBand(l, P)}`;
    page(l, '/', 'home', nl ? 'تعلّم المهارات التي تشكّل مستقبلك' : 'Learn skills that shape your future', nl ? 'المنارة: منصة كورسات عربية بمدربين من السوق ومشاريع تطبيقية وشهادات.' : 'Al Manara: online courses with working instructors, real projects and certificates.', home);

    // COURSES
    const catalog = `${pageHero(l, T(ui.courses, l), nl ? 'كل الكورسات في مكان واحد' : 'Every course in one place', nl ? 'ابحث وصفّي حسب المجال والمستوى والسعر.' : 'Search and filter by field, level and price.')}
<section class="sec"><div class="wrap">
<div class="filters" id="filters"><label class="fsearch">${ic('search')}<input id="fq" type="search" placeholder="${nl ? 'ابحث باسم الكورس...' : 'Search by course name...'}"></label>
<div class="pills" id="fcat"><button class="on" data-v="">${nl ? 'الكل' : 'All'}</button>${categories.map((c) => `<button data-v="${c.id}">${T(c.name, l)}</button>`).join('')}</div>
<div class="frow"><select id="flevel" aria-label="level"><option value="">${nl ? 'كل المستويات' : 'All levels'}</option>${Object.keys(levels).map((k) => `<option value="${k}">${T(levels[k], l)}</option>`).join('')}</select>
<select id="fprice" aria-label="price"><option value="">${nl ? 'مجاني ومدفوع' : 'Free and paid'}</option><option value="1">${nl ? 'مجاني فقط' : 'Free only'}</option></select><span class="count-r" id="fcount"></span></div></div>
<div class="cgrid" id="cgrid">${courses.map((c) => courseCard(c, l, P)).join('')}</div>
<p class="empty" id="fempty" hidden>${nl ? 'لا توجد نتائج. جرّب كلمة أخرى.' : 'No results. Try another word.'}</p></div></section>${ctaBand(l, P)}`;
    page(l, '/courses/', 'courses', T(ui.courses, l), nl ? 'تصفّح كورسات المنارة حسب المجال والمستوى.' : 'Browse Al Manara courses by field and level.', catalog);

    // COURSE DETAIL
    for (const c of courses) {
      const cat = catOf(c.cat), i = instOf(c.inst);
      const rel = courses.filter((x) => x.cat === c.cat && x.slug !== c.slug).concat(courses.filter((x) => x.cat !== c.cat && x.slug !== c.slug)).slice(0, 3);
      const body = `<section class="phero cd" style="--ac:${cat.accent}"><div class="stars-bg" aria-hidden="true"></div><div class="wrap cd-grid"><div>
<nav class="crumbs"><a href="${P}/courses/">${T(ui.courses, l)}</a><span>/</span><a href="${P}/courses/?cat=${c.cat}">${T(cat.name, l)}</a></nav>
<h1>${T(c.title, l)}</h1><p>${T(c.desc, l)}</p>
<div class="cd-meta"><span>${stars(c.rating)}</span><span>${ic('users')}${c.students.toLocaleString('en-US')} ${T(ui.students, l)}</span><span>${ic('clock')}${c.hours} ${T(ui.hours, l)}</span><span>${ic('play')}${c.lessons} ${T(ui.lessons, l)}</span><span class="lvl on-d">${T(levels[c.level], l)}</span></div>
<p class="by lg">${avatar(i, l)}<span>${nl ? 'المدرب' : 'Instructor'}: <b>${T(i.name, l)}</b></span></p></div>
<aside class="buy"><div class="buy-art">${art(c)}</div><div class="buy-body"><div class="buy-price ${c.price === 0 ? 'free' : ''}">${price(c, l)}${c.was ? `<s>${c.was.toLocaleString('en-US')}</s>` : ''}</div>
<a class="btn lg block" href="${P}/login/">${T(ui.enroll, l)}</a><p class="note">${nl ? 'ضمان استرداد خلال 14 يوماً' : '14 day money-back guarantee'}</p>
<ul class="inc"><li>${ic('play')}${c.lessons} ${T(ui.lessons, l)}</li><li>${ic('live')}${nl ? 'جلسة مباشرة شهرية' : 'Monthly live session'}</li><li>${ic('mobile')}${nl ? 'تعلّم من أي جهاز' : 'Learn on any device'}</li><li>${ic('cert')}${nl ? 'شهادة إتمام' : 'Completion certificate'}</li></ul></div></aside></div></section>
<section class="sec"><div class="wrap cd-main"><div>
<h2 class="h-s">${nl ? 'ماذا ستتعلم' : 'What you will learn'}</h2><ul class="learn">${T(c.learn, l).map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul>
<h2 class="h-s">${nl ? 'محتوى الكورس' : 'Curriculum'}</h2><div class="curr">${T(c.mods, l).map((m, k) => `<details ${k === 0 ? 'open' : ''}><summary><span class="mn">${k + 1}</span><b>${m[0]}</b><small>${m[1]} ${T(ui.lessons, l)}</small><i></i></summary><p>${nl ? 'دروس قصيرة بتمارين تطبيقية وتحدٍّ في نهاية الوحدة.' : 'Short lessons with practical exercises and a challenge at the end of the unit.'}</p></details>`).join('')}</div>
<h2 class="h-s">${nl ? 'عن المدرب' : 'About the instructor'}</h2><div class="ibox">${avatar(i, l, 'lg')}<div><h3>${T(i.name, l)}</h3><p class="role">${T(i.role, l)}</p><p>${T(i.bio, l)}</p></div></div></div>
<aside><h2 class="h-s">${nl ? 'قد يعجبك أيضاً' : 'You may also like'}</h2><div class="rel">${rel.map((r) => courseCard(r, l, P)).join('')}</div></aside></div></section>${ctaBand(l, P)}`;
      page(l, `/courses/${c.slug}/`, 'courses', T(c.title, l), T(c.desc, l), body);
    }

    // PATHS
    const pathsPage = `${pageHero(l, T(ui.paths, l), nl ? 'مسارات تقودك محطة بعد محطة' : 'Routes that take you stop by stop', nl ? 'لا تتعلم عشوائياً. اتبع مساراً مرتّباً من الصفر إلى الاحتراف.' : 'Do not learn at random. Follow an ordered route from zero to pro.')}
<section class="sec"><div class="wrap">${paths.map((p) => { const cat = catOf(p.cat); return `<div class="route reveal" style="--ac:${cat.accent}"><div class="route-head"><span class="cat-ic">${ic(p.cat)}</span><div><h2>${T(p.title, l)}</h2><p>${T(p.desc, l)}</p></div></div><ol class="stops">${p.steps.map((s, k) => { const c = courseOf(s); return `<li class="stop"><span class="lantern">${k + 1}<em></em></span><a class="stop-card" href="${P}/courses/${c.slug}/"><b>${T(c.title, l)}</b><small>${T(levels[c.level], l)} · ${c.hours} ${T(ui.hours, l)} · ${price(c, l)}</small></a></li>`; }).join('')}</ol></div>`; }).join('')}</div></section>${ctaBand(l, P)}`;
    page(l, '/paths/', 'paths', T(ui.paths, l), nl ? 'مسارات تعلّم مرتّبة من المبتدئ إلى المحترف.' : 'Ordered learning paths from beginner to pro.', pathsPage);

    // INSTRUCTORS
    const ipage = `${pageHero(l, T(ui.instructors, l), nl ? 'مدربون يعملون في المجال' : 'Instructors who work in the field', nl ? 'كل مدرب يُدرّس ما يمارسه يومياً.' : 'Each instructor teaches what they practice daily.')}
<section class="sec"><div class="wrap"><div class="igrid big">${instructors.map((i) => `<article class="icard reveal" style="--ac:${catOf(i.cat).accent}">${avatar(i, l, 'lg')}<h3>${T(i.name, l)}</h3><p class="role">${T(i.role, l)}</p><p class="bio">${T(i.bio, l)}</p><p class="meta2"><span>${i.courses} ${nl ? 'كورسات' : 'courses'}</span><span>${i.students} ${T(ui.students, l)}</span></p><a class="link-arrow" href="${P}/courses/?cat=${i.cat}">${nl ? 'كورسات المدرب' : 'Their courses'}${ic('arrow')}</a></article>`).join('')}</div></div></section>${ctaBand(l, P)}`;
    page(l, '/instructors/', 'instructors', T(ui.instructors, l), nl ? 'تعرّف على مدربي المنارة.' : 'Meet the Al Manara instructors.', ipage);

    // BLOG
    const bpage = `${pageHero(l, T(ui.blog, l), nl ? 'أفكار تساعدك على التعلّم والعمل' : 'Ideas to help you learn and work', nl ? 'مقالات قصيرة وعملية من فريق المنارة ومدربيها.' : 'Short, practical articles from the Al Manara team and instructors.')}
<section class="sec"><div class="wrap"><div class="pgrid">${posts.map((p, k) => `<article class="post reveal"><a class="post-art" href="${P}/blog/${p.slug}/" style="--h:${k * 40}deg"><span>${nl ? 'مقال' : 'Article'}</span></a><div><small>${fmtDate(p.date, l)} · ${p.min} ${T(ui.min, l)}</small><h3><a href="${P}/blog/${p.slug}/">${T(p.title, l)}</a></h3><p>${T(p.excerpt, l)}</p><a class="link-arrow" href="${P}/blog/${p.slug}/">${T(ui.read, l)}${ic('arrow')}</a></div></article>`).join('')}</div></div></section>`;
    page(l, '/blog/', 'blog', T(ui.blog, l), nl ? 'مقالات المنارة.' : 'Al Manara articles.', bpage);
    for (const p of posts) {
      const body = `<section class="phero"><div class="stars-bg" aria-hidden="true"></div><div class="wrap narrow"><nav class="crumbs"><a href="${P}/blog/">${T(ui.blog, l)}</a></nav><h1>${T(p.title, l)}</h1><p>${fmtDate(p.date, l)} · ${p.min} ${T(ui.min, l)}</p></div></section>
<section class="sec"><div class="wrap narrow article">${T(p.body, l).map((x) => `<p>${x}</p>`).join('')}<a class="btn" href="${P}/courses/?free=1">${nl ? 'ابدأ بكورس مجاني' : 'Start with a free course'}</a></div></section>`;
      page(l, `/blog/${p.slug}/`, 'blog', T(p.title, l), T(p.excerpt, l), body);
    }

    // ABOUT
    const vals = nl ? [['وضوح', 'نشرح الفكرة المعقدة بكلمات بسيطة.'], ['تطبيق', 'كل درس ينتهي بشيء تبنيه بيدك.'], ['صدق', 'لا وعود مبالغ فيها. نتائج تأتي من العمل.']] : [['Clarity', 'We explain the hard idea in plain words.'], ['Practice', 'Every lesson ends with something you build.'], ['Honesty', 'No inflated promises. Results come from work.']];
    const apage = `${pageHero(l, T(ui.about, l), nl ? 'لماذا سمّيناها المنارة؟' : 'Why we named it Al Manara', nl ? 'لأن التعلّم وسط الزحام يحتاج ضوءاً ثابتاً يدلّك على الطريق.' : 'Because learning in the noise needs a steady light to show the way.')}
<section class="sec"><div class="wrap split"><div class="reveal"><h2>${nl ? 'رسالتنا' : 'Our mission'}</h2><p class="lead2">${nl ? 'نؤمن أن أي شخص جادّ يستطيع أن يتعلم مهارة تغيّر دخله ومساره. نجمع مدربين من السوق، ونصمم الكورسات حول مشاريع حقيقية، ونرافقك حتى تصل.' : 'We believe anyone serious can learn a skill that changes their income and direction. We gather instructors from the market, design courses around real projects and stay with you until you arrive.'}</p></div>
<div class="vals">${vals.map((v) => `<div class="val reveal"><b>${v[0]}</b><p>${v[1]}</p></div>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap narrow">${sectionHead(nl ? 'أسئلة شائعة' : 'FAQ', nl ? 'ما يسأل عنه الطلاب' : 'What students ask')}${faqBlock(l)}</div></section>${ctaBand(l, P)}`;
    page(l, '/about/', 'about', T(ui.about, l), nl ? 'عن منصة المنارة ورسالتها.' : 'About Al Manara and its mission.', apage);

    // CONTACT
    const cpage = `${pageHero(l, T(ui.contact, l), nl ? 'نسعد بسماعك' : 'We would love to hear from you', nl ? 'اكتب لنا وسنردّ خلال يوم عمل.' : 'Write to us and we reply within one working day.')}
<section class="sec"><div class="wrap split cform"><form class="form reveal" data-demo-form><label>${nl ? 'الاسم' : 'Name'}<input required></label><label>${nl ? 'البريد الإلكتروني' : 'Email'}<input type="email" required></label><label>${nl ? 'الموضوع' : 'Subject'}<select><option>${nl ? 'سؤال عن كورس' : 'Question about a course'}</option><option>${nl ? 'دعم فني' : 'Technical support'}</option><option>${nl ? 'شراكة' : 'Partnership'}</option></select></label><label>${nl ? 'رسالتك' : 'Message'}<textarea rows="5" required></textarea></label><button class="btn lg" type="submit">${nl ? 'إرسال' : 'Send'}</button><p class="ok-msg" hidden>${nl ? 'وصلتنا رسالتك. سنردّ قريباً.' : 'Message received. We will reply soon.'}</p></form>
<div class="info reveal"><div>${ic('mail')}<span><b>${nl ? 'البريد' : 'Email'}</b>hello@almanara.example</span></div><div>${ic('phone')}<span><b>${nl ? 'الهاتف' : 'Phone'}</b><span dir="ltr">+20 100 000 0000</span></span></div><div>${ic('clock')}<span><b>${nl ? 'ساعات العمل' : 'Hours'}</b>${nl ? 'السبت إلى الخميس، 10 صباحاً إلى 6 مساءً' : 'Saturday to Thursday, 10am to 6pm'}</span></div><div>${ic('pin')}<span><b>${nl ? 'العنوان' : 'Address'}</b>${nl ? 'القاهرة، مصر' : 'Cairo, Egypt'}</span></div></div></div></section>`;
    page(l, '/contact/', 'contact', T(ui.contact, l), nl ? 'تواصل مع فريق المنارة.' : 'Contact the Al Manara team.', cpage);

    // LOGIN
    const lpage = `<section class="auth"><div class="stars-bg" aria-hidden="true"></div><div class="wrap auth-grid"><div class="auth-side"><img src="/assets/mark.png" alt="" width="60" height="120"><h1>${nl ? 'أهلاً بعودتك' : 'Welcome back'}</h1><p>${nl ? 'تابع من حيث توقفت. المنارة تضيء لك المحطة التالية.' : 'Pick up where you left off. The beacon lights your next stop.'}</p></div>
<div class="auth-card"><div class="tabs" id="authTabs"><button class="on" data-t="in">${T(ui.login, l)}</button><button data-t="up">${nl ? 'حساب جديد' : 'Create account'}</button></div>
<form class="form" data-demo-form data-pane="in"><label>${nl ? 'البريد الإلكتروني' : 'Email'}<input type="email" required></label><label>${nl ? 'كلمة المرور' : 'Password'}<input type="password" required></label><button class="btn lg block" type="submit">${T(ui.login, l)}</button><p class="ok-msg" hidden>${nl ? 'هذه نسخة تجريبية: لا يوجد تسجيل فعلي.' : 'This is a demo build: no real sign-in.'}</p></form>
<form class="form" data-demo-form data-pane="up" hidden><label>${nl ? 'الاسم الكامل' : 'Full name'}<input required></label><label>${nl ? 'البريد الإلكتروني' : 'Email'}<input type="email" required></label><label>${nl ? 'كلمة المرور' : 'Password'}<input type="password" required></label><button class="btn lg block" type="submit">${nl ? 'ابدأ مجاناً' : 'Start free'}</button><p class="ok-msg" hidden>${nl ? 'هذه نسخة تجريبية: لا يوجد تسجيل فعلي.' : 'This is a demo build: no real sign-up.'}</p></form></div></div></section>`;
    page(l, '/login/', 'login', T(ui.login, l), nl ? 'سجّل الدخول إلى المنارة.' : 'Log in to Al Manara.', lpage);
  }
  fs.writeFileSync(path.join(OUT, '404.html'), '<!DOCTYPE html><meta charset="utf-8"><meta name="robots" content="noindex"><title>404</title><body style="font-family:sans-serif;background:#0B1426;color:#FFF3DE;display:grid;place-items:center;height:100vh"><div style="text-align:center"><h1>404</h1><a style="color:#FF9A3D" href="/">Al Manara / المنارة</a></div>');
  fs.writeFileSync('vercel.json', JSON.stringify({ outputDirectory: 'public', cleanUrls: false, trailingSlash: true, headers: [{ source: '/(.*)', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }] }, null, 2));
  fs.writeFileSync(path.join(OUT, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
}
build();
console.log('built');
