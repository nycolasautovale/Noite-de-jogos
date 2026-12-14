import { chromium } from "./_base.mjs";
const out = "/projects/sandbox/.kiro/artifacts/screenshots";
const b = await chromium.launch({ args: ["--no-sandbox"] });
let falhas = 0; const ok = (c, m) => { console.log(c ? "OK   " : "FALHA", m); if (!c) falhas++; };
for (const d of ["direcao-c", "direcao-a"]) {
  console.log("=====", d);
  const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true })).newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(`file:///projects/sandbox/noite-de-jogos/mockups/${d}.html#profile`); await p.waitForTimeout(400);
  const t = (s) => p.evaluate((q) => document.querySelector(q)?.textContent.replace(/\s+/g, " ").trim(), s);
  await p.click("[data-act=cvnovo]"); await p.waitForTimeout(150);
  ok((await t("#cvinfo")).includes("faltam 7 dias"), "padrão 7 dias: " + await t("#cvinfo"));
  await p.click("[data-act=cvdias][data-id='30']"); await p.waitForTimeout(150);
  ok(await p.evaluate(() => document.querySelector("[data-id='30']").classList.contains("on")), "escolhe 30 dias para os próximos");
  await p.click("[data-act=cvnovo]"); await p.waitForTimeout(150);
  ok((await t("#cvinfo")).includes("faltam 30 dias"), "novo link vale 30 dias: " + await t("#cvinfo"));
  await p.screenshot({ path: `${out}/convite2-${d}-1.png` });
  // vence
  await p.evaluate(() => { const c = JSON.parse(localStorage.getItem("nj-convite")); c.exp = Date.now() - 1000; localStorage.setItem("nj-convite", JSON.stringify(c)); });
  await p.reload(); await p.waitForTimeout(400);
  ok(!(await p.isVisible("#cvlink")) && (await t("#cvvenceu"))?.includes("venceu"), "link vencido some e avisa: " + await t("#cvvenceu"));
  ok((await t("[data-act=cvnovo]")) === "Gerar link novo", "botão vira 'Gerar link novo'");
  await p.screenshot({ path: `${out}/convite2-${d}-2-venceu.png` });
  await p.click("[data-act=cvnovo]"); await p.waitForTimeout(150);
  ok(await p.isVisible("#cvlink") && !(await p.isVisible("#cvvenceu")), "gerar de novo volta ao normal");
  ok(errs.length === 0, "sem erros de script");
}
await b.close(); console.log(falhas ? "FALHAS: " + falhas : "TUDO OK"); process.exit(falhas ? 1 : 0);
