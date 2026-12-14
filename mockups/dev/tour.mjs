/* Percorre as telas principais e salva capturas + folhas de contato. Uso: node tour.mjs [retro|papel] */
import { chromium } from "./_base.mjs"; import fs from "fs";
const tema = process.argv[2] || "retro", dir = `/projects/sandbox/.work/tour-${tema}`; fs.mkdirSync(dir, { recursive: true });
const url = `file:///projects/sandbox/noite-de-jogos/mockups/index.html`;
const b = await chromium.launch({ args: ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const mk = async (extra = {}) => { const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, ...extra }); const p = await c.newPage(); p.on("pageerror", (e) => console.log("ERRO", e.message)); return p; };
const names = [];
const shot = async (p, n) => { await p.waitForTimeout(450); await p.screenshot({ path: `${dir}/${String(names.length + 1).padStart(2, "0")}-${n}.png` }); names.push(`${String(names.length + 1).padStart(2, "0")}-${n}`); };
const T = (n, fn) => async () => { try { await fn(); } catch (e) { console.log("falhou", n, e.message.split("\n")[0]); } };
const q = `tema=${tema === "retro" ? "retro" : "papel"}`;
let p = await mk();
const go = async (h, extra = "") => { await p.goto(`${url}?demo=noite&${q}${extra}#${h}`); await p.reload(); await p.waitForTimeout(500); };
const nav = (k) => p.click(`#nav [data-go=${k}]`);
const close = () => p.evaluate(() => document.querySelector("#scrim").click());
await T("home", async () => { await go("home"); await shot(p, "home"); })();
await T("games", async () => { await nav("games"); await shot(p, "jogos-grade"); await p.click("[data-act=game][data-id=catan]"); await shot(p, "jogo-ficha"); await close(); })();
await T("estante", async () => { await go("games", "&jogos_ver=estante"); await p.waitForTimeout(1200); await shot(p, "jogos-estante"); })();
await T("night", async () => { await go("night"); await shot(p, "noite-fechada"); await p.click("#v-night [data-act=rsvp]"); await p.click("[data-act=room]"); await shot(p, "noite-aberta"); })();
await T("spin", async () => { await p.evaluate(() => document.querySelector("[data-go=spin]").click()); await shot(p, "sorteio"); await p.click("[data-act=filters]"); await shot(p, "filtros"); await close(); await p.click("#spinBtn"); await p.waitForTimeout(7200); await shot(p, "sorteio-resultado"); })();
await T("spin-shelf", async () => { await go("night", "&sorteio=estante"); await p.click("#v-night [data-act=rsvp]"); await p.click("[data-act=room]"); await p.evaluate(() => document.querySelector("[data-go=spin]").click()); await p.waitForTimeout(1200); await shot(p, "sorteio-estante"); })();
await T("play", async () => { await go("night"); await p.click("#v-night [data-act=rsvp]"); await p.click("[data-act=room]"); await nav("games"); await p.click("[data-act=game][data-id=azul]"); await p.click("[data-act=play][data-id=azul]"); await shot(p, "fila-sorteio-jogadores"); await p.click("[data-act=draw]"); await p.waitForTimeout(5800); await shot(p, "jogadores-sorteados"); await p.click("#dgo"); await shot(p, "partida"); await p.click("[data-act=dice]"); await shot(p, "dados"); await p.click("[data-act=droll]").catch(() => {}); await p.waitForTimeout(900); await shot(p, "dados-rolados"); await close(); })();
await T("rank", async () => { await go("rank"); await shot(p, "placar"); })();
await T("perfil", async () => { await go("profile"); await shot(p, "perfil"); await p.evaluate(() => document.querySelector("#v-profile").scrollTo(0, 700)); await shot(p, "perfil-2"); await p.evaluate(() => document.querySelector("#v-profile").scrollTo(0, 99999)); await shot(p, "perfil-3"); await p.evaluate(() => document.querySelector("#v-profile").scrollTo(0, 0)); await p.click("[data-act=allach]"); await shot(p, "conquistas"); await p.click("#sheet [data-act=medal][data-id=ano]"); await p.waitForTimeout(1200); await shot(p, "medalha-3d"); await close(); await p.click("[data-act=demo]"); await p.waitForTimeout(1500); await shot(p, "desbloqueio"); })();
await T("config", async () => { await go("config"); await shot(p, "config"); })();
await T("vazio", async () => { await p.goto(`${url}?${q}#home`); await p.reload(); await shot(p, "inicio-vazio"); })();
await T("login", async () => { const l = await mk(); await l.addInitScript(() => { localStorage.removeItem("nj-sessao"); }); await l.goto(`${url}?${q}#home`); await l.waitForTimeout(500); await l.screenshot({ path: `${dir}/${String(names.length + 1).padStart(2, "0")}-login.png` }); names.push(`${String(names.length + 1).padStart(2, "0")}-login`); await l.click("[data-act=lggoogle]"); await l.waitForTimeout(500); await l.screenshot({ path: `${dir}/${String(names.length + 1).padStart(2, "0")}-login-contas.png` }); names.push(`${String(names.length + 1).padStart(2, "0")}-login-contas`); })();
// folhas de contato
const c = await b.newContext({ viewport: { width: 1600, height: 900 } }); const m = await c.newPage();
const per = 4; for (let i = 0; i * per < names.length; i++) {
  const part = names.slice(i * per, i * per + per);
  await m.setContent(`<body style="margin:0;background:#444;display:flex;gap:8px;padding:8px">${part.map((n) => `<figure style="margin:0"><img src="file://${dir}/${n}.png" width="390"><figcaption style="color:#fff;font:12px sans-serif">${n}</figcaption></figure>`).join("")}</body>`);
  await m.waitForTimeout(300); await m.screenshot({ path: `${dir}/_folha${i + 1}.png`, fullPage: true });
}
console.log(names.join(" ")); await b.close();
