import { chromium } from "./_base.mjs";
const out = "/projects/sandbox/.kiro/artifacts/screenshots";
const b = await chromium.launch({ args: ["--no-sandbox"] });
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true })).newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto("file:///projects/sandbox/noite-de-jogos/mockups/direcao-c.html?demo=noite#home"); await p.waitForTimeout(500);
const st = () => p.evaluate(() => ({ torn: document.querySelector("#tkt").classList.contains("torn"), p: document.querySelector("#tkt").style.getPropertyValue("--p") }));
console.log("repouso:", JSON.stringify(await st()));
await p.screenshot({ path: `${out}/rasgo-0-repouso.png` });
const bb = await (await p.$("#tkH")).boundingBox(), tk = await (await p.$("#tkt")).boundingBox();
await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down();
for (const f of [0.25, 0.5, 0.9]) {
  await p.mouse.move(bb.x + bb.width / 2 + (tk.width - 20 - bb.width) * f, bb.y + bb.height / 2, { steps: 6 }); await p.waitForTimeout(120);
  console.log(`arrastando ${Math.round(f * 100)}%:`, JSON.stringify(await st()));
  await p.screenshot({ path: `${out}/rasgo-${Math.round(f * 100)}.png`, clip: { x: tk.x - 10, y: tk.y - 10, width: tk.width + 30, height: tk.height + 40 } });
}
await p.mouse.up(); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/rasgo-caindo.png`, clip: { x: tk.x - 10, y: tk.y - 10, width: tk.width + 30, height: tk.height + 120 } }); console.log("soltou aos 90%:", JSON.stringify(await st()));
await p.waitForTimeout(1500); console.log("final:", JSON.stringify(await st()));
// soltar cedo: volta
await p.click("[data-act=undo]"); await p.waitForTimeout(900);
const b2 = await (await p.$("#tkH")).boundingBox(); await p.mouse.move(b2.x + b2.width / 2, b2.y + b2.height / 2); await p.mouse.down(); await p.mouse.move(b2.x + b2.width / 2 + 100, b2.y + b2.height / 2, { steps: 8 }); await p.waitForTimeout(100); await p.mouse.up(); await p.waitForTimeout(500);
console.log("soltou cedo ->", JSON.stringify(await st()));
console.log("erros:", errs.join("|") || "nenhum"); await b.close();
