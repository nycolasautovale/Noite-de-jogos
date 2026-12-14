import { chromium } from "playwright";
const out = "/projects/sandbox/.kiro/artifacts/screenshots";
const b = await chromium.launch({ args: ["--no-sandbox"] });
let falhas = 0; const ok = (c, m) => { console.log(c ? "OK   " : "FALHA", m); if (!c) falhas++; };
for (const d of ["direcao-c", "direcao-a"]) {
  console.log("=====", d);
  const base = `file:///projects/sandbox/noite-de-jogos/mockups/${d}.html`;
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  const on = (pg = p) => pg.evaluate(() => document.querySelector("#login").classList.contains("on"));
  // admin logado gera o link
  await p.addInitScript(() => { if (!localStorage.getItem("nj-sessao")) localStorage.setItem("nj-sessao", JSON.stringify({ id: "bruno", email: "bruno.dados@gmail.com", nome: "Bruno" })); });
  await p.goto(base + "#profile"); await p.waitForTimeout(400);
  ok(await p.isVisible("[data-act=cvnovo]"), "admin vê 'Gerar link de convite'");
  await p.click("[data-act=cvnovo]"); await p.waitForTimeout(200);
  const link = await p.inputValue("#cvlink");
  ok(/\?convite=[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(link), "link gerado: " + link);
  const zap = await p.getAttribute("#cvzap", "href");
  ok(zap.startsWith("https://wa.me/?text=") && decodeURIComponent(zap).includes(link), "botão do WhatsApp leva o link");
  await p.evaluate(() => document.querySelector("#cvlink").scrollIntoView({ block: "center" }));
  await p.click("[data-act=cvcopy]"); await p.waitForTimeout(200);
  ok((await p.textContent("#toast")).includes("Link copiado"), "copiar avisa: " + await p.textContent("#toast"));
  await p.screenshot({ path: `${out}/convite-${d}-1-admin.png` });
  const c1 = link;
  await p.click("[data-act=cvnovo]"); await p.waitForTimeout(200);
  ok((await p.inputValue("#cvlink")) !== c1, "gerar outro troca o código");
  // convidado abre o link em outro aparelho (contexto limpo)
  const ctx2 = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const q = await ctx2.newPage(); const e2 = []; q.on("pageerror", (e) => e2.push(e.message));
  await q.goto(link.replace(/^.*mockups\//, base.replace(/direcao-.\.html$/, "")) + "#home"); await q.waitForTimeout(400);
  ok(await on(q) && (await q.textContent("#login")).includes("Você foi convidado"), "link mostra a tela de convite");
  await q.screenshot({ path: `${out}/convite-${d}-2-convidado.png` });
  await q.click("[data-act=lggoogle]"); await q.waitForTimeout(350); await q.click("[data-act=lgconta][data-id=marina]"); await q.waitForTimeout(1400);
  ok(!(await on(q)), "conta sem convite entra pelo link");
  ok((await q.textContent("#toast")).includes("entrou no grupo"), "aviso: " + await q.textContent("#toast"));
  ok(!(await q.evaluate(() => !!document.querySelector("[data-act=cvnovo]"))), "membro comum não vê o gerador de convite");
  // link ruim
  const ctx3 = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const r = await ctx3.newPage(); await r.goto(base + "?convite=lixo#home"); await r.waitForTimeout(400);
  ok((await r.textContent("#login")).includes("não vale mais"), "link inválido avisa");
  await r.click("[data-act=lggoogle]"); await r.waitForTimeout(350); await r.click("[data-act=lgconta][data-id=marina]"); await r.waitForTimeout(1400);
  ok((await r.textContent("#login")).includes("ainda não está no grupo"), "link inválido não dá acesso");
  ok(errs.length + e2.length === 0, "sem erros de script");
}
await b.close(); console.log(falhas ? "FALHAS: " + falhas : "TUDO OK"); process.exit(falhas ? 1 : 0);
