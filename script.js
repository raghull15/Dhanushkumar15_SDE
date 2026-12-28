'use strict';
const $ = s => document.querySelector(s);
const chips = a => `<div class="chips">${a.map(t => `<i>${t}</i>`).join('')}</div>`;
const P = [
 ['ShareNear', 'Community resource sharing: connects donors with shelters, with SOS requests and an admin dashboard.', ['Flutter','Firebase','Cloud Firestore','Cloud Messaging','Cloudinary','Vercel'], ['Resource donation and discovery','SOS for urgent requests','Admin monitoring, verification and safety'], 'https://sharenear-app.web.app/'],
 ['Agentic Loop', 'AI chatbot generator that lets businesses train chatbots on their PDFs, links, spreadsheets and documents.', ['RAG','LLM','Python','Flask','MySQL','React','MongoDB','Node.js','FAISS'], ['Business supplies its sources','Retrieval runs over that data','A language model answers from the context']],
 ['AI Contract Generator', 'Creates customised legal contracts from user inputs.', ['Hugging Face','Java','MySQL','Spring Boot','React'], ['AI template customisation','Smart clause suggestions']],
 ['RationChain', 'Secure, immutable government ration distribution on a custom Python blockchain.', ['Python','Blockchain','Cryptographic hashing'], ['Identity verification','Cryptographically hashed records','Real-time analytics dashboard'], 'https://ration-shop-chain.onrender.com/'],
 ['Shoplane', 'Full-stack e-commerce mobile app.', ['Flutter','Firebase','Cloudinary'], ['Admin dashboard','Cloudinary image handling','Real-time order updates'], 'https://shoplon-2cbd5.web.app/']
];
const S = { Languages:['Dart','Python','JavaScript','HTML5','CSS3'], Frontend:['Flutter','ReactJS'], Backend:['Node.js','Flask','REST APIs'], Data:['MySQL','MongoDB','Firebase'], 'Cloud and DevOps':['AWS','Docker','Git / GitHub'], AI:['RAG systems','LLM integration'], Other:['Provider','Bloc','Figma / UI design','Blockchain'] };
const X = [
 ['Software Developer Intern, K-Loop.in', 'Dec 2025 to May 2026, Chennai', 'Full-stack web apps with responsive frontends and backend APIs. High-fidelity prototypes and reusable UI components. Sprint planning and code reviews in an Agile team.', ['React','Node.js','MongoDB','RAG']],
 ['Flutter Developer Intern, Fellow Founder', 'Mar 2025 to Aug 2025, Chennai', 'Cross-platform mobile apps for multiple client projects. Provider and Bloc state management, REST API integration, performance optimisation, Git code reviews.', ['Flutter','Dart','Firebase','Figma']]
];
$('#plist').innerHTML = P.map(([n,d,t,f,u]) => `<article class="row rv"><h3>${n}</h3><div><p class="big">${d}</p><ul>${f.map(x => `<li>${x}</li>`).join('')}</ul><p class="tech">${t.join(', ')}</p>${u ? `<a href="${u}" target="_blank" rel="noopener">Visit live site</a>` : ''}</div></article>`).join('');
$('#slist').innerHTML = Object.entries(S).map(([g,a]) => `<div class="row rv"><h3>${g}</h3><p>${a.join(', ')}</p></div>`).join('');
$('#xlist').innerHTML = X.map(([r,w,d,k]) => `<article class="row rv"><p class="tech">${w}</p><div><h3>${r}</h3><p>${d}</p><p class="tech">${k.join(', ')}</p></div></article>`).join('');
$('#certs').textContent = 'Certifications: Generative AI, Flutter Development, ReactJS Development, AWS Fundamentals, Python Programming, UI/UX Design, Power BI.';
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }));
document.querySelectorAll('.rv').forEach(el => io.observe(el));

const load = k => { try { return localStorage.getItem(k); } catch { return null; } };
const store = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };

const root = document.documentElement;
const label = () => $('#theme').textContent = root.dataset.theme === 'dark' ? 'Light' : 'Dark';
$('#theme').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; store('dk-theme', root.dataset.theme); label(); };
label();

function clock() {
  const d = new Date(), day = d.toLocaleDateString([], { weekday:'short', day:'numeric', month:'short' });
  $('#clock').innerHTML = `<span>${day} </span>${d.toLocaleTimeString([], { hour:'numeric', minute:'2-digit' })}`;
}
clock(); setInterval(clock, 1000);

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

$('#edc').textContent = $('#certs').textContent;
let muted = load('dk-mute') === '1', ac;
function beep(f, len = .06) {
  if (muted) return;
  ac ||= new AudioContext();
  const o = ac.createOscillator(), g = ac.createGain();
  o.frequency.value = f; g.gain.setValueAtTime(.08, ac.currentTime); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + len);
  o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + len);
}
const muteText = () => $('#mute').textContent = muted ? 'Sound off' : 'Sound on';
$('#mute').onclick = () => { muted = !muted; store('dk-mute', muted ? '1' : '0'); muteText(); }; muteText();
$('#bulb').onclick = e => { const b = e.currentTarget; b.classList.remove('pull'); void b.offsetWidth; b.classList.add('pull'); beep(520); $('#theme').click(); };
$('#copy').onclick = async e => {
  try { await navigator.clipboard.writeText('dhanushkumarr1508@gmail.com'); e.target.textContent = 'Email copied'; }
  catch { e.target.textContent = 'dhanushkumarr1508@gmail.com'; }
};

// windows and dock
document.body.classList.add('js');
const wins = [...document.querySelectorAll('main > header, main > section')];
const desktop = () => innerWidth > 900;
let z = 1;
function show(id) {
  const w = document.getElementById(id); if (!w) return;
  if (!desktop()) wins.forEach(x => x.classList.remove('open'));
  w.classList.add('open'); w.style.zIndex = ++z; document.body.dataset.page = id;
  w.querySelectorAll('.rv').forEach(x => x.classList.add('in'));
  if (!desktop()) scrollTo(0, 0);
  if (id !== 'game') stop();
  document.querySelectorAll('#dock a').forEach(a => a.classList.toggle('on', a.hash === '#' + id));
}
wins.forEach((w, n) => {
  const bar = document.createElement('div'); bar.className = 'bar';
  bar.innerHTML = `<button class="x" aria-label="Close window"></button><button class="m" aria-label="Minimize window"></button><button class="f" aria-label="Maximize window"></button><span>${w.id === 'home' ? 'Welcome' : w.querySelector('h2').textContent}</span>`;
  w.prepend(bar);
  w.style.setProperty('--n', n % 4);
  const close = () => { w.classList.remove('open', 'max'); if (w.id === 'game') stop(); if (!desktop()) show('home'); };
  bar.children[0].onclick = bar.children[1].onclick = close;
  bar.children[2].onclick = () => w.classList.toggle('max');
  w.addEventListener('pointerdown', () => w.style.zIndex = ++z);
  bar.onpointerdown = e => {
    if (e.target.tagName === 'BUTTON' || !desktop() || w.classList.contains('max')) return;
    const x = e.clientX - w.offsetLeft, y = e.clientY - w.offsetTop;
    bar.setPointerCapture(e.pointerId);
    bar.onpointermove = m => { w.style.left = Math.max(0, Math.min(innerWidth - 80, m.clientX - x)) + 'px'; w.style.top = Math.max(0, Math.min(innerHeight - 160, m.clientY - y)) + 'px'; };
    bar.onpointerup = () => bar.onpointermove = null;
  };
});
const icons = { home:['Home','M4 11l8-7 8 7v9h-5v-6H9v6H4z'], about:['About','M12 12a4 4 0 100-8 4 4 0 000 8zm-8 8c1-8 15-8 16 0z'], projects:['Work','M3 5h7l2 3h9v11H3z'], skills:['Skills','M13 2L5 14h6l-1 8 9-13h-6z'], resumewin:['Resume','M6 2h9l4 4v16H6zm3 9h7m-7 4h7'], game:['Duck','M5 13c0 9 14 9 15-1l-7 1c4-3 3-9-2-9s-5 6-2 8zm9-6l5 1-5 2'], contact:['Contact','M3 6h18v12H3zm0 0l9 7 9-7'] };
$('#dock').innerHTML = Object.entries(icons).map(([id,[t,d]]) => `<a href="#${id}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg><span>${t}</span></a>`).join('');
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); show(a.hash.slice(1)); history.replaceState(null, '', a.hash); });
$('#dock').onpointermove = e => { if (!desktop() || matchMedia('(prefers-reduced-motion: reduce)').matches) return; document.querySelectorAll('#dock a').forEach(a => { const r = a.getBoundingClientRect(); a.style.setProperty('--s', 1 + Math.max(0, 1 - Math.abs(e.clientX - r.x - r.width / 2) / 120) * .45); }); };
$('#dock').onpointerleave = () => document.querySelectorAll('#dock a').forEach(a => a.style.removeProperty('--s'));

// Duck Dash
const cv = $('#duck'), g = cv.getContext('2d');
let y = 220, v = 0, pipes = [], score = 0, raf = 0, last = 0, spawn = 0, best = +load('dk-duck') || 0;
function draw() {
  g.fillStyle = '#bfe3f2'; g.fillRect(0, 0, 360, 480);
  g.fillStyle = '#4f8a54'; pipes.forEach(p => { g.fillRect(p.x, 0, 54, p.gap); g.fillRect(p.x, p.gap + 150, 54, 480); });
  g.fillStyle = '#3f7fa8'; g.fillRect(0, 456, 360, 24);
  const oval = (x, oy, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, oy, rx, ry, 0, 0, 7); g.fill(); };
  oval(80, y, 20, 15, '#ffd23f'); oval(94, y - 13, 12, 12, '#ffd23f'); oval(108, y - 11, 9, 4, '#f08a24');
  oval(98, y - 16, 2.5, 2.5, '#222'); oval(74, y + (v < 0 ? -5 : 3), 11, 7, '#e9b51f');
  g.fillStyle = '#123'; g.font = '700 28px sans-serif'; g.fillText(score, 16, 38);
}
function stop() { if (!raf) return; cancelAnimationFrame(raf); raf = 0; $('#over').hidden = false; $('#msg').textContent = 'Paused at ' + score; }
function end() {
  cancelAnimationFrame(raf); raf = 0; beep(130, .25);
  best = Math.max(best, score); store('dk-duck', best);
  $('#msg').textContent = `Game over. Score ${score}, best ${best}`; $('#over').hidden = false; $('#share').hidden = false; $('#play').textContent = 'Play again';
}
function frame(t) {
  const k = Math.min((t - last) / 16.7, 2) || 1; last = t;
  v += .38 * k; y += v * k; spawn -= k;
  if (spawn <= 0) { pipes.push({ x: 360, gap: 50 + Math.random() * 220 }); spawn = 100; }
  for (const p of pipes) {
    p.x -= 2.5 * k;
    if (!p.done && p.x + 54 < 62) { p.done = true; score++; beep(880); }
    if (p.x < 110 && p.x + 54 > 64 && (y - 14 < p.gap || y + 13 > p.gap + 150)) { draw(); return end(); }
  }
  pipes = pipes.filter(p => p.x > -60);
  draw();
  if (y > 443 || y < 0) return end();
  raf = requestAnimationFrame(frame);
}
const flap = () => { v = -6.2; beep(420, .04); };
function start() { stop(); y = 220; pipes = []; score = 0; spawn = 30; $('#over').hidden = true; $('#share').hidden = true; flap(); last = performance.now(); raf = requestAnimationFrame(frame); }
$('#play').onclick = start;
cv.onpointerdown = () => { if (raf) flap(); };
addEventListener('keydown', e => { if (e.code !== 'Space' || !raf || e.target.matches('input,textarea')) return; e.preventDefault(); if (!e.repeat) flap(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
$('#share').onclick = async e => {
  const text = `I scored ${score} in Duck Dash! ${location.href}`;
  try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); e.target.textContent = 'Copied'; } } catch {}
};
draw();
show(location.hash.slice(1) || 'home');
if (!document.querySelector('.open')) show('home');
