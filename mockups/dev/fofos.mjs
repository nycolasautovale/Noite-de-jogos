import { chromium } from "./_base.mjs";
const b = await chromium.launch({ args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let falhas = 0; const ok = (c, m) => { console.log(c ? "OK   " : "FALHA", m); if (!c) falhas++; };
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
const u = (q = "") => `file:///projects/sandbox/noite-de-jogos/mockups/index.html?demo=noite${q}#home`;
const tema = () => p.evaluate(() => [document.documentElement.dataset.tema || "papel", document.documentElement.dataset.fofo || ""].join("|"));
await p.goto(u("&tema=confeitaria")); await p.waitForTimeout(500);
ok((await tema()) === "confeitaria|1", "abre direto na Confeitaria pelo endereço");
ok(await p.isVisible("#alt.on"), "barra de prévia A B C aparece");
for (const [k, esperado] of [["jardim", "jardim|1"], ["opala", "opala|1"], ["confeitaria", "confeitaria|1"]]) {
  await p.click(`#alt [data-id=${k}]`); await p.waitForTimeout(350);
  ok((await tema()) === esperado, `alterna para ${k} sem recarregar`);
}
await p.click("#nav [data-go=games]"); await p.waitForTimeout(400); await p.click("#alt [data-id=jardim]"); await p.waitForTimeout(400);
ok(await p.isVisible("#v-games.on"), "continua na mesma tela depois de trocar");
await p.click("#alt [data-id=opala]"); await p.waitForTimeout(300); await p.click("#nav [data-go=profile]"); await p.waitForTimeout(400);
ok((await p.locator("#estilos .chip").count()) === 5, "Perfil lista os 5 estilos");
ok((await p.locator("#cores").count()) === 0, "cor do tema só existe no Papel");
ok(await p.isVisible("#sons"), "sons disponíveis também nos estilos novos");
await p.click("#alt [data-id=papel]"); await p.waitForTimeout(400);
ok((await tema()) === "papel|" && !(await p.isVisible("#alt.on")), "Sair volta ao Papel e esconde a barra");
await p.goto(u("&tema=jardim")); await p.reload(); await p.waitForTimeout(900); await p.click("#v-home #tkH"); await p.waitForTimeout(1600);
ok(await p.evaluate(() => !!document.querySelector("#tkt.torn")), "o ticket rasga no Jardim");
await p.goto(u("&tema=opala&jogos_ver=estante")); await p.reload(); await p.waitForTimeout(500); await p.click("#nav [data-go=games]"); await p.waitForTimeout(1500);
ok(await p.evaluate(() => !!document.querySelector("#gsh canvas")), "a estante 3D aparece na Opala");
ok(errs.length === 0, "sem erros de script " + errs.join("|"));
await b.close(); console.log(falhas ? "FALHAS: " + falhas : "TUDO OK"); process.exit(falhas ? 1 : 0);
