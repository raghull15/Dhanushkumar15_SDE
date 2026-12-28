'use strict';
const $ = s => document.querySelector(s);
const load = k => { try { return localStorage.getItem(k); } catch { return null; } };
const store = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const P = [
 ['ShareNear', 'Community resource sharing: connects donors with shelters, with SOS requests and an admin dashboard.', ['Flutter','Firebase','Cloud Firestore','Cloud Messaging','Cloudinary','Vercel'], ['Resource donation and discovery','SOS for urgent requests','Admin monitoring, verification and safety'], 'https://sharenear-app.web.app/'],
 ['Agentic Loop', 'AI chatbot generator that lets businesses train chatbots on their PDFs, links, spreadsheets and documents.', ['RAG','LLM','Python','Flask','MySQL','React','MongoDB','Node.js','FAISS'], ['Business supplies its sources','Retrieval runs over that data','A language model answers from the context']],
 ['AI Contract Generator', 'Creates customised legal contracts from user inputs.', ['Hugging Face','Java','MySQL','Spring Boot','React'], ['AI template customisation','Smart clause suggestions']],
 ['RationChain', 'Secure, immutable government ration distribution on a custom Python blockchain.', ['Python','Blockchain','Cryptographic hashing'], ['Identity verification','Cryptographically hashed records','Real-time analytics dashboard'], 'https://ration-shop-chain.onrender.com/'],
 ['Shoplane', 'Full-stack e-commerce mobile app.', ['Flutter','Firebase','Cloudinary'], ['Admin dashboard','Cloudinary image handling','Real-time order updates'], 'https://shoplon-2cbd5.web.app/']
];
const need = ['Getting donated resources to the shelters that need them.', 'Letting a business build a chatbot on its own documents.', 'Drafting customised legal contracts.', 'Making ration distribution records tamper-resistant.', 'Selling and managing products from a mobile app.'];
$('#plist').innerHTML = P.map(([n,d,t,f,u], i) => `<article class="project"><h3>${n}</h3><div><p class="big">${need[i]}</p><p>${d}</p><ul>${f.map(x => `<li>${x}</li>`).join('')}</ul><p class="tech">${t.join(', ')}</p>${u ? `<a class="btn" href="${u}" target="_blank" rel="noopener">Live demo</a>` : ''}</div></article>`).join('');
const S = { 'Mobile engineering': { Flutter:'UI toolkit for cross-platform apps. Used at Revstar, Fellow Founder and in Shoplane.', Dart:'The language behind Flutter apps.' }, 'Backend engineering': { PHP:'Server-side language used for company web platforms at Revstar.', Laravel:'PHP framework used for web development at Revstar.' }, Programming: { Python:'Used at Revstar and in the RationChain blockchain.', JavaScript:'Used for web development at K-Loop.' }, Database: { MySQL:'Relational database used at Revstar and in Agentic Loop.' }, 'AI and development': { 'Prompt Engineering':'Writing and refining instructions for language models.' } };
$('#skills').innerHTML = Object.entries(S).map(([g,o]) => `<div><h3>${g}</h3>${Object.keys(o).map(k => `<button class="btn" data-k="${k}">${k}</button>`).join('')}</div>`).join('');
const all = Object.assign({}, ...Object.values(S));
$('#skills').onclick = e => { const b = e.target.closest('button'); if (!b) return; document.querySelectorAll('#skills button').forEach(x => x.classList.toggle('on', x === b)); $('#sinfo').textContent = all[b.dataset.k]; };

const root = document.documentElement, bulb = $('#bulb');
bulb.setAttribute('aria-pressed', root.dataset.lit === '1');
bulb.onclick = () => { const on = root.dataset.lit !== '1'; root.dataset.lit = on ? '1' : '0'; store('dk-lit', root.dataset.lit); bulb.setAttribute('aria-pressed', on); bulb.classList.remove('pull'); void bulb.offsetWidth; bulb.classList.add('pull'); };

let taps = 0;
$('#emblem').onclick = () => { if (++taps === 5) { document.body.classList.add('secret'); $('.title').textContent = 'Secret unlocked'; } };

const info = {
  help: 'Commands: about, experience, projects, skills, contact, clear',
  about: 'Dhanush Kumar, software developer and MCA graduate in Chennai.',
  experience: 'Software Developer, Revstar Solution Pvt Ltd (September 2026 – Present). Earlier: K-Loop.in and Fellow Founder internships.',
  projects: P.map(p => p[0]).join(', '),
  skills: Object.keys(all).join(', '),
  contact: 'dhanushkumarr1508@gmail.com | github.com/raghull15',
  blueprint: 'Quantum message: every great system begins with one clear blueprint.',
  assemble: 'Flutter, Laravel, Python and MySQL, assembled.'
};
const past = []; let at = 0;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function say(text) {
  const p = document.createElement('p'); $('#out').append(p); let i = 0;
  (function type() { i = still ? text.length : i + 2; p.textContent = text.slice(0, i); $('#out').scrollTop = 1e6; if (i < text.length) setTimeout(type, 12); })();
}
$('#cli').onsubmit = e => {
  e.preventDefault(); const c = $('#cmd').value.trim().toLowerCase(); $('#cmd').value = ''; if (!c) return;
  past.push(c); at = past.length;
  if (c === 'clear') { $('#out').textContent = ''; return; }
  say('> ' + c + '\n' + (Object.hasOwn(info, c) ? info[c] : 'Unknown command. Type help.'));
};
$('#cmd').onkeydown = e => { if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return; e.preventDefault(); at = Math.max(0, Math.min(past.length, at + (e.key === 'ArrowUp' ? -1 : 1))); e.target.value = past[at] || ''; };
say('Welcome to the command center. This is a portfolio simulation. Type help.');

const cv = $('#game'), g = cv.getContext('2d');
let y, v, rocks, orbs, score, time, next, last, raf = 0, best = +load('dk-quantum') || 0;
function draw() {
  g.fillStyle = '#071f19'; g.fillRect(0,0,640,300);
  g.strokeStyle = '#0b3d2e'; for (let x = -((time || 0) * 2 % 40); x < 640; x += 40) { g.beginPath(); g.moveTo(x,250); g.lineTo(x - 60,300); g.stroke(); }
  g.fillStyle = '#c4cbc8'; g.fillRect(0,250,640,3);
  rocks.forEach(r => { g.fillStyle = '#8d9793'; g.beginPath(); g.moveTo(r.x,250); g.lineTo(r.x + 14, 250 - r.h); g.lineTo(r.x + 28,250); g.fill(); });
  g.fillStyle = '#36b879'; orbs.forEach(o => { g.beginPath(); g.arc(o.x,o.y,8,0,7); g.fill(); });
  const c = $('#hero').value; g.fillStyle = c; g.fillRect(70,y + 14,22,24); g.beginPath(); g.arc(81,y + 7,9,0,7); g.fill();
  g.fillRect(72,y + 38,7,10); g.fillRect(84,y + 38,7,10); g.beginPath(); g.moveTo(70,y + 16); g.lineTo(48,y + 40); g.lineTo(70,y + 34); g.fill();
  g.fillStyle = '#071f19'; g.fillRect(79,y + 5,10,3);
  g.fillStyle = '#e7ece9'; g.font = '600 20px Inter,sans-serif'; g.fillText(`Score ${Math.floor(score)}   Best ${best}`,16,30);
}
function reset() { y = 202; v = 0; rocks = []; orbs = []; score = 0; time = 0; next = 70; }
function finish(title) {
  cancelAnimationFrame(raf); raf = 0; best = Math.max(best, Math.floor(score)); store('dk-quantum', best); draw();
  $('#msg').textContent = `${title}. Score ${Math.floor(score)}`; $('#over').hidden = false; $('#share').hidden = false; $('#play').textContent = 'Play again';
}
function frame(t) {
  const k = Math.min((t - last) / 16.7, 2) || 1; last = t; time += k; score += k / 10;
  const speed = 5 + Math.min(time / 600, 6);
  v += .65 * k; y = Math.min(202, y + v * k);
  if ((next -= k) <= 0) { rocks.push({ x:640, h:25 + Math.random() * 30 }); orbs.push({ x:800, y:110 + Math.random() * 110 }); next = 55 + Math.random() * 45; }
  rocks.forEach(r => r.x -= speed * k); orbs.forEach(o => o.x -= speed * k);
  orbs = orbs.filter(o => { if (Math.abs(o.x - 81) < 18 && Math.abs(o.y - (y + 24)) < 30) { score += 10; return false; } return o.x > -10; });
  rocks = rocks.filter(r => r.x > -30);
  if (rocks.some(r => r.x + 6 < 90 && r.x + 22 > 72 && y + 48 > 254 - r.h)) return finish('Game over');
  draw(); raf = requestAnimationFrame(frame);
}
const jump = () => { if (raf && y >= 202) v = -12; };
$('#play').onclick = () => { cancelAnimationFrame(raf); reset(); $('#over').hidden = true; $('#share').hidden = true; last = performance.now(); raf = requestAnimationFrame(frame); cv.focus(); };
cv.tabIndex = 0; cv.onpointerdown = jump;
addEventListener('keydown', e => { if ((e.code === 'Space' || e.code === 'ArrowUp') && raf && !e.target.matches('input,select')) { e.preventDefault(); jump(); } });
new IntersectionObserver(([e]) => { if (!e.isIntersecting && raf) finish('Run paused and ended'); }).observe(cv);
$('#share').onclick = async e => { const text = `I scored ${Math.floor(score)} in Quantum Run! ${location.href}`; try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); e.target.textContent = 'Copied'; } } catch {} };
$('#hero').onchange = () => { if (!raf) draw(); };
reset(); draw();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }));
document.querySelectorAll('.job,.project,#journey li').forEach(x => { x.classList.add('rv'); io.observe(x); });

$('#req').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, t = $('#toast'), b = f.querySelector('button'), c = window.ENV || {};
  b.disabled = true; t.textContent = 'Sending…';
  try {
    if (!c.key || !c.svc || !c.tpl) throw new Error('Email is not configured');
    await emailjs.sendForm(c.svc, c.tpl, f, { publicKey: c.key });
    t.textContent = 'Message sent.'; f.reset();
  } catch (err) { console.error(err); t.textContent = 'Message not sent. Please email me directly.'; }
  b.disabled = false;
});


const menu = $('#menu'), burger = $('#burger');
burger.onclick = () => { menu.showModal(); burger.setAttribute('aria-expanded', 'true'); };
$('#shut').onclick = () => menu.close();
menu.addEventListener('close', () => burger.setAttribute('aria-expanded', 'false'));
menu.addEventListener('click', e => {
  if (e.target === menu) return menu.close(); // backdrop
  const a = e.target.closest('a'); if (!a) return;
  e.preventDefault(); menu.close();
  const t = $(a.hash);
  requestAnimationFrame(() => {
    t.scrollIntoView(); history.replaceState(null, '', a.hash);
    t.tabIndex = -1; t.focus({ preventScroll: true });
    t.classList.remove('arrive'); void t.offsetWidth; t.classList.add('arrive');
  });
});

const portrait = $('.portrait');
if (portrait) {
  const frameEl = portrait.querySelector('.frame');
  const calm = () => { portrait.classList.remove('active'); frameEl.style.removeProperty('--rx'); frameEl.style.removeProperty('--ry'); };
  portrait.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || still) return;
    const r = portrait.getBoundingClientRect();
    portrait.classList.add('active');
    frameEl.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg');
    frameEl.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 10 + 'deg');
  });
  portrait.addEventListener('pointerleave', calm);
  const img = frameEl.querySelector('img'), disp = $('#water feDisplacementMap');
  let splash = 0;
  portrait.addEventListener('click', e => {
    if (still) return;
    const r = frameEl.getBoundingClientRect(), x = e.detail ? e.clientX - r.left : r.width / 2, y = e.detail ? e.clientY - r.top : r.height / 2;
    for (let i = 0; i < 26; i++) {
      const d = document.createElement('b'), a = Math.random() * 6.28, far = 30 + Math.random() * 100;
      d.className = 'drop'; d.style.cssText = `left:${x}px;top:${y}px;--x:${Math.cos(a) * far}px;--y:${Math.sin(a) * far}px;--s:${4 + Math.random() * 9}px`;
      frameEl.append(d); setTimeout(() => d.remove(), 900);
    }
    cancelAnimationFrame(splash); img.style.filter = 'url(#water)';
    const t0 = performance.now();
    (function ripple(t) {
      const p = Math.max(0, Math.min(1, (t - t0) / 1100));
      disp.setAttribute('scale', 45 * (1 - p) * Math.abs(Math.cos(p * 9)));
      if (p < 1) splash = requestAnimationFrame(ripple); else img.style.filter = '';
    })(t0);
  });
  new IntersectionObserver(([e]) => portrait.classList.toggle('paused', !e.isIntersecting)).observe(portrait);
}

const LINKEDIN = ''; // paste your LinkedIn profile URL between the quotes
if (LINKEDIN) { $('#linkedin').href = LINKEDIN; $('#linkedin').hidden = false; }
matchMedia('(min-width: 700px)').addEventListener('change', e => { if (e.matches) menu.close(); });
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.querySelectorAll('.links a').forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-40% 0px -55%' });
document.querySelectorAll('main > *').forEach(s => spy.observe(s));

// text gathers out of smoke
function conjure(el, letters) {
  if (still) return;
  const text = el.textContent; let n = 0;
  el.setAttribute('aria-label', text); el.textContent = '';
  text.split(' ').forEach((word, w) => {
    const box = document.createElement('span'); box.className = 'word'; box.ariaHidden = 'true';
    (letters ? [...word] : [word]).forEach(ch => {
      const s = document.createElement('span'); s.className = 'dust'; s.textContent = ch;
      s.style.cssText = `--x:${Math.random() * 60 - 10}px;--y:${Math.random() * -50 + 10}px;--d:${n++ * (letters ? 45 : 35)}ms`;
      box.append(s);
    });
    if (w) el.append(' '); el.append(box);
  });
}
conjure($('#home h1'), true); conjure($('.title'), true); conjure($('.quote'), false);
const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { conjure(e.target, true); reveal.unobserve(e.target); } }), { threshold: 1 });
document.querySelectorAll('section h2').forEach(x => reveal.observe(x));
