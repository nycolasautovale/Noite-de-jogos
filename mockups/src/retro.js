/* Estilo Retrô: arte em pixel (capas e medalhas), ícones de pixel e sons de 8 bits.
   Tudo isso só age com html[data-tema="retro"]; no estilo Papel este arquivo não faz nada. */
(() => {
const root = document.documentElement;
const on = () => root.dataset.tema === "retro";

/* ---------- paleta (cores da interface + tons para a arte) ---------- */
const PAL = ["#1A1410", "#2B1F1A", "#3E2C25", "#5A3F33", "#F1E6C8", "#D9CBA3", "#B8A77E", "#FFFFFF",
  "#F4C430", "#FFE08A", "#B98A0B", "#7A5A08", "#E8442E", "#FF7A5C", "#A32A1C", "#6B1A12",
  "#7BC47F", "#A8E08A", "#3E8E4F", "#24592F", "#1B3A2A", "#6FA8DC", "#9CD3F2", "#3B6EA8", "#21406E", "#12233F",
  "#E58AA8", "#FFB8CC", "#B04C74", "#6A4C93", "#3B2A5E", "#F08A3C", "#B9561E", "#8C8C8C", "#4D4D4D"]
  .map((h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function nearest(r, g, b) {
  let best = 0, bd = 1e9;
  for (let i = 0; i < PAL.length; i++) { const p = PAL[i], dr = r - p[0], dg = g - p[1], db = b - p[2], d = dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11; if (d < bd) { bd = d; best = i; } }
  return PAL[best];
}

/* ---------- arte em pixel ---------- */
const cache = new Map();
function pixelate(svg) {
  if (svg.dataset.px) return;
  const r = svg.getBoundingClientRect(); let w = r.width, h = r.height;
  if (!w || !h) { svg.dataset.px = "wait"; requestAnimationFrame(() => { delete svg.dataset.px; if (svg.isConnected && on()) pixelate(svg); }); return; }
  svg.dataset.px = "1";
  const stk = svg.classList.contains("stk"), N = stk ? 34 : 46, block = Math.max(2, Math.round(w / N));
  const gw = Math.max(8, Math.round(w / block)), gh = Math.max(8, Math.round(h / block));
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
  if (cache.has(key)) { const c = cache.get(key); build(new ImageData(new Uint8ClampedArray(c), gw, gh)); return; }
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas"); c.width = gw; c.height = gh; const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingEnabled = true;
    const sc = stk ? Math.min(gw / iw, gh / ih) : Math.max(gw / iw, gh / ih);
    x.drawImage(img, (gw - iw * sc) / 2, (gh - ih * sc) / 2, iw * sc, ih * sc);
    const d = x.getImageData(0, 0, gw, gh), a = d.data;
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
      const k = (j * gw + i) * 4;
      if (a[k + 3] < 110) { a[k + 3] = 0; continue; }
      const t = (BAYER[(j & 3) * 4 + (i & 3)] - 7.5) * 0.35, p = nearest(Math.max(0, Math.min(255, a[k] + t)), Math.max(0, Math.min(255, a[k + 1] + t)), Math.max(0, Math.min(255, a[k + 2] + t)));
      a[k] = p[0]; a[k + 1] = p[1]; a[k + 2] = p[2]; a[k + 3] = 255;
    }
    cache.set(key, new Uint8ClampedArray(a)); build(d);
  };
  img.onerror = () => { svg.classList.add("px-ok"); };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
}
function scan(node) {
  if (!on() || !node || node.nodeType !== 1) return;
  if (node.matches && node.matches("svg.art")) pixelate(node);
  node.querySelectorAll && node.querySelectorAll("svg.art").forEach(pixelate);
}
new MutationObserver((ms) => { if (!on()) return; for (const m of ms) m.addedNodes.forEach(scan); }).observe(document.documentElement, { childList: true, subtree: true });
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
