/* Hunt Global — Sample 10 "Cinematic". GSAP + ScrollTrigger + Lenis. All copy from huntglobal.co. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const DESK = () => innerWidth > 900;
const hasGsap = typeof gsap !== 'undefined';
if (hasGsap) gsap.registerPlugin(ScrollTrigger);

/* ---------------- DATA (huntglobal.co) ---------------- */
const COMPANIES = [
  { id: 'biltflow', name: 'Biltflow', cat: 'Construction Intelligence', loc: 'Global Operations', logo: 'public/logos/biltflow.svg', img: 'public/img/pr-construction.jpg', vid: null, site: 'https://biltflow.com/',
    story: 'One intelligent agentic workflow.', head: 'The AI operating system for construction.',
    body: ['BiltFlow OS™ is designed to unify the fragmented construction industry. By connecting every team, document, estimate, and supplier into a single intelligent agentic workflow, we bring unprecedented transparency and control to complex projects.', 'Operating globally, Biltflow provides commercial intelligence, data modeling, and operational oversight, orchestrating everything from site discovery to project closeout.'],
    chips: ['BiltFlow OS™', 'Agentic workflow', 'Commercial intelligence', 'Data modeling', 'Operational oversight'] },
  { id: 'replaice', name: 'Replaice Technologies', short: 'Replaice', cat: 'Technology and Engineering', loc: 'Bangalore', logo: 'public/logos/replaice.png', img: 'public/img/aerial-bangalore.jpg', vid: 'public/vid/bangalore.mp4', site: 'https://replaice.ai/',
    story: 'Enterprise-grade autonomous systems.', head: 'Autonomous AI agents for enterprise growth.',
    body: ['Replaice Technologies delivers enterprise-grade autonomous systems. Our suite includes agentic CRM, ERP, HRMS, and DMS solutions powered by enterprise RAG (eRAG) infrastructure.', 'Headquartered operationally in Bangalore with governance from Singapore, Replaice provides the AI Agent Workspace and LLM gateways that secure and scale institutional AI deployment, fully compliant with international and MAS Technology Risk Management frameworks.'],
    chips: ['Agentic CRM', 'ERP', 'HRMS', 'DMS', 'eRAG', 'AI Agent Workspace', 'LLM gateway'] },
  { id: 'huntjobs', name: 'HuntJobs', cat: 'AI · Talent Marketplace', loc: 'Global Operations', logo: 'public/logos/huntjobs.webp', img: 'public/img/global-cities.jpg', vid: null, site: 'https://huntjobs.ai/',
    story: 'Your next opportunity, delivered in a heartbeat.', head: 'AI-powered talent matching at scale.',
    body: ['HuntJobs is a sophisticated talent marketplace leveraging AI to match top-tier professionals with employers globally. Delivering candidates in a heartbeat, the platform significantly reduces time-to-hire while improving retention outcomes.', 'Available on the App Store and Google Play, HuntJobs is utilized by major global companies and is a cornerstone of our human capital infrastructure.'],
    chips: ['AI matching', 'App Store', 'Google Play', 'Global employers'] },
  { id: 'northstar', name: 'Northstar', full: 'Northstar Humanoids and Robotics', cat: 'Humanoids · Robotics', loc: 'Singapore · Bangalore · San Francisco', logo: null, img: 'public/img/aerial-sf.jpg', vid: 'public/vid/san-francisco.mp4', site: null,
    story: 'Robust hardware. Proprietary AI.', head: 'Humanoids for industry.',
    body: ['Northstar builds humanoid robotics and advanced operational intelligence specifically designed for industrial environments. We combine robust hardware engineering with proprietary AI models to automate physical tasks safely and efficiently.', 'Operating from San Francisco and Bangalore, with strict governance and orchestration from Singapore, Northstar represents the convergence of deep-tech talent and institutional capital.'],
    chips: ['Humanoid robotics', 'Operational intelligence', 'Proprietary AI models', 'Industrial environments'] },
  { id: 'tribe', name: 'Tribe', cat: 'Property and Lifestyle Technology', loc: 'Global Operations', logo: 'public/logos/tribe.svg', img: 'public/img/aerial-sydney.jpg', vid: 'public/vid/sydney.mp4', site: 'https://tribeapp.com.au/',
    story: 'The entire rental journey, one connected platform.', head: 'The intelligent operating system for rental living.',
    body: ['Tribe brings the entire rental journey into one connected platform - from property discovery and applications to leasing, payments, maintenance, amenities and everyday resident services.', 'Built around an AI-first operating model, Tribe connects residents, property teams and neighbourhood partners through intelligent workflows and a unified digital experience.', 'With integrated AI assistants working across leasing, resident support and property operations, Tribe enables communities to operate more efficiently while delivering a more personalised living experience.'],
    chips: ['Leasing', 'Payments', 'Maintenance', 'Amenities', 'Resident services', 'AI assistants'] }
];
const PRACTICES = [
  { t: 'Investment', lead: 'Permanent Capital.', p: 'We deploy our own patient capital with complete alignment and active ownership.', cos: 'Biltflow · Replaice · HuntJobs · Northstar · Tribe', img: 'public/img/sg-arch.jpg' },
  { t: 'Venture Building', lead: 'Operational Depth.', p: 'Our 120+ team works inside every venture — forming companies, developing commercial models and scaling operating infrastructure.', cos: 'Northstar · Tribe · HuntJobs', img: 'public/img/pr-venture.jpg' },
  { t: 'Technology & Engineering', lead: 'IP at the Core.', p: 'We build proprietary systems designed to compound — 39+ patents filed across our portfolio.', cos: 'Replaice · HuntJobs · Northstar', img: 'public/img/pr-tech.jpg' },
  { t: 'Construction Intelligence', lead: 'The AI operating system for construction.', p: 'BiltFlow OS™ connects every team, document, estimate, and supplier into one intelligent agentic workflow.', cos: 'Biltflow', img: 'public/img/pr-construction.jpg' }
];
const PRINCIPLES = [
  ['Permanent Capital', "We invest our own capital, ensuring complete alignment with our ventures. We don't dabble. We dominate."],
  ['Operational Depth', 'Our 120+ team works inside every venture. We build from within, we do not advise from the sidelines.'],
  ['IP at the Core', 'With 39+ patents filed across our portfolio, we develop proprietary, patent-protected technology designed to compound into long-term structural advantage.'],
  ['Global by Design', 'We grow our core regions through autonomous products and partner with enterprises building their own AI — consistently governed from our Singapore headquarters.']
];
const VALUES = ['Conviction', 'Discipline', 'Ownership', 'Execution', 'Partnership', 'Long-term thinking'];
const CITIES = [
  { n: 'Singapore', s: 'Group HQ', tz: 'Asia/Singapore', vid: 'public/vid/singapore.mp4', img: 'public/img/aerial-singapore.jpg', hq: true },
  { n: 'Sydney', s: 'Australia', tz: 'Australia/Sydney', vid: 'public/vid/sydney.mp4', img: 'public/img/aerial-sydney.jpg' },
  { n: 'Bangalore', s: 'India', tz: 'Asia/Kolkata', vid: 'public/vid/bangalore.mp4', img: 'public/img/aerial-bangalore.jpg' },
  { n: 'San Francisco', s: 'USA', tz: 'America/Los_Angeles', vid: 'public/vid/san-francisco.mp4', img: 'public/img/aerial-sf.jpg' }
];
const REGIONS = [
  ['APAC', 'Group HQ in Singapore, scaling autonomous intelligence across South East Asia, India and Australia.'],
  ['MENA', 'Enterprise AI deployments and strategic partnerships across the Gulf region.'],
  ['UK/Europe', 'Capital integration and enterprise operating infrastructure for European markets.'],
  ['North America', 'Deep-tech integration and scaling autonomous products across the Americas.']
];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* ---------------- RENDER ---------------- */
$('#worksList').innerHTML = COMPANIES.map((c, i) => {
  const nm = c.short || c.name;
  const half = Math.ceil(nm.length / 2);
  const name = i % 2 ? `${esc(nm.slice(0, half))}<span class="o">${esc(nm.slice(half))}</span>` : esc(nm);
  return `<li class="work">
  <button class="work-btn" data-i="${i}" data-cursor="View" aria-label="Open ${esc(c.name)} case study">
    <span class="work-name">${name}</span>
    <span class="work-meta"><span class="mono">${esc(c.cat)}</span><span class="work-story">${esc(c.story)}</span></span>
    <span class="work-arrow" aria-hidden="true">&rarr;</span>
    <span class="work-thumb" aria-hidden="true"><img src="${c.img}" alt="" loading="lazy"></span>
  </button>
</li>`;
}).join('');

$('#prList').innerHTML = PRACTICES.map((p, i) => `<li class="pr-item${i ? '' : ' on'}" data-i="${i}">
  <button class="pr-btn" aria-expanded="${!i}"><span class="pr-t">${esc(p.t)}</span><span class="pr-plus" aria-hidden="true"></span></button>
  <div class="pr-body"><div>
    <div class="pr-mimg"><img src="${p.img}" alt="" loading="lazy"></div>
    <p class="pr-lead">${esc(p.lead)}</p>
    <p class="pr-p">${esc(p.p)}</p>
    <p class="pr-cos mono">${esc(p.cos)}</p>
  </div></div>
</li>`).join('');
$('#prMedia').innerHTML = PRACTICES.map((p, i) => `<figure class="${i ? '' : 'on'}"><img src="${p.img}" alt="${esc(p.t)}" loading="lazy"><figcaption class="mono">${esc(p.t)}</figcaption></figure>`).join('');

$('#principles').innerHTML = PRINCIPLES.map(([t, p]) => `<div class="pp rise"><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join('');
const mq = VALUES.map(v => `<span>${esc(v)}</span>`).join('');
$('#marquee').innerHTML = mq + mq;

$('#cities').innerHTML = CITIES.map(c => `<article class="city rise${c.hq ? ' hq' : ''}">
  <video muted playsinline loop preload="none" poster="${c.img}"><source src="${c.vid}" type="video/mp4"></video>
  <img src="${c.img}" alt="${esc(c.n)}" loading="lazy">
  ${c.hq ? '<span class="city-tag mono">HQ</span>' : ''}
  <div class="city-meta"><div><h3>${esc(c.n)}</h3><p class="mono">${esc(c.s)}</p></div><time class="mono" data-tz="${c.tz}">--:--</time></div>
</article>`).join('');
$('#regions').innerHTML = REGIONS.map(([t, p]) => `<div class="rg rise"><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`).join('');

/* ---------------- CLOCKS ---------------- */
const fmt = tz => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date());
const tick = () => {
  $('#sgClock').textContent = 'SGT ' + fmt('Asia/Singapore');
  $$('time[data-tz]').forEach(t => { t.textContent = fmt(t.dataset.tz); });
};
tick(); setInterval(tick, 15000);

/* ---------------- SMOOTH SCROLL ---------------- */
let lenis = null;
if (!RM && typeof Lenis !== 'undefined') {
  lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothTouch: false });
  if (hasGsap) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
}
const scrollToEl = target => {
  const el = typeof target === 'string' ? $(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length < 2 && id !== '#') return;
  e.preventDefault();
  closeSheet();
  if (id === '#top' || id === '#') { lenis ? lenis.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0, behavior: 'smooth' }); return; }
  scrollToEl(id);
});

/* ---------------- NAV ---------------- */
const nav = $('#nav');
let lastY = 0;
const onScrollNav = () => {
  const y = scrollY;
  nav.classList.toggle('solid', y > 40);
  nav.classList.toggle('hide', y > lastY && y > innerHeight * .8 && !sheetOpen);
  lastY = y;
};
addEventListener('scroll', onScrollNav, { passive: true });
const burger = $('#burger'), sheet = $('#sheet');
let sheetOpen = false;
function closeSheet() {
  if (!sheetOpen) return;
  sheetOpen = false; sheet.hidden = true; burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu');
  lenis && lenis.start();
}
burger.addEventListener('click', () => {
  if (sheetOpen) return closeSheet();
  sheetOpen = true; sheet.hidden = false; burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Close menu');
  lenis && lenis.stop();
  if (hasGsap && !RM) gsap.from($$('#sheet nav a'), { yPercent: 60, opacity: 0, duration: .7, stagger: .05, ease: 'expo.out' });
});

/* ---------------- CURSOR + MAGNETIC ---------------- */
if (FINE && hasGsap) {
  const cur = $('#cursor'), label = $('#cursorLabel');
  const xTo = gsap.quickTo(cur, 'x', { duration: .25, ease: 'power3' });
  const yTo = gsap.quickTo(cur, 'y', { duration: .25, ease: 'power3' });
  addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY); }, { passive: true });
  document.addEventListener('pointerover', e => {
    const lab = e.target.closest('[data-cursor]');
    const hov = e.target.closest('a,button,select,input,textarea');
    if (lab) { label.textContent = lab.dataset.cursor; cur.classList.add('is-label'); cur.classList.remove('is-hover'); }
    else { cur.classList.remove('is-label'); cur.classList.toggle('is-hover', !!hov); }
  });
  document.addEventListener('pointerleave', () => gsap.to(cur, { opacity: 0, duration: .2 }));
  document.addEventListener('pointerenter', () => gsap.to(cur, { opacity: 1, duration: .2 }));

  $$('.magnetic').forEach(el => {
    const inner = el.querySelector('span');
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: dx * .25, y: dy * .35, duration: .5, ease: 'power3.out' });
      inner && gsap.to(inner, { x: dx * .12, y: dy * .15, duration: .5, ease: 'power3.out' });
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' });
      inner && gsap.to(inner, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.4)' });
    });
  });
}

/* ---------------- TEXT SPLITTING ---------------- */
const splitChars = el => { el.innerHTML = [...el.textContent].map(c => `<span class="ch">${c}</span>`).join(''); return $$('.ch', el); };
const splitWords = el => {
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.textContent = part; w.appendChild(i); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  return $$('.w>span', el);
};
const huntCh = splitChars($('#htHunt'));
const globalCh = splitChars($('#htGlobal'));
const wordSets = $$('[data-words]').map(el => ({ el, words: splitWords(el) }));

/* ---------------- LOADER + INTRO ---------------- */
let introDone = false;
const intro = () => {
  if (introDone) return; introDone = true;
  document.documentElement.classList.add('ready');
  const vid = $('#heroVid'); vid.play && vid.play().catch(() => {});
  if (!hasGsap || RM) return;
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from(huntCh, { yPercent: 110, duration: 1.4, stagger: .05 })
    .from(globalCh, { yPercent: -110, duration: 1.4, stagger: .04 }, '<.1')
    .from('#heroFilm', { opacity: 0, duration: 1.8, ease: 'power2.out' }, 0)
    .from('.hero-h .mask>span', { yPercent: 110, duration: 1.1, stagger: .1 }, '-=.9')
    .from('.hero-cta .btn, .hm-tl, .hm-tr, .scroll-hint', { opacity: 0, y: 16, duration: .9, stagger: .06 }, '-=.8');
};
(() => {
  const loader = $('#loader');
  setTimeout(() => { if (!introDone) { loader.style.display = 'none'; intro(); } }, 6000);
  if (!hasGsap || RM) { intro(); return; }
  const num = $('#loaderNum'), bar = $('#loaderBar');
  const st = { v: 0 };
  let videoReady = false;
  const vid = $('#heroVid');
  vid.addEventListener('canplay', () => { videoReady = true; }, { once: true });
  if (vid.readyState >= 3) videoReady = true;
  const tl = gsap.timeline();
  tl.from('.loader-word span', { yPercent: 100, opacity: 0, duration: .8, stagger: .1, ease: 'expo.out' })
    .to(st, { v: 86, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { num.textContent = Math.round(st.v); bar.style.width = st.v + '%'; } }, 0)
    .add(() => {
      const finish = () => gsap.timeline()
        .to(st, { v: 100, duration: .35, onUpdate: () => { num.textContent = Math.round(st.v); bar.style.width = st.v + '%'; } })
        .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' })
        .add(intro, '-=.55')
        .set(loader, { display: 'none' });
      if (videoReady) finish();
      else { let done = false; const go = () => { if (!done) { done = true; finish(); } }; vid.addEventListener('canplay', go, { once: true }); setTimeout(go, 1800); }
    });
})();

/* ---------------- SCROLL ANIMATIONS ---------------- */
if (hasGsap && !RM) {
  const mm = gsap.matchMedia();

  /* hero: type splits, film opens to full screen, then the house line */
  mm.add({ desk: '(min-width: 641px)', mob: '(max-width: 640px)' }, ctx => {
    const desk = ctx.conditions.desk;
    gsap.set('#heroFilm', { clipPath: desk ? 'inset(14% 20% 14% 20%)' : 'inset(26% 6% 30% 6%)' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom bottom', scrub: .8 } });
    tl.to('#heroFilm', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: .5 }, 0)
      .to('#heroVid', { scale: 1, ease: 'none', duration: .5 }, 0)
      .to('#htHunt', { xPercent: -45, ease: 'power2.in', duration: .45 }, 0)
      .to('#htGlobal', { xPercent: 45, ease: 'power2.in', duration: .45 }, 0)
      .to(huntCh, { yPercent: i => -40 - i * 25, opacity: 0, ease: 'power2.in', duration: .4, stagger: .015 }, .05)
      .to(globalCh, { yPercent: i => 40 + i * 18, opacity: 0, ease: 'power2.in', duration: .4, stagger: .012 }, .05)
      .to('.hero-meta', { opacity: 0, y: -40, ease: 'power1.in', duration: .25 }, 0)
      .to('.hero-shade', { opacity: .55, duration: .5 }, 0)
      .fromTo('#heroReveal', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, ease: 'power3.out', duration: .3 }, .55)
      .to({}, { duration: .2 });
  });

  /* word reveals: once, going down; already-passed sections show immediately */
  wordSets.forEach(({ el, words }) => {
    gsap.set(words, { yPercent: 110 });
    ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true,
      onEnter: () => gsap.to(words, { yPercent: 0, duration: 1.1, stagger: .035, ease: 'expo.out' }) });
  });
  $$('.rise').forEach(el => {
    gsap.set(el, { opacity: 0, y: 40 });
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }) });
  });
  $$('.work').forEach((el, i) => {
    gsap.set(el, { opacity: 0, y: 60 });
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 1.1, delay: (i % 2) * .06, ease: 'expo.out' }) });
  });

  /* count-ups */
  $$('[data-count]').forEach(el => {
    const n = +el.dataset.count, suf = el.dataset.suffix || '', o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(o, { v: n, duration: 1.8, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v) + suf; } }) });
  });

  /* contact heading */
  gsap.set('.contact-h .mask>span', { yPercent: 110 });
  ScrollTrigger.create({ trigger: '.contact-h', start: 'top 80%', once: true,
    onEnter: () => gsap.to('.contact-h .mask>span', { yPercent: 0, duration: 1.3, stagger: .12, ease: 'expo.out' }) });

  /* about parallax */
  gsap.to('[data-parallax]', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.about-hero', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.foot-word', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  /* featured: media widens, steps change with progress (sticky, never JS-pinned) */
  mm.add('(min-width: 901px)', () => {
    const steps = $$('.ft-step'), bar = $('#ftBar');
    let cur = 0;
    gsap.fromTo('.ft-media', { clipPath: 'inset(22% 10% 22% 58%)' }, { clipPath: 'inset(8% 4% 8% 50%)', ease: 'none',
      scrollTrigger: { trigger: '#featured', start: 'top bottom', end: 'top top', scrub: true } });
    gsap.fromTo('#ftImg', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#featured', start: 'top bottom', end: 'bottom bottom', scrub: true } });
    const st = ScrollTrigger.create({ trigger: '#featured', start: 'top top', end: 'bottom bottom',
      onUpdate: s => {
        bar.style.transform = `scaleX(${s.progress})`;
        const i = Math.min(steps.length - 1, Math.floor(s.progress * steps.length));
        if (i !== cur) { steps[cur].classList.remove('on'); steps[i].classList.add('on'); cur = i; }
      } });
    return () => { st.kill(); steps.forEach((s, i) => s.classList.toggle('on', !i)); };
  });
}

/* ---------------- WORKS: hover preview + case overlay ---------------- */
const peek = $('#peek'), peekIn = $('#peekIn');
peekIn.innerHTML = COMPANIES.map((c, i) => (c.vid
  ? `<video data-i="${i}" muted playsinline loop preload="none" poster="${c.img}"><source src="${c.vid}" type="video/mp4"></video>`
  : `<img class="ph" data-i="${i}" src="${c.img}" alt="" loading="lazy">`) + (c.logo ? `<img class="peek-logo" data-l="${i}" src="${c.logo}" alt="">` : '')).join('');
if (FINE && hasGsap) {
  const px = gsap.quickTo(peek, 'x', { duration: .6, ease: 'power3' });
  const py = gsap.quickTo(peek, 'y', { duration: .6, ease: 'power3' });
  const pr = gsap.quickTo(peek, 'rotation', { duration: .8, ease: 'power3' });
  let lx = 0;
  addEventListener('pointermove', e => { px(e.clientX); py(e.clientY); pr(gsap.utils.clamp(-8, 8, (e.clientX - lx) * .4)); lx = e.clientX; }, { passive: true });
  const list = $('#worksList');
  list.addEventListener('pointerover', e => {
    const b = e.target.closest('.work-btn'); if (!b) return;
    const i = b.dataset.i;
    peek.classList.add('on');
    $$('[data-i]', peekIn).forEach(m => {
      const on = m.dataset.i === i; m.classList.toggle('on', on);
      if (m.tagName === 'VIDEO') { if (on) m.play().catch(() => {}); else m.pause(); }
    });
    $$('[data-l]', peekIn).forEach(m => m.classList.toggle('on', m.dataset.l === i));
  });
  list.addEventListener('pointerleave', () => { peek.classList.remove('on'); $$('video', peekIn).forEach(v => v.pause()); });
}

const caseEl = $('#case'), caseScroll = $('#caseScroll');
let caseIdx = -1, lastFocus = null;
const renderCase = i => {
  const c = COMPANIES[i], next = COMPANIES[(i + 1) % COMPANIES.length];
  $('#caseHero').innerHTML = `${c.vid ? `<video muted playsinline loop autoplay poster="${c.img}"><source src="${c.vid}" type="video/mp4"></video>` : `<img src="${c.img}" alt="">`}
    <div class="wrap"><p class="mono case-cat">${esc(c.cat)}</p><h2 class="case-title" id="caseTitle">${esc(c.short || c.name)}</h2></div>`;
  $('#caseBody').innerHTML = `<aside class="case-side">
      <dl>
        <div><dt class="mono">Company</dt><dd>${esc(c.full || c.name)}</dd></div>
        <div><dt class="mono">Sector</dt><dd>${esc(c.cat)}</dd></div>
        <div><dt class="mono">Location</dt><dd>${esc(c.loc)}</dd></div>
      </dl>
      ${c.site ? `<a class="btn btn-line" href="${c.site}" target="_blank" rel="noopener"><span>Visit ${esc(c.short || c.name)}</span><i>&nearr;</i></a>` : ''}
    </aside>
    <div class="case-main">
      <h3 class="case-head">${esc(c.head)}</h3>
      ${c.body.map(p => `<p>${esc(p)}</p>`).join('')}
      <ul class="chips">${c.chips.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    </div>
    <div class="case-next"><span class="mono">Next company</span><button data-next="${(i + 1) % COMPANIES.length}">${esc(next.short || next.name)} &rarr;</button></div>`;
  caseScroll.scrollTop = 0;
  if (hasGsap && !RM) {
    gsap.from('.case-title', { yPercent: 60, opacity: 0, duration: 1.1, ease: 'expo.out', delay: .25 });
    gsap.from('.case-body > *', { y: 50, opacity: 0, duration: 1, stagger: .08, ease: 'expo.out', delay: .35 });
  }
};
const openCase = i => {
  caseIdx = i; lastFocus = document.activeElement;
  renderCase(i);
  caseEl.hidden = false;
  lenis && lenis.stop();
  document.documentElement.style.overflow = 'hidden';
  peek.classList.remove('on');
  if (hasGsap && !RM) gsap.fromTo(caseEl, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'expo.inOut' });
  else caseEl.style.clipPath = 'none';
  setTimeout(() => $('#caseClose').focus(), 50);
};
const closeCase = () => {
  if (caseEl.hidden) return;
  const done = () => { caseEl.hidden = true; $('#caseHero').innerHTML = ''; document.documentElement.style.overflow = ''; lenis && lenis.start(); lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); };
  if (hasGsap && !RM) gsap.to(caseEl, { clipPath: 'inset(0 0 100% 0)', duration: .8, ease: 'expo.inOut', onComplete: done });
  else done();
};
$('#worksList').addEventListener('click', e => { const b = e.target.closest('.work-btn'); if (b) openCase(+b.dataset.i); });
$('#caseClose').addEventListener('click', closeCase);
caseEl.addEventListener('click', e => {
  const n = e.target.closest('[data-next]');
  if (!n) return;
  const i = +n.dataset.next;
  if (hasGsap && !RM) gsap.to(caseScroll, { opacity: 0, duration: .3, onComplete: () => { caseIdx = i; renderCase(i); gsap.to(caseScroll, { opacity: 1, duration: .4 }); } });
  else { caseIdx = i; renderCase(i); }
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeCase(); closeSheet(); }
  if (e.key === 'Tab' && !caseEl.hidden) {
    const f = $$('button, a[href]', caseEl); if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
});

/* ---------------- PRACTICE accordion ---------------- */
const prItems = $$('.pr-item'), prFigs = $$('#prMedia figure');
let prCur = 0;
const setPr = i => {
  if (i === prCur) return;
  prItems[prCur].classList.remove('on'); prItems[prCur].querySelector('.pr-btn').setAttribute('aria-expanded', 'false');
  prItems[i].classList.add('on'); prItems[i].querySelector('.pr-btn').setAttribute('aria-expanded', 'true');
  prFigs.forEach(f => f.classList.remove('was'));
  prFigs[prCur].classList.replace('on', 'was');
  prFigs[i].classList.add('on');
  prCur = i;
  setTimeout(() => hasGsap && ScrollTrigger.refresh(), 650);
};
prItems.forEach((it, i) => {
  it.querySelector('.pr-btn').addEventListener('click', () => setPr(i));
  if (FINE) it.addEventListener('pointerenter', () => setPr(i));
});

/* ---------------- CITY videos ---------------- */
$$('.city').forEach(c => {
  const v = $('video', c);
  if (FINE) {
    c.addEventListener('pointerenter', () => { v.play().catch(() => {}); });
    c.addEventListener('pointerleave', () => v.pause());
  }
});
if (!FINE && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = $('video', e.target);
    if (e.isIntersecting && e.intersectionRatio > .6) { e.target.classList.add('play'); v.play().catch(() => {}); }
    else { e.target.classList.remove('play'); v.pause(); }
  }), { threshold: [0, .6] });
  $$('.city').forEach(c => io.observe(c));
}
/* hero video pauses off-screen */
if ('IntersectionObserver' in window) {
  const hv = $('#heroVid');
  new IntersectionObserver(([e]) => { e.isIntersecting ? hv.play().catch(() => {}) : hv.pause(); }).observe($('#hero'));
}

/* ---------------- CONTACT background: flow field of dots ---------------- */
(() => {
  const cv = $('#contactFx'); if (!cv || RM) return;
  const ctx = cv.getContext('2d');
  let w, h, dpr, pts = [], on = false, mx = -9999, my = -9999, t = 0;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(900, (w * h) / (FINE ? 1500 : 3000)));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, a: Math.random() }));
  };
  const frame = () => {
    if (!on) return;
    t += .003;
    ctx.fillStyle = 'rgba(14,14,14,.18)'; ctx.fillRect(0, 0, w, h);
    for (const p of pts) {
      const ang = Math.sin(p.x * .004 + t) * 2 + Math.cos(p.y * .005 - t) * 2;
      let vx = Math.cos(ang) * .7, vy = Math.sin(ang) * .7;
      const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
      if (d2 < 22000) { const f = (22000 - d2) / 22000; vx += dx * .02 * f; vy += dy * .02 * f; }
      p.x += vx; p.y += vy;
      if (p.x < 0 || p.x > w || p.y < 0 || p.y > h) { p.x = Math.random() * w; p.y = Math.random() * h; }
      ctx.fillStyle = p.a > .85 ? 'rgba(255,90,31,.9)' : 'rgba(242,239,233,.35)';
      ctx.fillRect(p.x, p.y, 1.4, 1.4);
    }
    requestAnimationFrame(frame);
  };
  size(); addEventListener('resize', size);
  const sec = $('#contact');
  sec.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  sec.addEventListener('pointerleave', () => { mx = my = -9999; });
  new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(frame); }).observe(sec);
})();

/* ---------------- FORM (mailto, no backend) ---------------- */
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.currentTarget, note = $('#formNote');
  let ok = true;
  $$('input,textarea', f).forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.parentElement.classList.toggle('err', bad); if (bad) ok = false; });
  if (!ok) { note.textContent = 'Please fill in every field with a valid email.'; return; }
  const d = new FormData(f);
  const body = `Name: ${d.get('name')}\nEmail: ${d.get('email')}\nTopic: ${d.get('topic')}\n\n${d.get('message')}`;
  location.href = `mailto:hello@huntglobal.co?subject=${encodeURIComponent(d.get('topic') + ' — ' + d.get('name'))}&body=${encodeURIComponent(body)}`;
  note.textContent = 'Opening your email app…';
});

addEventListener('load', () => hasGsap && ScrollTrigger.refresh());
})();
