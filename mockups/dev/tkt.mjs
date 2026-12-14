import { chromium } from "./_base.mjs";
const out = "/projects/sandbox/.kiro/artifacts/screenshots";
const b = await chromium.launch({ args: ["--no-sandbox"] });
for (const d of ["direcao-c", "direcao-b", "direcao-a"]) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(`file:///projects/sandbox/noite-de-jogos/mockups/${d}.html?demo=noite#home`); await p.waitForTimeout(500);
  const st = () => p.evaluate(() => document.querySelector("#v-home .tkt") ? (document.querySelector("#tkt").classList.contains("torn") ? "rasgado" : document.querySelector("#tkt .stamp.no") ? "não vou" : "intacto") : "(direção A: sem ticket)");
  console.log(d, "inicial:", await st());
  if (d !== "direcao-a") {
    await p.screenshot({ path: `${out}/ticket-${d}-1-intacto.png` });
    const bb = await (await p.$("#tkH")).boundingBox(), tk = await (await p.$("#tkt")).boundingBox();
    await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down();
    await p.mouse.move(bb.x + 150, bb.y + bb.height / 2, { steps: 12 }); await p.waitForTimeout(150);
    await p.screenshot({ path: `${out}/ticket-${d}-2-arrastando.png` });
    // solta no meio: deve voltar
    await p.mouse.up(); await p.waitForTimeout(500); console.log(d, "soltou na metade ->", await st(), "| posição da tesoura:", await p.evaluate(() => document.querySelector("#tkH").style.transform));
    // rasga de verdade
    const b2 = await (await p.$("#tkH")).boundingBox();
    await p.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2); await p.mouse.down(); await p.mouse.move(tk.x + tk.width - 20, b2.y + b2.height / 2, { steps: 18 }); await p.waitForTimeout(40); await p.mouse.up();
    await p.waitForTimeout(450); await p.screenshot({ path: `${out}/ticket-${d}-3-rasgando.png` });
    await p.waitForTimeout(1500); console.log(d, "depois de rasgar:", await st(), "| minha resposta:", await p.evaluate(() => document.querySelector(".tkn") ? document.querySelector(".tkn").textContent : "-"));
    await p.screenshot({ path: `${out}/ticket-${d}-4-confirmado.png` });
    await p.click("[data-act=undo]"); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/ticket-${d}-5-desfazendo.png` }); await p.waitForTimeout(800);
    console.log(d, "após desfazer:", await st());
    // toque simples na tesoura
    await p.click("#tkH"); await p.waitForTimeout(2000); console.log(d, "após tocar na tesoura:", await st());
    await p.click("[data-act=undo]"); await p.waitForTimeout(900);
    await p.click("[data-act=rsvpno]"); await p.waitForTimeout(350); await p.screenshot({ path: `${out}/ticket-${d}-6-nao-vou-animando.png` }); await p.waitForTimeout(1000);
    console.log(d, "após Não vou:", await st()); await p.screenshot({ path: `${out}/ticket-${d}-7-nao-vou.png` });
  }
  console.log(d, "erros:", errs.join("|") || "nenhum"); await p.close();
}
await b.close();
