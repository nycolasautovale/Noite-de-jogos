import { chromium } from "playwright"; import fs from "fs";
const D = "/projects/sandbox/.work/dr"; const idx = JSON.parse(fs.readFileSync(D + "/idx.json")).filter(Boolean); const by = Object.fromEntries(idx.map(x => [x[0], x]));
const fsx = fs.readdirSync(D).filter(f => /^\d+\./.test(f)).sort();
const b = await chromium.launch({ args: ["--no-sandbox"] }); const p = await (await b.newContext({ viewport: { width: 1300, height: 1000 } })).newPage();
let n = 0;
for (let k = 0; k < fsx.length; k += 4) {
  const cells = fsx.slice(k, k + 4).map(f => `<figure style="margin:0;width:640px"><div style="color:#fff;font:12px sans-serif;height:20px;white-space:nowrap;overflow:hidden">${+f.slice(0,3)}: ${by[+f.slice(0,3)][2].replace(/ on Dribbble/,"").slice(0,90)}</div><img src="${f}" style="width:640px;height:480px;object-fit:contain;background:#222"></figure>`).join("");
  fs.writeFileSync(`${D}/s${n}.html`, `<body style="margin:0;background:#444;display:flex;flex-wrap:wrap;gap:6px;padding:6px;width:1300px">${cells}</body>`);
  await p.goto(`file://${D}/s${n}.html`); await p.waitForTimeout(300); await p.screenshot({ path: `${D}/sheet${String(n).padStart(2,"0")}.png`, fullPage: true }); n++;
}
console.log(n); await b.close();
