import { chromium } from "./_base.mjs";
const out = "/projects/sandbox/.kiro/artifacts/screenshots";
const b = await chromium.launch({ args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
const base = "file:///projects/sandbox/noite-de-jogos/mockups/index.html";
await p.goto(`${base}?demo=noite&tema=retro#home`); await p.waitForTimeout(700);
for (const [nome, hash] of [["jogos", "games"], ["noite", "night"], ["placar", "rank"], ["perfil", "profile"]]) {
  await p.click(`#nav [data-go=${hash}]`); await p.waitForTimeout(600);
  await p.screenshot({ path: `${out}/retro-${nome}.png` });
}
await p.click("#nav [data-go=night]"); await p.waitForTimeout(300);
await p.evaluate(() => document.querySelector("[data-go=spin]")?.click()); await p.waitForTimeout(700); await p.screenshot({ path: `${out}/retro-sorteio.png` });
console.log("erros:", errs.join("|") || "nenhum"); await b.close();
