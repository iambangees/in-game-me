/* Icon registry + zero-emoji chrome tests. Run: node test-icons.js */
const fs = require("fs");
const path = require("path");
const IC = require("./site/icons.js");
let pass = 0, fail = 0;
function ok(name, cond) { cond ? pass++ : fail++; console.log((cond ? "PASS" : "FAIL") + " — " + name); }
const EMOJI = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\uFE0F]/u;

ok("registry has >= 20 icons", Object.keys(IC.ICONS).length >= 20);
ok("icon() renders svg system markup", /^<svg class="ic"/.test(IC.icon("play" in IC.ICONS ? "play" : Object.keys(IC.ICONS)[0], 18)) &&
  IC.icon(Object.keys(IC.ICONS)[0]).includes('viewBox="0 0 24 24"'));
ok("icon() fallback for unknown name", IC.icon("nope-not-real").includes("<svg"));
ok("no emoji in registry markup", !EMOJI.test(Object.values(IC.ICONS).join("")));

const html = fs.readFileSync(path.join(__dirname, "site/index.html"), "utf8");
ok("no emoji in index.html", !EMOJI.test(html));
ok("no emoji in site/app.js", !EMOJI.test(fs.readFileSync(path.join(__dirname, "site/app.js"), "utf8")));

const used = [...html.matchAll(/data-icon="([A-Za-z]+)"/g)].map(m => m[1]);
ok("every data-icon registered (" + used.length + " slots)", used.length > 0 && used.every(n => n in IC.ICONS));
const sw = fs.readFileSync(path.join(__dirname, "site/sw.js"), "utf8");
ok("service worker caches icons.js", sw.includes("icons.js"));
ok("icons.js loaded before app code", html.indexOf("icons.js") > -1 &&
  (html.indexOf("icons.js") < html.indexOf("hydrate()")));
console.log(pass + "/" + (pass + fail) + " icon tests passed");
process.exit(fail ? 1 : 0);
