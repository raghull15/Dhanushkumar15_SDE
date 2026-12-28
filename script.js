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
$('#plist').innerHTML = P.map(([n,d,t,f,u], i) => `<article class="card rv ${i % 2 ? 'right' : 'left'}"><h3>${n}</h3><p>${d}</p>${chips(t)}<details><summary>Features</summary><ul>${f.map(x => `<li>${x}</li>`).join('')}</ul></details>${u ? `<p class="acts"><a class="btn pri" href="${u}" target="_blank" rel="noopener">Open live demo</a></p>` : ''}</article>`).join('');
$('#slist').innerHTML = Object.entries(S).map(([g,a]) => `<div class="card rv"><h3>${g}</h3>${chips(a)}</div>`).join('');
$('#xlist').innerHTML = X.map(([r,w,d,k]) => `<article class="card rv left"><h3>${r}</h3><p><b>${w}</b></p><p>${d}</p>${chips(k)}</article>`).join('');
$('#certs').innerHTML = ['Generative AI','Flutter Development','ReactJS Development','AWS Fundamentals','Python Programming','UI/UX Design','Power BI'].map(c => `<i>${c}</i>`).join('');

// slide in when entering, out when leaving
const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting)), { threshold: .08 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#bar').style.transform = `scaleX(${scrollY / max})`;
  let cur = '';
  document.querySelectorAll('section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight / 2) cur = s.id; });
  document.querySelectorAll('nav div a').forEach(a => a.classList.toggle('on', a.hash === '#' + cur));
}, { passive: true });

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!still) {
  const roles = ['Software Developer','Flutter Developer','Full-stack Developer','RAG and LLM Builder'];
  let r = 0, i = 0, dir = 1;
  (function type() {
    $('#typed').textContent = roles[r].slice(0, i += dir);
    let wait = dir > 0 ? 80 : 40;
    if (i === roles[r].length) { dir = -1; wait = 1600; }
    else if (i === 0) { dir = 1; r = (r + 1) % roles.length; }
    setTimeout(type, wait);
  })();
  const box = $('#photo div');
  box.addEventListener('pointermove', e => { const b = box.getBoundingClientRect(); box.style.transform = `perspective(800px) rotateY(${((e.clientX-b.left)/b.width-.5)*10}deg) rotateX(${(.5-(e.clientY-b.top)/b.height)*10}deg)`; });
  box.addEventListener('pointerleave', () => box.style.transform = '');
}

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
