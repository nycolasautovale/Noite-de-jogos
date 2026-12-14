import { chromium } from "./_base.mjs"; import crypto from "crypto";
const out = "/projects/sandbox/.kiro/artifacts/screenshots";
const b = await chromium.launch({ args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const errs = []; p.on("pageerror", e => errs.push(e.message));
await p.goto("file:///projects/sandbox/noite-de-jogos/mockups/direcao-c.html#profile"); await p.waitForTimeout(400);
await p.click("[data-act=medal][data-id=fogo]"); await p.waitForTimeout(1200);
const bb = await (await p.$("#tl canvas")).boundingBox(); const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
const clip = { x: bb.x - 10, y: bb.y - 10, width: bb.width + 20, height: bb.height + 20 };
const h = async (n) => { const buf = await p.screenshot({ clip, path: `${out}/3d-${n}.png` }); return crypto.createHash("md5").update(buf).digest("hex").slice(0, 8); };
for (let i = 0; i < 2; i++) { await p.mouse.move(cx - 66, cy); await p.mouse.down(); await p.mouse.move(cx + 66, cy, { steps: 16 }); await p.waitForTimeout(150); await p.mouse.up(); await p.waitForTimeout(100); }
const a = await h("costas-0"); await p.waitForTimeout(2500); const c = await h("costas-1"); await p.waitForTimeout(2000); const d = await h("costas-2");
console.log("pose após soltar / +2,5s / +4,5s:", a, c, d, c === d ? "PARADA, sem voltar para a frente" : "ainda mexendo");
// arrasto para o outro lado: ver a frente e depois um giro vertical
await p.mouse.move(cx, cy - 60); await p.mouse.down(); await p.mouse.move(cx, cy + 40, { steps: 12 }); await p.waitForTimeout(150); await p.mouse.up();
await p.waitForTimeout(1500); await h("vertical");
// duplo toque volta para a frente
await p.mouse.click(cx, cy); await p.waitForTimeout(80); await p.mouse.click(cx, cy); await p.waitForTimeout(1200); await h("duplo-toque");
console.log("erros:", errs.join(" | ") || "nenhum");
await b.close();
