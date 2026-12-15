/* Capturas da versão C do mockup inicio-novo.html (folhas de contato em /projects/sandbox/.work/tour-inicio). */
import { chromium } from "playwright"; import fs from "fs";
const dir = "/projects/sandbox/.work/tour-inicio-c"; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true })).newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto("file:///projects/sandbox/noite-de-jogos/mockups/inicio-novo.html"); await p.waitForTimeout(900);
const nomes = [];
const set = async (k, v) => { await p.click("#revBtn"); await p.click(`#rev [data-r="${k}:${v}"]`); await p.click("#revBtn").catch(() => {}); await p.evaluate(() => document.querySelector("#rev").classList.remove("on")); await p.waitForTimeout(500); };
const shot = async (n) => { for (const [i, y] of [[1, 0], [2, 560], [3, 99999]]) { await p.evaluate((yy) => document.querySelector("#v-home").scrollTo(0, yy), y); await p.waitForTimeout(250); const f = `${String(nomes.length + 1).padStart(2, "0")}-${n}-${i}`; await p.screenshot({ path: `${dir}/${f}.png` }); nomes.push(f); } };
await set("versao", "C"); await shot("marcada-C");
await p.evaluate(() => document.querySelector('[data-x="pend"]').click()); await p.waitForTimeout(300); await shot("marcada-C-pend-aberta");
await set("estado", "semNoite"); await shot("sem-membro-C");
await p.evaluate(() => document.querySelector('[data-x="recap"]').click()); await p.waitForTimeout(300); await shot("sem-membro-C-recap-aberta");
await set("papel", "anfitriao"); await shot("sem-anfitriao-C");
await set("estado", "aberta"); await shot("aberta-C");
console.log("erros:", errs.join("|") || "nenhum"); console.log(nomes.length, "capturas");
const m = await (await b.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
for (let i = 0; i * 6 < nomes.length; i++) { const part = nomes.slice(i * 6, i * 6 + 6); fs.writeFileSync(`${dir}/_m${i}.html`, `<body style="margin:0;background:#444;display:grid;grid-template-columns:repeat(3,390px);gap:8px;padding:8px;width:fit-content">${part.map((n) => `<figure style="margin:0"><img src="${n}.png" width="390"><figcaption style="color:#fff;font:12px sans-serif">${n}</figcaption></figure>`).join("")}</body>`); await m.goto(`file://${dir}/_m${i}.html`); await m.waitForTimeout(300); await m.screenshot({ path: `${dir}/_folha${i + 1}.png`, fullPage: true }); }
await b.close();
