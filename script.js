"use strict";
const $ = (s) => document.querySelector(s);
const load = (k) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const store = (k, v) => {
  try {
    localStorage.setItem(k, v);
  } catch {}
};
const P = [
  [
    "ShareNear",
    "Community resource sharing: connects donors with shelters, with SOS requests and an admin dashboard.",
    [
      "Flutter",
      "Firebase",
      "Cloud Firestore",
      "Cloud Messaging",
      "Cloudinary",
      "Vercel",
    ],
    [
      "Resource donation and discovery",
      "SOS for urgent requests",
      "Admin monitoring, verification and safety",
    ],
    "https://sharenear-app.web.app/",
  ],
  [
    "Agentic Loop",
    "AI chatbot generator that lets businesses train chatbots on their PDFs, links, spreadsheets and documents.",
    [
      "RAG",
      "LLM",
      "Python",
      "Flask",
      "MySQL",
      "React",
      "MongoDB",
      "Node.js",
      "FAISS",
    ],
    [
      "Business supplies its sources",
      "Retrieval runs over that data",
      "A language model answers from the context",
    ],
  ],
  [
    "AI Contract Generator",
    "Creates customised legal contracts from user inputs.",
    ["Hugging Face", "Java", "MySQL", "Spring Boot", "React"],
    ["AI template customisation", "Smart clause suggestions"],
  ],
  [
    "RationChain",
    "Secure, immutable government ration distribution on a custom Python blockchain.",
    ["Python", "Blockchain", "Cryptographic hashing"],
    [
      "Identity verification",
      "Cryptographically hashed records",
      "Real-time analytics dashboard",
    ],
    "https://ration-shop-chain.onrender.com/",
  ],
  [
    "Shoplane",
    "Full-stack e-commerce mobile app.",
    ["Flutter", "Firebase", "Cloudinary"],
    ["Admin dashboard", "Cloudinary image handling", "Real-time order updates"],
    "https://shoplon-2cbd5.web.app/",
  ],
];
const need = [
  "Getting donated resources to the shelters that need them.",
  "Letting a business build a chatbot on its own documents.",
  "Drafting customised legal contracts.",
  "Making ration distribution records tamper-resistant.",
  "Selling and managing products from a mobile app.",
];
$("#plist").innerHTML = P.map(
  ([n, d, t, f, u], i) =>
    `<article class="project"><h3>${n}</h3><div><p class="big">${need[i]}</p><p>${d}</p><ul>${f.map((x) => `<li>${x}</li>`).join("")}</ul><p class="tech">${t.join(", ")}</p>${u ? `<a class="btn" href="${u}" target="_blank" rel="noopener">Live demo</a>` : ""}</div></article>`,
).join("");
const S = {
  Mobile: {
    Flutter: "Revstar, Fellow Founder and Shoplane.",
    Dart: "Flutter apps.",
    "State Management": "Provider and Bloc at Fellow Founder.",
    Provider: "State management at Fellow Founder.",
    Bloc: "State management at Fellow Founder.",
  },
  Frontend: {
    ReactJS: "K-Loop internship.",
    JavaScript: "Web development at K-Loop.",
    "HTML5 / CSS3": "Responsive frontends at K-Loop.",
  },
  Backend: {
    PHP: "Company web platforms at Revstar.",
    Laravel: "Web development at Revstar.",
    Python: "Revstar and RationChain.",
    "Node.js": "K-Loop internship.",
    Flask: "Agentic Loop.",
    Java: "AI Contract Generator.",
    "Spring Boot": "AI Contract Generator.",
    "REST APIs": "Fellow Founder and K-Loop.",
  },
  Data: {
    MySQL: "Revstar and Agentic Loop.",
    MongoDB: "K-Loop and Agentic Loop.",
    Firebase: "Fellow Founder, ShareNear and Shoplane.",
    "Cloud Firestore": "ShareNear.",
  },
  AI: {
    "RAG systems": "K-Loop and Agentic Loop.",
    "LLM integration": "Agentic Loop.",
    "Prompt Engineering": "Part of the Revstar role.",
    "Hugging Face": "AI Contract Generator.",
    FAISS: "Vector store in Agentic Loop.",
  },
  "Cloud and tools": {
    AWS: "AWS Fundamentals certification.",
    Docker: "Containers for packaging and running apps.",
    "Git / GitHub": "Code reviews at Fellow Founder.",
    Cloudinary: "ShareNear and Shoplane.",
  },
  "Design and more": {
    "Figma / UI design": "Prototypes at K-Loop and Fellow Founder.",
    "Power BI": "Certification.",
    Blockchain: "RationChain.",
  },
};
$("#skills").innerHTML = Object.entries(S)
  .map(
    ([g, o]) =>
      `<div><h3>${g}</h3>${Object.keys(o)
        .map((k) => `<button class="btn" data-k="${k}">${k}</button>`)
        .join("")}</div>`,
  )
  .join("");
const all = Object.assign({}, ...Object.values(S));
$("#skills").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  document
    .querySelectorAll("#skills button")
    .forEach((x) => x.classList.toggle("on", x === b));
  $("#sinfo").textContent = all[b.dataset.k];
};

const root = document.documentElement,
  bulb = $("#bulb");
bulb.setAttribute("aria-pressed", root.dataset.lit === "1");
bulb.onclick = () => {
  const on = root.dataset.lit !== "1";
  root.dataset.lit = on ? "1" : "0";
  store("dk-lit", root.dataset.lit);
  bulb.setAttribute("aria-pressed", on);
  if (!still) {
    bulb
      .querySelector(".cord")
      .animate({ transform: ["none", "translateY(22px)", "none"] }, 350);
  }
};

let taps = 0;
$("#emblem").onclick = () => {
  if (++taps === 5) {
    document.body.classList.add("secret");
    $(".title").textContent = "Secret unlocked";
  }
};

const info = {
  help: "Commands: about, experience, projects, skills, contact, clear",
  about: "Dhanush Kumar, software developer and MCA graduate in Chennai.",
  experience:
    "Software Developer, Revstar Solution Pvt Ltd (September 2026 – Present). Earlier: K-Loop.in and Fellow Founder internships.",
  projects: P.map((p) => p[0]).join(", "),
  skills: Object.keys(all).join(", "),
  contact:
    "dhanushkumarr1508@gmail.com | github.com/raghull15 | linkedin.com/in/dhanush-kumar-427a0526a",
  blueprint:
    "Quantum message: every great system begins with one clear blueprint.",
  assemble: "Flutter, Laravel, Python and MySQL, assembled.",
};
const past = [];
let at = 0;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const still = reduced && load("dk-fx") !== "1";
root.classList.toggle("calm", still);
if (reduced) {
  const b = document.createElement("button");
  b.className = "btn";
  b.textContent = still ? "Play effects" : "Stop effects";
  b.onclick = () => {
    store("dk-fx", still ? "1" : "0");
    location.reload();
  };
  $(".intro .acts").append(b);
}
function say(text) {
  const p = document.createElement("p");
  $("#out").append(p);
  let i = 0;
  (function type() {
    i = still ? text.length : i + 2;
    p.textContent = text.slice(0, i);
    $("#out").scrollTop = 1e6;
    if (i < text.length) setTimeout(type, 12);
  })();
}
const replies = [
  {
    phrases: [
      "hi",
      "hello",
      "hey",
      "hai",
      "hey there",
      "hi there",
      "good morning",
      "good afternoon",
      "good evening",
      "good night",
      "howdy",
      "whats up",
      "sup",
      "yo",
      "hola",
      "namaste",
      "vanakkam",
    ],
    answers: [
      "Hmph. You dare greet the architect? Very well. You may enter.",
      "Your greeting has reached the throne. Speak your purpose.",
    ],
  },
  {
    phrases: [
      "hey how are you",
      "how are you",
      "hows it going",
      "whats going on",
      "how have you been",
      "hows your day",
      "nice to meet you",
      "are you there",
      "anyone here",
      "can we talk",
      "lets chat",
      "im back",
      "long time no see",
    ],
    answers: [
      "I am as I always am: undefeated. And you have returned.",
      "The architect is present. Few are granted this audience.",
    ],
  },
  {
    phrases: [
      "who are you",
      "what can you do",
      "how can you help me",
      "are you an ai",
      "what should i call you",
      "can you help me",
      "are you online",
      "what are your capabilities",
      "can i ask you something",
      "do you understand me",
    ],
    answers: [
      "I am the keeper of this command center, a scripted guardian and no true AI. Type help to learn what I permit.",
      "Call me the Architect’s terminal. I follow set commands, and I follow them perfectly.",
    ],
  },
  {
    phrases: [
      "hello genius",
      "hey buddy",
      "whats cooking",
      "wake up ai",
      "hello robot",
      "hey smart one",
      "guess whos back",
      "ready to make some magic",
      "lets do something crazy",
      "are you smarter than google",
      "dont disappoint me",
    ],
    answers: [
      "Buddy? Bold. I shall allow it, once.",
      "Disappoint you? Impossible. Type projects and witness the work.",
    ],
  },
  {
    phrases: [
      "good morning how can you assist me",
      "id like to discuss something",
      "i need some assistance",
      "can you help me with a project",
      "i have a question",
      "id like to learn something new",
      "lets get started",
      "i need your expertise",
      "can we begin",
    ],
    answers: [
      "Wisely asked. State your matter through the contact command, and the architect will answer in person.",
      "We begin when you choose. Type experience, projects or contact.",
    ],
  },
  {
    phrases: [
      "tell me something interesting",
      "surprise me",
      "teach me something new",
      "lets brainstorm",
      "i have an idea",
      "help me solve a problem",
      "explain something complicated simply",
      "give me todays motivation",
      "lets build something amazing",
      "what should we explore today",
    ],
    answers: [
      "Hear this: a great system is simple enough to repair at midnight.",
      "Lesson one: break the problem until each piece surrenders.",
      "An idea? Good. Send it through contact and let us forge it.",
    ],
  },
  {
    phrases: [
      "thank you",
      "thanks",
      "thank you so much",
      "thanks a lot",
      "thankyou",
      "nandri",
    ],
    answers: [
      "Your gratitude is noted. It is, of course, deserved.",
      "Hmph. You are welcome. Return when you need greatness again.",
    ],
  },
  {
    phrases: ["bye", "goodbye", "see you", "see you later"],
    answers: ["Go, then. The gates remain open to you."],
  },
];
const findReply = (input) => {
  const text = input
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const group = replies.find((item) => item.phrases.includes(text));
  return group && group.answers[past.length % group.answers.length];
};
$("#cli").onsubmit = (e) => {
  e.preventDefault();
  const c = $("#cmd").value.trim().toLowerCase();
  $("#cmd").value = "";
  if (!c) return;
  past.push(c);
  at = past.length;
  if (c === "clear") {
    $("#out").textContent = "";
    return;
  }
  const answer =
    findReply(c) ||
    (Object.hasOwn(info, c)
      ? info[c]
      : "Such a command does not exist in my domain. Type help.");
  say("> " + c + "\n" + answer);
};
$("#cmd").onkeydown = (e) => {
  if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
  e.preventDefault();
  at = Math.max(0, Math.min(past.length, at + (e.key === "ArrowUp" ? -1 : 1)));
  e.target.value = past[at] || "";
};
say(
  "Welcome to the command center. This is a portfolio simulation. Type help.",
);

const cv = $("#game"),
  g = cv.getContext("2d");
let y,
  v,
  rocks,
  orbs,
  score,
  time,
  next,
  last,
  raf = 0,
  best = +load("dk-quantum") || 0;
function draw() {
  g.fillStyle = "#071f19";
  g.fillRect(0, 0, 640, 300);
  g.strokeStyle = "#0b3d2e";
  for (let x = -(((time || 0) * 2) % 40); x < 640; x += 40) {
    g.beginPath();
    g.moveTo(x, 250);
    g.lineTo(x - 60, 300);
    g.stroke();
  }
  g.fillStyle = "#c4cbc8";
  g.fillRect(0, 250, 640, 3);
  rocks.forEach((r) => {
    g.fillStyle = "#8d9793";
    g.beginPath();
    g.moveTo(r.x, 250);
    g.lineTo(r.x + 14, 250 - r.h);
    g.lineTo(r.x + 28, 250);
    g.fill();
  });
  g.fillStyle = "#36b879";
  orbs.forEach((o) => {
    g.beginPath();
    g.arc(o.x, o.y, 8, 0, 7);
    g.fill();
  });
  const c = $("#hero").value;
  g.fillStyle = c;
  g.fillRect(70, y + 14, 22, 24);
  g.beginPath();
  g.arc(81, y + 7, 9, 0, 7);
  g.fill();
  g.fillRect(72, y + 38, 7, 10);
  g.fillRect(84, y + 38, 7, 10);
  g.beginPath();
  g.moveTo(70, y + 16);
  g.lineTo(48, y + 40);
  g.lineTo(70, y + 34);
  g.fill();
  g.fillStyle = "#071f19";
  g.fillRect(79, y + 5, 10, 3);
  g.fillStyle = "#e7ece9";
  g.font = "600 20px Inter,sans-serif";
  g.fillText(`Score ${Math.floor(score)}   Best ${best}`, 16, 30);
}
function reset() {
  y = 202;
  v = 0;
  rocks = [];
  orbs = [];
  score = 0;
  time = 0;
  next = 70;
}
function finish(title) {
  cancelAnimationFrame(raf);
  raf = 0;
  best = Math.max(best, Math.floor(score));
  store("dk-quantum", best);
  draw();
  $("#msg").textContent = `${title}. Score ${Math.floor(score)}`;
  $("#over").hidden = false;
  $("#share").hidden = false;
  $("#play").textContent = "Play again";
}
function frame(t) {
  const k = Math.min((t - last) / 16.7, 2) || 1;
  last = t;
  time += k;
  score += k / 10;
  const speed = 5 + Math.min(time / 600, 6);
  v += 0.65 * k;
  y = Math.min(202, y + v * k);
  if ((next -= k) <= 0) {
    rocks.push({ x: 640, h: 25 + Math.random() * 30 });
    orbs.push({ x: 800, y: 110 + Math.random() * 110 });
    next = 55 + Math.random() * 45;
  }
  rocks.forEach((r) => (r.x -= speed * k));
  orbs.forEach((o) => (o.x -= speed * k));
  orbs = orbs.filter((o) => {
    if (Math.abs(o.x - 81) < 18 && Math.abs(o.y - (y + 24)) < 30) {
      score += 10;
      return false;
    }
    return o.x > -10;
  });
  rocks = rocks.filter((r) => r.x > -30);
  if (rocks.some((r) => r.x + 6 < 90 && r.x + 22 > 72 && y + 48 > 254 - r.h))
    return finish("Game over");
  draw();
  raf = requestAnimationFrame(frame);
}
const jump = () => {
  if (raf && y >= 202) v = -12;
};
$("#play").onclick = () => {
  cancelAnimationFrame(raf);
  reset();
  $("#over").hidden = true;
  $("#share").hidden = true;
  last = performance.now();
  raf = requestAnimationFrame(frame);
  cv.focus();
};
cv.tabIndex = 0;
cv.onpointerdown = jump;
addEventListener("keydown", (e) => {
  if (
    (e.code === "Space" || e.code === "ArrowUp") &&
    raf &&
    !e.target.matches("input,select")
  ) {
    e.preventDefault();
    jump();
  }
});
new IntersectionObserver(([e]) => {
  if (!e.isIntersecting && raf) finish("Run paused and ended");
}).observe(cv);
$("#share").onclick = async (e) => {
  const text = `I scored ${Math.floor(score)} in Quantum Run! ${location.href}`;
  try {
    if (navigator.share) await navigator.share({ text });
    else {
      await navigator.clipboard.writeText(text);
      e.target.textContent = "Copied";
    }
  } catch {}
};
$("#hero").onchange = () => {
  if (!raf) draw();
};
reset();
draw();

const io = new IntersectionObserver((es) =>
  es.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  }),
);
document.querySelectorAll(".job,.project,#journey li").forEach((x) => {
  x.classList.add("rv");
  io.observe(x);
});

$("#req").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target,
    t = $("#toast"),
    b = f.querySelector("button"),
    c = window.ENV || {};
  b.disabled = true;
  t.textContent = "Sending…";
  try {
    if (!c.key || !c.svc || !c.tpl) throw new Error("Email is not configured");
    await emailjs.sendForm(c.svc, c.tpl, f, { publicKey: c.key });
    t.textContent = "Message sent.";
    f.reset();
  } catch (err) {
    console.error(err);
    t.textContent = "Message not sent. Please email me directly.";
  }
  b.disabled = false;
});

const menu = $("#menu"),
  burger = $("#burger");
burger.onclick = () => {
  menu.showModal();
  burger.setAttribute("aria-expanded", "true");
};
$("#shut").onclick = () => menu.close();
menu.addEventListener("close", () =>
  burger.setAttribute("aria-expanded", "false"),
);
menu.addEventListener("click", (e) => {
  if (e.target === menu) return menu.close();
  const a = e.target.closest("a");
  if (!a) return;
  e.preventDefault();
  menu.close();
  const t = $(a.hash);
  requestAnimationFrame(() => {
    t.scrollIntoView();
    history.replaceState(null, "", a.hash);
    t.tabIndex = -1;
    t.focus({ preventScroll: true });
    t.classList.remove("arrive");
    void t.offsetWidth;
    t.classList.add("arrive");
  });
});

const portrait = $(".portrait");
if (portrait) {
  const frameEl = portrait.querySelector(".frame");
  const calm = () => {
    portrait.classList.remove("active");
    frameEl.style.removeProperty("--rx");
    frameEl.style.removeProperty("--ry");
  };
  portrait.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || still) return;
    const r = portrait.getBoundingClientRect();
    portrait.classList.add("active");
    frameEl.style.setProperty(
      "--ry",
      ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg",
    );
    frameEl.style.setProperty(
      "--rx",
      (0.5 - (e.clientY - r.top) / r.height) * 10 + "deg",
    );
  });
  portrait.addEventListener("pointerleave", calm);
  let burning = false;
  portrait.addEventListener("click", () => {
    const img = frameEl.querySelector("img");
    if (still || burning || !img.naturalWidth) return;
    burning = true;
    const w = frameEl.offsetWidth;
    const h = frameEl.offsetHeight;
    const pad = Math.round(w * 0.2);
    const canvas = document.createElement("canvas");
    canvas.className = "flame";
    canvas.width = w + pad * 2;
    canvas.height = h + pad;
    canvas.style.cssText = `left:${-pad}px;top:${-pad}px;width:${canvas.width}px;height:${canvas.height}px`;
    portrait.append(canvas);
    const ctx = canvas.getContext("2d");
    const edges = outline(img, w, h).map(([x, y]) => [x + pad, y + pad]);
    const glows = ["255, 232, 150", "255, 128, 24", "214, 34, 24"].map(sprite);
    const flames = [];
    const start = performance.now();
    (function burn(now) {
      const age = now - start;
      if (age < 1500) {
        for (let i = 0; i < (innerWidth < 700 ? 9 : 18); i++) {
          const [x, y] = edges[Math.floor(Math.random() * edges.length)];
          flames.push({
            x,
            y,
            life: 0,
            size: w * (0.05 + Math.random() * 0.07),
            drift: Math.random() - 0.5,
            rise: 1 + Math.random() * 2.2,
          });
        }
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = flames.length - 1; i >= 0; i--) {
        const f = flames[i];
        f.life += 0.028;
        if (f.life >= 1) {
          flames.splice(i, 1);
          continue;
        }
        f.x += f.drift + Math.sin((f.life + i) * 7) * 0.6;
        f.y -= f.rise;
        const size = f.size * (1 - f.life * 0.7);
        const glow = glows[f.life < 0.25 ? 0 : f.life < 0.6 ? 1 : 2];
        ctx.globalAlpha = (1 - f.life) * 0.55;
        ctx.drawImage(glow, f.x - size / 2, f.y - size * 1.5, size, size * 2.2);
      }
      if (flames.length) requestAnimationFrame(burn);
      else {
        canvas.remove();
        burning = false;
      }
    })(start);
  });
  new IntersectionObserver(([e]) =>
    portrait.classList.toggle("paused", !e.isIntersecting),
  ).observe(portrait);
}

matchMedia("(min-width: 700px)").addEventListener("change", (e) => {
  if (e.matches) menu.close();
});
const spy = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting)
        document
          .querySelectorAll(".links a")
          .forEach((a) =>
            a.classList.toggle("on", a.hash === "#" + e.target.id),
          );
    }),
  { rootMargin: "-40% 0px -55%" },
);
document.querySelectorAll("main > *").forEach((s) => spy.observe(s));

function conjure(el, letters) {
  if (still) return;
  const text = el.textContent.trim().replace(/\s+/g, " ");
  let n = 0;
  el.setAttribute("aria-label", text);
  el.textContent = "";
  text.split(" ").forEach((word, w) => {
    const box = document.createElement("span");
    box.className = "word";
    box.ariaHidden = "true";
    (letters ? [...word] : [word]).forEach((ch) => {
      const s = document.createElement("span");
      s.className = "dust";
      s.textContent = ch;
      s.style.cssText = `--x:${Math.random() * 60 - 10}px;--y:${Math.random() * -50 + 10}px;--d:${n++ * (letters ? 45 : 35)}ms`;
      box.append(s);
    });
    if (w) el.append(" ");
    el.append(box);
  });
}
conjure($("#home h1"), innerWidth > 700);
conjure($(".title"), innerWidth > 700);
conjure($(".quote"), false);
const reveal = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        conjure(e.target, innerWidth > 700);
        reveal.unobserve(e.target);
      }
    }),
  { threshold: 1 },
);
document.querySelectorAll("section h2").forEach((x) => reveal.observe(x));

document
  .querySelectorAll(
    ".intro > p:not(.title):not(.quote), section h3, section p:not(#out p), section li, summary, .icons, #req, .term",
  )
  .forEach((x, i) => {
    if (x.closest("#out")) return;
    x.classList.add("rv", "slide");
    x.style.transitionDelay = (i % 4) * 80 + "ms";
    io.observe(x);
  });

const list = (selector) =>
  [...document.querySelectorAll(selector)]
    .map((el) => "- " + el.textContent.replace(/\s+/g, " ").trim())
    .join("\n");
Object.assign(info, {
  certifications: list("#certifications h3"),
  journey: list("#journey li"),
  education: "MCA (Master of Computer Applications)",
  resume:
    "https://drive.google.com/file/d/1Hc1LTTLwi79trcP78PfbP44OAIZu2YHe/view",
  github: "https://github.com/raghull15",
  linkedin: "https://www.linkedin.com/in/dhanush-kumar-427a0526a/",
  help: "Commands: about, experience, projects, skills, certifications, journey, education, resume, github, linkedin, contact, clear\nEffects: matrix, doom, snap, hack, sudo, reboot, whoami (Esc exits)",
});

const layer = document.createElement("div");
layer.id = "fx";
layer.hidden = true;
layer.setAttribute("role", "dialog");
layer.setAttribute("aria-label", "Terminal effect");
layer.innerHTML =
  '<canvas></canvas><pre aria-live="polite"></pre><button type="button">Exit (Esc)</button>';
document.body.append(layer);
const screen = layer.querySelector("canvas");
const pen = screen.getContext("2d");
const log = layer.querySelector("pre");
let timers = [];
let loop = 0;
let zoom = null;
let busy = false;

const later = (fn, ms) => timers.push(setTimeout(fn, ms));

function stopEffect() {
  if (!busy) return;
  busy = false;
  timers.forEach(clearTimeout);
  timers = [];
  cancelAnimationFrame(loop);
  zoom?.cancel();
  layer.hidden = true;
  $("#cmd").disabled = false;
  $("#cmd").focus({ preventScroll: true });
}

function openLayer(kind) {
  layer.className = kind;
  layer.hidden = false;
  screen.width = innerWidth;
  screen.height = innerHeight;
  pen.clearRect(0, 0, screen.width, screen.height);
  log.textContent = "";
  layer.querySelector("button").focus();
}

function typeLines(lines, done) {
  const text = lines.join("\n");
  let i = 0;
  (function type() {
    log.textContent = text.slice(0, ++i);
    if (i < text.length) later(type, text[i - 1] === "\n" ? 280 : 28);
    else later(done, 1800);
  })();
}

const effects = {
  matrix() {
    openLayer("matrix");
    const drops = Array.from(
      { length: Math.ceil(screen.width / 18) },
      () => Math.random() * -40,
    );
    let last = 0;
    (function rain(time) {
      loop = requestAnimationFrame(rain);
      if (time - last < 55) return;
      last = time;
      pen.fillStyle = "rgba(3, 10, 7, 0.14)";
      pen.fillRect(0, 0, screen.width, screen.height);
      pen.fillStyle = "#36b879";
      pen.font = "16px monospace";
      drops.forEach((row, col) => {
        pen.fillText(
          String.fromCharCode(0x30a0 + Math.random() * 96),
          col * 18,
          row * 18,
        );
        drops[col] =
          row * 18 > screen.height && Math.random() > 0.97 ? 0 : row + 1;
      });
    })(0);
    later(stopEffect, 9000);
  },
  doom() {
    openLayer("doom");
    const bits = Array.from({ length: innerWidth < 700 ? 140 : 320 }, () => {
      const angle = Math.random() * 6.283;
      const speed = 2 + Math.random() * 9;
      return {
        x: innerWidth / 2,
        y: innerHeight / 2,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 7,
      };
    });
    (function burst() {
      pen.clearRect(0, 0, screen.width, screen.height);
      bits.forEach((bit) => {
        bit.x += bit.dx;
        bit.y += bit.dy;
        bit.dx *= 0.98;
        bit.dy = bit.dy * 0.98 + 0.08;
        pen.fillStyle = bit.size > 6 ? "#e7ece9" : "#b3202a";
        pen.fillRect(bit.x, bit.y, bit.size, bit.size);
      });
      loop = requestAnimationFrame(burst);
    })();
    later(() => layer.classList.add("fade"), 2600);
    later(stopEffect, 3600);
  },
  snap() {
    const at = `50% ${scrollY + innerHeight / 2}px`;
    const full = { clipPath: `circle(150vmax at ${at})` };
    const point = { clipPath: `circle(3px at ${at})` };
    zoom = document.body.animate(
      [
        full,
        { ...full, offset: 0.2 },
        { ...point, offset: 0.55 },
        { ...point, offset: 0.7 },
        full,
      ],
      { duration: 2600, easing: "ease-in-out" },
    );
    later(stopEffect, 2650);
  },
  hack() {
    openLayer("hack");
    typeLines(
      [
        "SIMULATION. Nothing on your device is being accessed.",
        "> locating the architect's blueprint",
        "> compiling Flutter modules ....... done",
        "> wiring Laravel services ......... done",
        "> querying MySQL tables ........... done",
        "> result: this developer builds real systems.",
        "> suggested next command: contact",
      ],
      stopEffect,
    );
  },
};

const boot = [
  "Restarting command center...",
  "Loading experience...",
  "Loading projects...",
  "Restoring command history...",
  "System ready. Type help.",
];
const replyOnly = {
  sudo: () =>
    "Administrator mode requested.\nPermission denied: only the architect holds that key.\n(Playful response. No real privileges exist here.)",
  whoami: () =>
    "Visitor, you are a guest of the architect.\n\nThe architect: Dhanush Kumar\nRole: Software Developer, Revstar Solution Pvt Ltd\nCraft: Flutter, Laravel, Python, MySQL\nBase: Chennai, India",
};

const runBase = $("#cli").onsubmit;
$("#cli").onsubmit = (event) => {
  event.preventDefault();
  if (busy) return;
  const command = $("#cmd").value.trim().toLowerCase();
  const name = command.startsWith("sudo ") ? "sudo" : command;
  if (
    !Object.hasOwn(effects, name) &&
    !Object.hasOwn(replyOnly, name) &&
    name !== "reboot"
  )
    return runBase(event);
  $("#cmd").value = "";
  past.push(command);
  at = past.length;
  if (replyOnly[name]) return say("> " + command + "\n" + replyOnly[name]());
  if (name === "reboot") {
    $("#out").textContent = "";
    if (still) return say(boot.join("\n"));
    busy = true;
    $("#cmd").disabled = true;
    boot.forEach((line, i) => later(() => say(line), i * 600));
    later(stopEffect, boot.length * 600);
    return;
  }
  say(
    "> " +
      command +
      (still
        ? "\nAnimation is off because reduced motion is on. Use Play effects at the top to enable it."
        : "\nRunning. Press Esc to exit."),
  );
  if (still) return;
  busy = true;
  $("#cmd").disabled = true;
  effects[name]();
};
layer.querySelector("button").onclick = stopEffect;
addEventListener("keydown", (event) => {
  if (event.key === "Escape") stopEffect();
});

const shell = $("#console");
const term = $(".term");
const field = $("#cmd");
const suggest = $("#suggest");
const home = document.createComment("");
term.before(home);
home.data = "terminal";
const commands = [
  ...Object.keys(info),
  "clear",
  ...Object.keys(effects),
  ...Object.keys(replyOnly),
  "reboot",
];
let choice = -1;
let closing = 0;

function setInert(state) {
  [...document.body.children].forEach((el) => {
    if (el !== shell && el !== layer && el.tagName !== "SCRIPT")
      el.inert = state;
  });
}

function fit() {
  const view = window.visualViewport;
  if (!view || shell.hidden) return;
  shell.style.height = view.height + "px";
  shell.style.top = view.offsetTop + "px";
}

function openShell() {
  if (!shell.hidden && shell.classList.contains("open")) return;
  clearTimeout(closing);
  term.classList.remove("rv", "slide");
  shell.append(term);
  shell.hidden = false;
  document.documentElement.classList.add("locked");
  setInert(true);
  fit();
  void shell.offsetWidth;
  shell.classList.add("open");
  field.focus({ preventScroll: true });
}

function closeShell() {
  stopEffect();
  hideSuggestions();
  shell.classList.remove("open");
  setInert(false);
  document.documentElement.classList.remove("locked");
  closing = setTimeout(
    () => {
      home.after(term);
      shell.hidden = true;
      $("#expand").focus({ preventScroll: true });
    },
    still ? 0 : 300,
  );
}

function hideSuggestions() {
  suggest.hidden = true;
  choice = -1;
}

function showSuggestions() {
  const typed = field.value.trim().toLowerCase();
  const matches = typed
    ? commands
        .filter((name) => name.startsWith(typed) && name !== typed)
        .slice(0, 6)
    : [];
  choice = -1;
  suggest.hidden = !matches.length;
  suggest.innerHTML = matches
    .map((name) => `<li role="option" aria-selected="false">${name}</li>`)
    .join("");
}

function run(name) {
  if (busy) return;
  field.value = name;
  hideSuggestions();
  $("#cli").requestSubmit();
}

const historyKeys = field.onkeydown;
field.onkeydown = (event) => {
  const items = [...suggest.children];
  if (
    !suggest.hidden &&
    (event.key === "ArrowDown" || event.key === "ArrowUp")
  ) {
    event.preventDefault();
    choice =
      (choice +
        (event.key === "ArrowDown" ? 1 : choice < 0 ? 0 : -1) +
        items.length) %
      items.length;
    items.forEach((item, i) =>
      item.setAttribute("aria-selected", i === choice),
    );
    return;
  }
  if (
    !suggest.hidden &&
    (event.key === "Enter" || (event.key === "Tab" && choice >= 0))
  ) {
    if (choice >= 0) field.value = items[choice].textContent;
    if (event.key === "Tab") event.preventDefault();
    hideSuggestions();
    return;
  }
  historyKeys(event);
};
field.addEventListener("input", showSuggestions);
suggest.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  const item = event.target.closest("li");
  if (item) run(item.textContent);
});
term.addEventListener("click", (event) => {
  const tip = event.target.closest("[data-run]");
  openShell();
  if (tip) run(tip.dataset.run);
});
$("#expand").onclick = openShell;
$("#leave").onclick = closeShell;
document.addEventListener("click", (event) => {
  if (event.target.closest('a[href="#command"]')) setTimeout(openShell, 50);
});
addEventListener(
  "keydown",
  (event) => {
    if (event.key !== "Escape" || shell.hidden || busy) return;
    if (suggest.hidden) closeShell();
    else hideSuggestions();
  },
  true,
);
window.visualViewport?.addEventListener("resize", fit);
window.visualViewport?.addEventListener("scroll", fit);

function sprite(rgb) {
  const dot = document.createElement("canvas");
  dot.width = dot.height = 64;
  const ctx = dot.getContext("2d");
  const fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, `rgba(${rgb}, 1)`);
  fade.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 64, 64);
  return dot;
}

function outline(img, width, height) {
  const cols = 90;
  const rows = Math.round((cols * height) / width);
  const probe = document.createElement("canvas");
  probe.width = cols;
  probe.height = rows;
  const ctx = probe.getContext("2d");
  const points = [];
  try {
    ctx.drawImage(img, 0, 0, cols, rows);
    const { data } = ctx.getImageData(0, 0, cols, rows);
    const solid = (x, y) =>
      x >= 0 && x < cols && y >= 0 && data[(y * cols + x) * 4 + 3] > 128;
    for (let y = 0; y < rows * 0.85; y++) {
      for (let x = 0; x < cols; x++) {
        if (
          solid(x, y) &&
          !(solid(x - 1, y) && solid(x + 1, y) && solid(x, y - 1))
        ) {
          points.push([(x / cols) * width, (y / rows) * height]);
        }
      }
    }
  } catch {}
  if (points.length < 20) {
    for (let a = Math.PI; a <= Math.PI * 2; a += 0.05) {
      points.push([
        width * (0.5 + Math.cos(a) * 0.38),
        height * (0.6 + Math.sin(a) * 0.48),
      ]);
    }
  }
  return points;
}
