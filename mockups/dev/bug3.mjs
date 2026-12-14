import { chromium } from "./_base.mjs";
const out = "/projects/sandbox/.kiro/artifacts/screenshots";
const b = await chromium.launch({ args: ["--no-sandbox"] });
let falhas = 0; const ok = (c, m) => { console.log(c ? "OK   " : "FALHA", m); if (!c) falhas++; };
for (const [nome, o] of [["desktop", { viewport: { width: 1440, height: 900 } }], ["celular", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }]]) {
  const p = await (await b.newContext(o)).newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto("file:///projects/sandbox/noite-de-jogos/mockups/direcao-c.html?demo=noite#home"); await p.waitForTimeout(500);
  const geo = () => p.evaluate(() => { const h = document.querySelector("#tkH"), r = h.getBoundingClientRect(), pr = document.querySelector("#tkStub").getBoundingClientRect(); return { left: Math.round(r.left - pr.left), w: Math.round(r.width) }; });
  const rest = await geo(); const bb = await (await p.$("#tkH")).boundingBox();
  await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await p.waitForTimeout(600);
  const hold = await geo(); await p.screenshot({ path: `${out}/corrigido-${nome}-segurando.png` });
  ok(hold.left === rest.left && hold.w === rest.w, `${nome}: segurar sem mexer mantém o botão no lugar (${rest.left}px, ${rest.w}px de largura → ${hold.left}px, ${hold.w}px)`);
  await p.mouse.move(bb.x + bb.width / 2 + 90, bb.y + bb.height / 2, { steps: 8 }); await p.waitForTimeout(100);
  const mid = await geo(); ok(mid.w === rest.w && mid.left > rest.left + 60, `${nome}: arrastar acompanha o dedo sem encolher (${mid.left}px, largura ${mid.w}px)`);
  await p.mouse.up(); await p.waitForTimeout(500);
  const back = await geo(); ok(back.left === rest.left, `${nome}: soltar na metade devolve ao início`);
  // Não vou -> mudar de ideia: nunca dois carimbos visíveis ao mesmo tempo
  await p.click("[data-act=rsvpno]"); await p.waitForTimeout(1400);
  ok(await p.evaluate(() => [...document.querySelectorAll("#tkt .stamp")].map((e) => e.textContent).join() === "NÃO VOU"), `${nome}: após Não vou só há o carimbo NÃO VOU`);
  await p.click("#tkH");
  let maxVisiveis = 0, textos = new Set();
  for (let t = 0; t < 40; t++) { const n = await p.evaluate(() => [...document.querySelectorAll("#tkt .stamp")].filter((e) => { const cs = getComputedStyle(e); return +cs.opacity > 0.35 && !e.classList.contains("out"); }).map((e) => e.textContent)); n.forEach((x) => textos.add(x)); maxVisiveis = Math.max(maxVisiveis, n.length); await p.waitForTimeout(40); }
  ok(maxVisiveis <= 1, `${nome}: durante a troca, no máximo ${maxVisiveis} carimbo(s) visível(is) ao mesmo tempo`);
  await p.waitForTimeout(500);
  ok(await p.evaluate(() => [...document.querySelectorAll("#tkt .stamp")].map((e) => e.textContent).join() === "VOU"), `${nome}: no fim só há o carimbo VOU`);
  await p.screenshot({ path: `${out}/corrigido-${nome}-confirmado.png` });
  console.log(nome, "erros:", errs.join("|") || "nenhum");
}
console.log(falhas ? `${falhas} FALHA(S)` : "tudo certo"); await b.close();
