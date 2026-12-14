/* Estilo Retrô: arte em pixel (capas e medalhas), ícones de pixel e sons de 8 bits.
   Tudo isso só age com html[data-tema="retro"]; no estilo Papel este arquivo não faz nada. */
(() => {
const root = document.documentElement;
const on = () => root.dataset.tema === "retro";
const art = () => on() && root.dataset.arte !== "orig";

/* ---------- arte em pixel: grade fina e paleta própria de cada imagem (corte mediano) ---------- */
function medianCut(px, k) {
  let boxes = [px];
  while (boxes.length < k) {
    let bi = -1, br = -1;
    boxes.forEach((bx, i) => { if (bx.length < 2) return; let mn = [255, 255, 255], mx = [0, 0, 0]; for (const p of bx) for (let c = 0; c < 3; c++) { if (p[c] < mn[c]) mn[c] = p[c]; if (p[c] > mx[c]) mx[c] = p[c]; } const rg = Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) * Math.sqrt(bx.length); if (rg > br) { br = rg; bi = i; } });
    if (bi < 0 || br <= 0) break;
    const bx = boxes[bi]; let mn = [255, 255, 255], mx = [0, 0, 0];
    for (const p of bx) for (let c = 0; c < 3; c++) { if (p[c] < mn[c]) mn[c] = p[c]; if (p[c] > mx[c]) mx[c] = p[c]; }
    const ch = (mx[0] - mn[0] >= mx[1] - mn[1] && mx[0] - mn[0] >= mx[2] - mn[2]) ? 0 : (mx[1] - mn[1] >= mx[2] - mn[2] ? 1 : 2);
    bx.sort((p, q) => p[ch] - q[ch]); const m = bx.length >> 1;
    boxes.splice(bi, 1, bx.slice(0, m), bx.slice(m));
  }
  return boxes.map((bx) => { let r = 0, g = 0, b = 0; for (const p of bx) { r += p[0]; g += p[1]; b += p[2]; } const n = bx.length || 1; return [Math.round(r / n), Math.round(g / n), Math.round(b / n)]; });
}
const cache = new Map();
function pixelate(svg) {
  if (svg.dataset.px) return;
  const r = svg.getBoundingClientRect(); const w = r.width, h = r.height;
  if (!w || !h) { svg.dataset.px = "wait"; requestAnimationFrame(() => { delete svg.dataset.px; if (svg.isConnected && art()) pixelate(svg); }); return; }
  svg.dataset.px = "1";
  const stk = svg.classList.contains("stk"), block = stk && w <= 80 ? 1 : 2, K = stk ? 24 : 28;
  const gw = Math.max(12, Math.round(w / block)), gh = Math.max(12, Math.round(h / block));
  const clone = svg.cloneNode(true); clone.removeAttribute("style"); clone.removeAttribute("class");
  const vb = (svg.getAttribute("viewBox") || "0 0 100 100").split(/\s+/).map(Number), iw = vb[2], ih = vb[3];
  clone.setAttribute("width", iw); clone.setAttribute("height", ih); clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const xml = new XMLSerializer().serializeToString(clone), key = xml + "|" + gw + "x" + gh + (stk ? "s" : "c");
  const build = (data) => {
    if (!svg.isConnected) return;
    const cv = document.createElement("canvas"); cv.width = gw; cv.height = gh; cv.className = "px " + (svg.getAttribute("class") || "").replace(/\b(art|stk)\b/g, "").trim();
    cv.setAttribute("style", svg.getAttribute("style") || "");
    if (svg.hasAttribute("width")) { cv.style.width = svg.getAttribute("width") + "px"; cv.style.height = svg.getAttribute("height") + "px"; }
    else { cv.style.width = "100%"; cv.style.height = "100%"; cv.style.objectFit = "cover"; }
    cv.setAttribute("aria-hidden", "true");
    cv.getContext("2d").putImageData(data, 0, 0);
    svg.replaceWith(cv);
  };
  if (cache.has(key)) { build(new ImageData(new Uint8ClampedArray(cache.get(key)), gw, gh)); return; }
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas"); c.width = gw; c.height = gh; const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = "high";
    const sc = stk ? Math.min(gw / iw, gh / ih) : Math.max(gw / iw, gh / ih);
    x.drawImage(img, (gw - iw * sc) / 2, (gh - ih * sc) / 2, iw * sc, ih * sc);
    const d = x.getImageData(0, 0, gw, gh), a = d.data, px = [];
    for (let k = 0; k < a.length; k += 4) if (a[k + 3] >= 128) px.push([a[k], a[k + 1], a[k + 2]]);
    const pal = px.length ? medianCut(px, K) : [[0, 0, 0]];
    for (let k = 0; k < a.length; k += 4) {
      if (a[k + 3] < 128) { a[k + 3] = 0; continue; }
      let best = 0, bd = 1e9; for (let i = 0; i < pal.length; i++) { const p = pal[i], dr = a[k] - p[0], dg = a[k + 1] - p[1], db = a[k + 2] - p[2], dd = dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11; if (dd < bd) { bd = dd; best = i; } }
      a[k] = pal[best][0]; a[k + 1] = pal[best][1]; a[k + 2] = pal[best][2]; a[k + 3] = 255;
    }
    cache.set(key, new Uint8ClampedArray(a)); build(d);
  };
  img.onerror = () => { svg.classList.add("px-ok"); };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
}
function scan(node) {
  if (!art() || !node || node.nodeType !== 1) return;
  if (node.matches && node.matches("svg.art")) pixelate(node);
  node.querySelectorAll && node.querySelectorAll("svg.art").forEach(pixelate);
}
new MutationObserver((ms) => { if (!art()) return; for (const m of ms) m.addedNodes.forEach(scan); }).observe(document.documentElement, { childList: true, subtree: true });
window.__retroScan = () => scan(document.body);

/* ---------- ícones de pixel ---------- */
const GLYPH = {
  home: ["......##......", ".....####.....", "....######....", "...##.##.##...", "..##..##..##..", ".##...##...##.", ".##.######.##.", ".##.##..##.##.", ".##.##..##.##.", ".##.##..##.##.", ".############.", "..............", ],
  games: ["..##########..", ".############.", "##############", "##.##..##..###", "#.####.##.#.##", "##.##..####.##", "##############", ".####....####.", ".###......###.", "..#........#.."],
  night: ["..##########..", "..#........#..", "..#........#..", "..#........#..", "..#........#..", "..#.....##.#..", "..#.....##.#..", "..#........#..", "..#........#..", "..#........#..", "..#........#..", "##############"],
  profile: ["....######....", "...########...", "...########...", "...########...", "....######....", "..............", ".############.", "##############", "##############", "##############", "##############"],
  search: ["...######.....", "..########....", ".###....###...", ".##......##...", ".##......##...", ".###....###...", "..########....", "...######.....", "........###...", ".........###..", "..........###."],
  filter: ["##############", "##############", "..............", ".##########...".slice(0, 14), ".############.", "..............", "...########...", "...########..."],
};
GLYPH.rank = ["..............", ".........####.", ".........####.", "..####...####.", "..####...####.", "..####...####.", "..####...####.", "..####...####.", "..####...####.", "##############"];
function glyph(name) {
  const rows = GLYPH[name]; if (!rows) return null;
  const W = Math.max(...rows.map((r) => r.length)); let d = "";
  rows.forEach((r, y) => { let x = 0; while (x < r.length) { if (r[x] === "#") { let e = x; while (e < r.length && r[e] === "#") e++; d += `M${x} ${y}h${e - x}v1h-${e - x}z`; x = e; } else x++; } });
  return { w: W, h: rows.length, d };
}
window.__pxIcon = (name, cls = "") => { const g = glyph(name); if (!g) return ""; return `<svg class="px ${cls}" viewBox="0 0 ${g.w} ${g.h}" aria-hidden="true"><path d="${g.d}"/></svg>`; };

/* ---------- sons de 8 bits (onda quadrada, volume baixo) ---------- */
const SOM = "nj-som";
const somLigado = () => { try { return localStorage.getItem(SOM) !== "off"; } catch (e) { return true; } };
let ac = null;
function ctx() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ac.state === "suspended") ac.resume(); return ac; }
function tone(freq, t0, dur, type = "square", vol = 0.05, slide = 0) {
  const a = ctx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(freq, a.currentTime + t0);
  if (slide) o.frequency.linearRampToValueAtTime(freq + slide, a.currentTime + t0 + dur);
  g.gain.setValueAtTime(vol, a.currentTime + t0); g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g); g.connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.02);
}
const seq = (notes, step = 0.09, type = "square", vol = 0.05) => notes.forEach((n, i) => tone(n, i * step, step * 1.1, type, vol));
window.__sfx = {
  tap() { if (on() && somLigado()) tone(660, 0, 0.05, "square", 0.04); },
  ok() { if (on() && somLigado()) seq([523, 659, 784], 0.07); },
  no() { if (on() && somLigado()) { tone(220, 0, 0.12, "square", 0.05, -60); tone(165, 0.1, 0.16, "square", 0.05, -40); } },
  win() { if (on() && somLigado()) seq([523, 659, 784, 1047, 784, 1047], 0.09); },
  spin() { if (on() && somLigado()) tone(880, 0, 0.03, "square", 0.025); },
  coin() { if (on() && somLigado()) { tone(988, 0, 0.07, "square", 0.05); tone(1319, 0.07, 0.22, "square", 0.05); } },
  ligado: somLigado,
  set(v) { try { localStorage.setItem(SOM, v ? "on" : "off"); } catch (e) {} },
};
document.addEventListener("pointerdown", (e) => { if (on() && e.target.closest && e.target.closest("button,a.btn,.chip,[data-act],[data-go]")) window.__sfx.tap(); }, true);
})();
