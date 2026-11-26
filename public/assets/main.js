(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const shot = /[?&]shot/.test(location.search);
  document.documentElement.classList.toggle('shot', shot);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // header + reading beam
  const hdr = $('#siteHeader'), bp = $('#beamProgress i');
  const onScroll = () => {
    hdr.classList.toggle('scrolled', scrollY > 30);
    const h = document.documentElement.scrollHeight - innerHeight;
    bp.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
    voyage();
  };
  $('#burger').addEventListener('click', () => {
    const o = hdr.classList.toggle('open');
    $('#burger').setAttribute('aria-expanded', o);
  });

  // reveal
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  $$('.reveal').forEach((el) => (shot ? el.classList.add('in') : io.observe(el)));

  // counters
  const co = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; co.unobserve(e.target);
    const to = +e.target.dataset.to, t0 = performance.now();
    const step = (t) => { const p = Math.min((t - t0) / 1400, 1); e.target.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString('en-US'); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.5 });
  $$('.count').forEach((c) => (shot || reduce ? (c.textContent = (+c.dataset.to).toLocaleString('en-US')) : co.observe(c)));

  // the voyage: the beacon lights the next stop as you scroll
  const vy = $('#voyage');
  function voyage() {
    if (!vy) return;
    const r = vy.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight * 0.72 - r.top) / (r.height * 0.9)));
    vy.style.setProperty('--p', shot ? 1 : p);
    const steps = $$('.v-step', vy);
    steps.forEach((s, k) => s.classList.toggle('lit', shot || p >= (k + 0.15) / steps.length));
  }
  // path stops light up in sequence
  const so = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; so.unobserve(e.target);
    $$('.lantern', e.target).forEach((l, k) => setTimeout(() => l.classList.add('lit'), shot ? 0 : 350 * k));
  }), { threshold: 0.4 });
  $$('.stops').forEach((s) => so.observe(s));
  if (shot) $$('.lantern').forEach((l) => l.classList.add('lit'));

  // hero: the beacon reveals hidden skills under the cursor
  const hero = $('#hero');
  if (hero) {
    const set = (x, y) => { hero.style.setProperty('--mx', x + 'px'); hero.style.setProperty('--my', y + 'px'); };
    let idle = true, t = 0;
    hero.addEventListener('pointermove', (e) => { idle = false; const b = hero.getBoundingClientRect(); set(e.clientX - b.left, e.clientY - b.top); });
    hero.addEventListener('pointerleave', () => { idle = true; });
    const auto = () => {
      if (idle) { const b = hero.getBoundingClientRect(); t += 0.008; set(b.width * (0.5 + 0.38 * Math.sin(t)), b.height * (0.5 + 0.3 * Math.sin(t * 1.7 + 1))); }
      requestAnimationFrame(auto);
    };
    if (reduce) set(hero.clientWidth * 0.3, hero.clientHeight * 0.55); else auto();
    if (shot) set(hero.clientWidth * 0.3, hero.clientHeight * 0.62);
  }

  // catalog filters
  const grid = $('#cgrid');
  if (grid) {
    const qs = new URLSearchParams(location.search);
    const st = { q: (qs.get('q') || '').toLowerCase(), cat: qs.get('cat') || '', level: '', free: qs.get('free') === '1' ? '1' : '' };
    const fq = $('#fq'), fl = $('#flevel'), fp = $('#fprice'), pills = $$('#fcat button');
    fq.value = qs.get('q') || ''; fp.value = st.free;
    const apply = () => {
      let n = 0;
      $$('.ccard', grid).forEach((c) => {
        const ok = (!st.q || c.dataset.title.includes(st.q)) && (!st.cat || c.dataset.cat === st.cat) && (!st.level || c.dataset.level === st.level) && (!st.free || c.dataset.free === '1');
        c.hidden = !ok; c.style.display = ok ? '' : 'none'; if (ok) { n++; c.classList.add('in'); }
      });
      $('#fempty').hidden = n > 0;
      const ar = document.documentElement.lang === 'ar';
      $('#fcount').textContent = ar ? n + ' كورس' : n + (n === 1 ? ' course' : ' courses');
      pills.forEach((p) => p.classList.toggle('on', p.dataset.v === st.cat));
    };
    fq.addEventListener('input', () => { st.q = fq.value.trim().toLowerCase(); apply(); });
    fl.addEventListener('change', () => { st.level = fl.value; apply(); });
    fp.addEventListener('change', () => { st.free = fp.value; apply(); });
    pills.forEach((p) => p.addEventListener('click', () => { st.cat = p.dataset.v; apply(); }));
    apply();
  }

  // demo forms + auth tabs
  $$('[data-demo-form]').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); const m = $('.ok-msg', f); if (m) m.hidden = false; f.reset(); }));
  const tabs = $('#authTabs');
  if (tabs) $$('button', tabs).forEach((b) => b.addEventListener('click', () => {
    $$('button', tabs).forEach((x) => x.classList.toggle('on', x === b));
    $$('[data-pane]').forEach((p) => (p.hidden = p.dataset.pane !== b.dataset.t));
  }));

  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
})();
