import { chromium } from "./_base.mjs";
const out = "/projects/sandbox/.kiro/artifacts/screenshots";
const b = await chromium.launch({ args: ["--no-sandbox"] }); const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true })).newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
const u = (h) => `file:///projects/sandbox/noite-de-jogos/mockups/index.html?demo=noite#${h}`;
for (const [n, h] of [["home", "home"], ["jogos", "games"], ["perfil", "profile"]]) { await p.goto(u(h)); await p.reload(); await p.waitForTimeout(1100); await p.screenshot({ path: `${out}/papel-${n}.png` }); }
console.log("erros:", errs.join("|") || "nenhum"); await b.close();
