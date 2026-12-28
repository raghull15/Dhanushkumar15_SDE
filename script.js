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

let notes = [], id = null;
try { notes = JSON.parse(load('dk-notes')) || []; } catch {}
const dlg = $('#notes'), body = $('#body');
const save = () => $('#saved').textContent = store('dk-notes', JSON.stringify(notes)) ? 'Saved only in this browser' : 'Could not save in this browser';
function list() {
  const q = $('#search').value.toLowerCase(), ul = $('#list');
  ul.textContent = '';
  notes.filter(n => n.text.toLowerCase().includes(q)).sort((a,b) => b.at - a.at).forEach(n => {
    const li = document.createElement('li'), b = document.createElement('button'), s = document.createElement('small');
    b.textContent = n.text.split('\n')[0].trim() || 'New note';
    s.textContent = new Date(n.at).toLocaleString([], { dateStyle:'medium', timeStyle:'short' });
    b.append(s); b.className = n.id === id ? 'on' : '';
    b.onclick = () => open(n.id);
    li.append(b); ul.append(li);
  });
  if (!ul.children.length) ul.innerHTML = `<li class="none">${q ? 'No matching notes' : 'No notes yet'}</li>`;
}
function open(next) {
  id = next; const n = notes.find(x => x.id === id);
  body.hidden = !n; $('#empty').hidden = !!n; $('#del').hidden = !n;
  body.value = n ? n.text : ''; dlg.classList.toggle('editing', !!n); list();
}
$('#openNotes').onclick = () => { open(null); dlg.showModal(); };
$('#close').onclick = () => dlg.close();
$('#back').onclick = () => open(null);
$('#new').onclick = () => { const n = { id: Date.now(), text: '', at: Date.now() }; notes.push(n); $('#search').value = ''; save(); open(n.id); body.focus(); };
$('#del').onclick = () => { if (!confirm('Delete this note?')) return; notes = notes.filter(n => n.id !== id); save(); open(null); };
body.oninput = () => { const n = notes.find(x => x.id === id); n.text = body.value; n.at = Date.now(); save(); list(); };
$('#search').oninput = list;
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
