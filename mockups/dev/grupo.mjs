import { chromium } from "./_base.mjs";
const out = "/projects/sandbox/.kiro/artifacts/screenshots";
const b = await chromium.launch({ args: ["--no-sandbox"] });
let falhas = 0; const ok = (c, m) => { console.log(c ? "OK   " : "FALHA", m); if (!c) falhas++; };
for (const d of ["direcao-c", "direcao-a"]) {
  console.log("=====", d);
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(`file:///projects/sandbox/noite-de-jogos/mockups/${d}.html#home`); await p.waitForTimeout(400);
  const sub = () => p.evaluate(() => document.querySelector("#v-home .sub").textContent.trim());
  ok((await sub()) === `Noite de Jogos, temporada ${new Date().getFullYear()}`, "padrão neutro: " + await sub());
  await p.click("#nav [data-go=profile]"); await p.waitForTimeout(200);
  await p.fill("#gnome", "Liga da Sexta <b>"); await p.click("[data-act=gsave]"); await p.waitForTimeout(150);
  await p.screenshot({ path: `${out}/grupo-${d}-perfil.png` });
  await p.click("#nav [data-go=home]"); await p.waitForTimeout(200);
  ok((await sub()).startsWith("Liga da Sexta <b>,"), "nome novo aparece no início sem virar HTML: " + await sub());
  await p.screenshot({ path: `${out}/grupo-${d}-inicio.png` });
  await p.goto(`file:///projects/sandbox/noite-de-jogos/mockups/${d}.html?demo=noite#home`); await p.waitForTimeout(400);
  ok((await sub()).startsWith("Liga da Sexta"), "persiste após recarregar e com noite marcada");
  await p.click("#nav [data-go=profile]"); await p.fill("#gnome", "  "); await p.click("[data-act=gsave]");
  await p.click("#nav [data-go=home]"); ok((await sub()).startsWith("Noite de Jogos"), "vazio volta ao padrão");
  ok(errs.length === 0, "sem erros de script " + errs.join("|"));
}
await b.close(); console.log(falhas ? "FALHAS: " + falhas : "TUDO OK"); process.exit(falhas ? 1 : 0);
