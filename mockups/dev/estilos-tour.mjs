/* Capturas do mockup estilos.html: cada estilo, atual e com capricho, nas 4 telas. Folhas de contato em /projects/sandbox/.work/estilos. */
import { chromium } from "playwright"; import fs from "fs";
const dir = "/projects/sandbox/.work/estilos"; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true })).newPage(); const errs = [];
p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => { if (m.type() === "error" && !/vibrate|GPU|WebGL/i.test(m.text())) errs.push(m.text()); });
await p.goto("file:///projects/sandbox/noite-de-jogos/mockups/estilos.html?demo=noite"); await p.waitForTimeout(1500);
const e = (k, v) => p.evaluate(([k, v]) => document.querySelector(`#est [data-e="${k}:${v}"]`).click(), [k, v]);
const COMBOS = [["papel", false, false], ["papel", true, false], ["papel-letras", false, true], ["caderno", false, false], ["caderno", true, false], ["retro", false, false], ["retro", true, false], ["opala", false, false], ["opala", true, false], ["arena", true, false]];
const TELAS = [["inicio", 700], ["conquista", 2200], ["desbloqueio", 2200], ["sorteio", 900]];
const nomes = [];
for (const [t0, cap, letras] of COMBOS) {
  const t = t0.replace("-letras", "");
  await e("tema", t); if (t !== "arena") await e("cap", String(cap)); if (t === "papel") await e("letras", String(letras)); await p.waitForTimeout(500);
  for (const [tela, espera] of TELAS) {
    await e("ir", tela); await p.waitForTimeout(espera);
    const f = `${t0}-${cap ? "capricho" : "atual"}-${tela}`; await p.screenshot({ path: `${dir}/${f}.png` }); nomes.push(f);
    if (tela === "inicio") { await p.evaluate(() => document.querySelector("#v-home").scrollTo(0, 560)); await p.waitForTimeout(300); await p.screenshot({ path: `${dir}/${t0}-${cap ? "capricho" : "atual"}-inicio2.png` }); nomes.push(`${t0}-${cap ? "capricho" : "atual"}-inicio2`); }
  }
  await p.evaluate(() => { const u = document.querySelector("#unlock"); if (u.classList.contains("on")) u.querySelector('[data-act="uprof"]').click(); const s = document.querySelector("#sheet"); if (s.classList.contains("on")) document.querySelector("#scrim").click(); });
}
console.log("erros:", errs.join("|") || "nenhum"); console.log(nomes.length, "capturas");
/* folhas: uma por estilo (linha atual e linha capricho) */
const m = await (await b.newContext({ viewport: { width: 1250, height: 900 } })).newPage();
const COLS = ["inicio", "inicio2", "conquista", "desbloqueio", "sorteio"];
for (const t of ["papel", "papel-letras", "caderno", "retro", "opala", "arena"]) {
  const linhas = (t === "arena" ? [true] : t === "papel-letras" ? [false] : [false, true]).map((cap) => `<div style="display:flex;gap:6px;margin-bottom:6px">${COLS.map((c) => `<figure style="margin:0"><img src="${t}-${cap ? "capricho" : "atual"}-${c}.png" width="240"><figcaption style="color:#fff;font:11px sans-serif">${t} ${cap ? "capricho" : "atual"} ${c}</figcaption></figure>`).join("")}</div>`).join("");
  fs.writeFileSync(`${dir}/_f-${t}.html`, `<body style="margin:0;background:#444;padding:6px;width:fit-content">${linhas}</body>`);
  await m.goto(`file://${dir}/_f-${t}.html`); await m.waitForTimeout(300); await m.screenshot({ path: `${dir}/_folha-${t}.png`, fullPage: true });
}
await b.close();
