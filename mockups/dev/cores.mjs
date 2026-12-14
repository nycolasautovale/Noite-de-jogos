import { chromium } from "./_base.mjs"; import fs from "fs";
const out = "/projects/sandbox/.kiro/artifacts/screenshots";
const b = await chromium.launch({ args: ["--no-sandbox"] });
const imgs = [];
for (const cor of ["noite", "feltro", "vinho"]) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  await p.goto(`file:///projects/sandbox/noite-de-jogos/mockups/direcao-c.html?cor=${cor}#home`); await p.waitForTimeout(500);
  const f = `/tmp/cor-${cor}.png`; await p.screenshot({ path: f }); imgs.push([cor, f]); await p.close();
}
const html = `<body style="margin:0;background:#0c0f10;display:flex;gap:24px;padding:24px;font:600 18px system-ui;color:#ddd">${imgs.map(([c, f]) => `<div style="text-align:center"><img src="file://${f}" width="390" style="border-radius:22px;display:block;margin-bottom:10px">${c === "noite" ? "noite (padrão)" : c}</div>`).join("")}</body>`;
fs.writeFileSync("/tmp/cores.html", html);
const q = await b.newPage({ viewport: { width: 1290, height: 940 } });
await q.goto("file:///tmp/cores.html"); await q.waitForTimeout(400);
await q.screenshot({ path: `${out}/cores-feltro-vinho-noite.png` });
await b.close();
