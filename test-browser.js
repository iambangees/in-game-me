/* Browser test: serves site/, zero-emoji DOM scan, screenshots.
   Run: node test-browser.js */
const http = require("http");
const fs = require("fs");
const path = require("path");
const puppeteer = require("/home/hatch/workspace/demo-video/node_modules/puppeteer");
const results = [];
function log(name, ok, extra) {
  results.push(ok);
  console.log((ok ? "PASS" : "FAIL") + " — " + name + (extra ? " :: " + extra : ""));
}
const MIME = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png",
  ".webmanifest": "application/manifest+json" };
const root = path.join(__dirname, "site");
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  fs.readFile(path.join(root, p), (err, buf) => {
    if (err) { res.writeHead(404); return res.end("nf"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "text/plain" });
    res.end(buf);
  });
});
(async () => {
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const url = "http://127.0.0.1:" + server.address().port + "/";
  const browser = await puppeteer.launch({ headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage"] });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", e => errors.push(String(e)));
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 30000 });
  await new Promise(r => setTimeout(r, 700));
  const scan = await page.evaluate(() => {
    const EMOJI = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\uFE0F]/u;
    const text = document.body.innerText;
    const attrs = [...document.querySelectorAll("[placeholder],[aria-label]")]
      .map(e => (e.getAttribute("placeholder") || "") + " " + (e.getAttribute("aria-label") || "")).join(" ");
    return { emoji: EMOJI.test(text) || EMOJI.test(attrs),
      svgs: document.querySelectorAll("svg.ic").length,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1 };
  });
  log("zero emoji in rendered chrome", !scan.emoji);
  log("SVG icons rendered (" + scan.svgs + ")", scan.svgs >= 10);
  log("no desktop horizontal overflow", !scan.overflow);
  await page.screenshot({ path: path.join(__dirname, "test-screenshot-desktop.png") });
  await page.setViewport({ width: 360, height: 740 });
  await new Promise(r => setTimeout(r, 500));
  const mob = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1 }));
  log("no 360px horizontal overflow", !mob.overflow);
  await page.screenshot({ path: path.join(__dirname, "test-screenshot-mobile.png") });
  log("zero console/page errors", errors.length === 0, errors.join(" | ").slice(0, 200));
  await browser.close();
  server.close();
  const passed = results.filter(Boolean).length;
  console.log(passed + "/" + results.length + " browser tests passed");
  process.exit(passed === results.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
