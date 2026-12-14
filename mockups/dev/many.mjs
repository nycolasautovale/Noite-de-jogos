import { chromium } from "./_base.mjs"; import http from "http"; import fs from "fs"; import path from "path";
const root = "/projects/sandbox/noite-de-jogos/mockups", out = "/projects/sandbox/.kiro/artifacts/screenshots";
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split("?")[0].replace(/^\//, "")); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { "content-type": "text/html; charset=utf-8" }); r.end(d); } }); }).listen(0);
const port = srv.address().port;
const b = await chromium.launch({ args: ["--no-sandbox"] });
for (const n of [9, 60, 200]) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(`http://127.0.0.1:${port}/direcao-c.html?demo=noite&jogos=${n}#night`); await p.waitForTimeout(300);
  await p.click("#v-night [data-act=rsvp]"); await p.click("[data-act=room]"); await p.click(".cmd1 [data-go=spin]");
  // incluir jogos que não cabem para ampliar o conjunto
  await p.click("[data-act=filters]"); await p.click("[data-act=fq]"); await p.click("#fdone"); await p.waitForTimeout(300);
  const pool = await p.textContent("#pn"); const t0 = Date.now();
  await p.click("#spinBtn"); await p.waitForTimeout(1500);
  const items = await p.evaluate(() => document.querySelectorAll("#strip .it").length);
  const speed = await p.evaluate(async () => { const s = document.querySelector("#strip"); const a = new DOMMatrix(getComputedStyle(s).transform).m41; await new Promise((r) => setTimeout(r, 200)); const c = new DOMMatrix(getComputedStyle(s).transform).m41; return Math.round(Math.abs(c - a) / 0.2 / 190 * 10) / 10; });
  await p.screenshot({ path: `${out}/carrossel-${n}-girando.png` });
  await p.waitForSelector("#res.on", { timeout: 15000 }); const dt = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`jogos no sorteio: ${pool} | capas na fita: ${items} | velocidade a 1,5 s: ${speed} capas/s | resultado em ${dt}s | sorteado: ${await p.textContent("#res h3")} | erros: ${errs.join("|") || "nenhum"}`);
  await p.close();
}
await b.close(); srv.close();
