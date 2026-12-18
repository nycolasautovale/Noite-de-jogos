import { chromium } from "playwright"; import fs from "fs";
const b = await chromium.launch({ args: ["--no-sandbox"] });
const p = await (await b.newContext({ viewport: { width: 1400, height: 1000 }, userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36" })).newPage();
await p.goto("https://dribbble.com/tags/gaming-app", { waitUntil: "domcontentloaded", timeout: 45000 }); await p.waitForTimeout(3000);
let prev = 0, same = 0;
for (let i = 0; i < 80 && same < 4; i++) {
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(1500);
  const n = await p.evaluate(() => document.querySelectorAll("li.shot-thumbnail, li[data-thumbnail-target]").length || new Set([...document.querySelectorAll("a[href^='/shots/']")].map(a=>a.pathname)).size);
  const more = await p.$("a:has-text('Load more'), button:has-text('Load more'), a[rel=next]"); if (more) { await more.click().catch(()=>{}); await p.waitForTimeout(1500); }
  same = n === prev ? same + 1 : 0; prev = n;
}
const shots = await p.evaluate(() => { const m = new Map(); document.querySelectorAll("a[href^='/shots/']").forEach(a => { const h = a.pathname; if (/^\/shots\/\d+/.test(h) && !m.has(h)) { const img = a.closest("li")?.querySelector("img"); m.set(h, img ? (img.currentSrc || img.src) : ""); } }); return [...m]; });
fs.writeFileSync("/projects/sandbox/.work/shots.json", JSON.stringify(shots));
console.log("total", shots.length, "url", p.url());
await b.close();
