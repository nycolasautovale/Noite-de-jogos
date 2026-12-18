import { chromium } from "playwright"; import fs from "fs";
const b = await chromium.launch({ args: ["--no-sandbox"] });
const p = await (await b.newContext({ viewport: { width: 1400, height: 1000 }, userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36" })).newPage();
const all = new Map(JSON.parse(fs.readFileSync("/projects/sandbox/.work/shots.json")));
for (let pg = 2; pg <= 12; pg++) {
  const r = await p.goto(`https://dribbble.com/tags/gaming-app?page=${pg}`, { waitUntil: "domcontentloaded", timeout: 45000 }).catch(()=>null); await p.waitForTimeout(1500);
  for (let i = 0; i < 6; i++) { await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(900); }
  const s = await p.evaluate(() => { const m = new Map(); document.querySelectorAll("a[href^='/shots/']").forEach(a => { const h = a.pathname; if (/^\/shots\/\d+/.test(h) && !m.has(h)) { const img = a.closest("li")?.querySelector("img"); m.set(h, img ? (img.currentSrc || img.src) : ""); } }); return [...m]; });
  const antes = all.size; s.forEach(([h, u]) => all.set(h, u)); console.log("page", pg, r && r.status(), s.length, "novos", all.size - antes);
  if (all.size === antes) break;
}
fs.writeFileSync("/projects/sandbox/.work/shots.json", JSON.stringify([...all]));
console.log("total", all.size);
await b.close();
