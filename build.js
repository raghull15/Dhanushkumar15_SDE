const fs = require("fs");
const e = process.env;
fs.mkdirSync("dist", { recursive: true });
["index.html", "style.css", "script.js", "d.png"].forEach((f) =>
  fs.existsSync(f)
    ? fs.copyFileSync(f, "dist/" + f)
    : console.warn("Missing " + f),
);
fs.writeFileSync(
  "dist/config.js",
  "window.ENV=" +
    JSON.stringify({
      key: e.EMAILJS_KEY,
      svc: e.EMAILJS_SERVICE,
      tpl: e.EMAILJS_TEMPLATE,
    }),
);
