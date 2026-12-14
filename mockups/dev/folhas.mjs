/* Monta folhas de contato (4 telas por folha) a partir das capturas de tour.mjs. Uso: node folhas.mjs retro [porFolha] */
import { chromium } from "playwright"; import fs from "fs";
const tema = process.argv[2] || "retro", per = +(process.argv[3] || 4), dir = `/projects/sandbox/.work/tour-${tema}`;
const names = fs.readdirSync(dir).filter((f) => /^\d\d-.*\.png$/.test(f)).sort().map((f) => f.replace(".png", ""));
const b = await chromium.launch({ args: ["--no-sandbox"] }); const m = await (await b.newContext({ viewport: { width: 8 + per * 398, height: 900 } })).newPage();
for (let i = 0; i * per < names.length; i++) {
  const part = names.slice(i * per, i * per + per);
  fs.writeFileSync(`${dir}/_m.html`, `<body style="margin:0;background:#444;display:flex;gap:8px;padding:8px">${part.map((n) => `<figure style="margin:0"><img src="${n}.png" width="390"><figcaption style="color:#fff;font:12px sans-serif">${n}</figcaption></figure>`).join("")}</body>`);
  await m.goto(`file://${dir}/_m.html`); await m.waitForTimeout(300); await m.screenshot({ path: `${dir}/_folha${i + 1}.png`, fullPage: true });
}
console.log(Math.ceil(names.length / per), "folhas"); await b.close();
