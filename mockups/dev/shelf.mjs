import { chromium } from "./_base.mjs"; import http from "http"; import fs from "fs"; import path from "path";
const root = "/projects/sandbox/noite-de-jogos/mockups", out = "/projects/sandbox/.kiro/artifacts/screenshots";
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split("?")[0].replace(/^\//, "")); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { "content-type": "text/html; charset=utf-8" }); r.end(d); } }); }).listen(0);
const port = srv.address().port, url = (q) => `http://127.0.0.1:${port}/direcao-c.html${q.startsWith("?") ? q.replace("?", "?demo=noite&") : "?demo=noite" + q}`;
const b = await chromium.launch({ args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let SHARED = null;
const mk = async (q, share) => { const c = share && SHARED ? SHARED : await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }); if (share) SHARED = c; const p = await c.newPage(); p.errs = []; p.on("pageerror", (e) => p.errs.push(e.message)); await p.goto(url(q)); await p.waitForTimeout(500); return p; };
const click = (p, s) => p.click(s, { timeout: 5000 });

// ---- JOGOS: estante
let p = await mk("?jogos=30#games");
await click(p, "[data-act=vwg][data-id=estante]"); await p.waitForFunction(() => window.__sh.J() && window.__sh.J().ids().length > 0); await p.waitForTimeout(1200);
await p.screenshot({ path: `${out}/app-jogos-estante.png` });
console.log("prateleira 1, caixas:", await p.evaluate(() => window.__sh.J().ids().length), "| páginas:", await p.evaluate(() => window.__sh.J().pages()));
const id1 = await p.evaluate(() => window.__sh.J().ids()[1]); let pos = await p.evaluate((i) => window.__sh.J().screenPos(i), id1);
await p.mouse.click(pos.x, pos.y); await p.waitForTimeout(1000); console.log("folha ao tocar:", (await p.textContent("#sheet h3")));
await p.screenshot({ path: `${out}/app-jogos-estante-toque.png` });
await click(p, "[data-act=shin]"); await p.waitForTimeout(900);
const id2 = await p.evaluate(() => window.__sh.J().ids()[4]); pos = await p.evaluate((i) => window.__sh.J().screenPos(i), id2);
await p.mouse.move(pos.x, pos.y); await p.mouse.down(); await p.mouse.move(pos.x, pos.y + 100, { steps: 5 }); await p.mouse.move(195, 520, { steps: 8 });
await p.screenshot({ path: `${out}/app-jogos-estante-arrastando.png` }); await p.mouse.up(); await p.waitForTimeout(900);
console.log("na mesa:", await p.evaluate(() => window.__sh.J().mesa().join(",")));
await click(p, "[data-act=gpg][data-id='1']"); await p.waitForTimeout(900); console.log("após próxima prateleira, ainda na mesa:", await p.evaluate(() => window.__sh.J().mesa().length));
await p.screenshot({ path: `${out}/app-jogos-estante-mesa.png` });
await click(p, "[data-act=mesaplay]"); await p.waitForTimeout(500); console.log("com 2 na mesa:", await p.textContent("#sheet h3"));
console.log("erros jogos:", p.errs.join("|") || "nenhum");
await p.context().close();

// ---- SORTEIO: dois aparelhos, cada um com sua visualização
const A = await mk("?sorteio=carrossel#night", true), B2 = await mk("?sorteio=estante#home", true);
await click(A, "#v-night [data-act=rsvp]"); await click(A, "[data-act=room]"); await click(A, ".cmd1 [data-go=spin]");
await click(B2, "#nav [data-go=night]"); await click(B2, "#v-night [data-act=rsvp]"); await click(B2, "[data-act=room]"); await click(B2, ".cmd1 [data-go=spin]");
await B2.waitForSelector("#ssh canvas"); await B2.waitForTimeout(1200); await B2.screenshot({ path: `${out}/app-sorteio-estante.png` });
console.log("aba estante: botões de visualização:", await B2.evaluate(() => [...document.querySelectorAll("#v-spin .seg button.on")].map((x) => x.textContent).join(",")));
await click(A, "#spinBtn"); await A.waitForTimeout(2200); await B2.screenshot({ path: `${out}/app-sorteio-estante-girando.png` });
await A.waitForSelector("#res.on", { timeout: 20000 }); await B2.waitForSelector("#res.on", { timeout: 20000 }); await B2.waitForTimeout(1200);
console.log("carrossel sorteou:", await A.textContent("#res h3"), "| estante sorteou:", await B2.textContent("#res h3"));
await B2.screenshot({ path: `${out}/app-sorteio-estante-resultado.png` });
console.log("erros sorteio:", [...A.errs, ...B2.errs].join("|") || "nenhum");
await b.close(); srv.close();
