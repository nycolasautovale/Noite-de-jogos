/* Sons da interface (WebAudio, sem arquivos). Dois conjuntos: 8 bits no estilo Retrô e "papel" (toques macios) no estilo Papel.
   Liga e desliga em Perfil > Sons. Começam só depois do primeiro toque, como os navegadores exigem. */
(() => {
const root = document.documentElement, retro = () => root.dataset.tema === "retro";
const SOM = "nj-som";
const ligado = () => { try { return localStorage.getItem(SOM) !== "off"; } catch (e) { return true; } };
let ac = null, ruido = null;
function ctx() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ac.state === "suspended") ac.resume(); return ac; }
function tone(freq, t0, dur, type = "square", vol = 0.05, slide = 0) {
  const a = ctx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(freq, a.currentTime + t0);
  if (slide) o.frequency.linearRampToValueAtTime(freq + slide, a.currentTime + t0 + dur);
  g.gain.setValueAtTime(vol, a.currentTime + t0); g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g); g.connect(a.destination); o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.02);
}
/* papel: estalo de papel (ruído filtrado), sino suave e baque abafado */
function estalo(t0, dur, freq = 2200, vol = 0.05) {
  const a = ctx(); if (!a) return;
  if (!ruido) { ruido = a.createBuffer(1, a.sampleRate * 0.2, a.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = ruido; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 3;
  g.gain.setValueAtTime(vol, a.currentTime + t0); g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  s.connect(f); f.connect(g); g.connect(a.destination); s.start(a.currentTime + t0); s.stop(a.currentTime + t0 + dur + 0.02);
}
function sino(freq, t0, dur = 0.5, vol = 0.05) { tone(freq, t0, dur, "sine", vol); tone(freq * 2.01, t0, dur * 0.6, "sine", vol * 0.28); }
function baque(t0 = 0, vol = 0.09) { tone(150, t0, 0.14, "sine", vol, -90); estalo(t0, 0.05, 900, vol * 0.5); }
const seq = (notes, step, type, vol) => notes.forEach((n, i) => tone(n, i * step, step * 1.1, type, vol));
window.__sfx = {
  tap() { if (!ligado()) return; if (retro()) tone(660, 0, 0.05, "square", 0.04); else { estalo(0, 0.035, 2600, 0.045); tone(480, 0, 0.03, "sine", 0.02); } },
  ok() { if (!ligado()) return; if (retro()) seq([523, 659, 784], 0.07, "square", 0.05); else { baque(0, 0.08); sino(784, 0.06, 0.45, 0.05); sino(1047, 0.16, 0.55, 0.04); } },
  no() { if (!ligado()) return; if (retro()) { tone(220, 0, 0.12, "square", 0.05, -60); tone(165, 0.1, 0.16, "square", 0.05, -40); } else { estalo(0, 0.18, 900, 0.05); tone(196, 0.02, 0.22, "triangle", 0.05, -50); } },
  win() { if (!ligado()) return; if (retro()) seq([523, 659, 784, 1047, 784, 1047], 0.09, "square", 0.05); else { [523, 659, 784, 1047, 1319].forEach((n, i) => sino(n, i * 0.09, 0.6, 0.045)); estalo(0.45, 0.25, 5200, 0.03); } },
  spin() { if (!ligado()) return; if (retro()) tone(880, 0, 0.03, "square", 0.025); else estalo(0, 0.02, 3000, 0.03); },
  coin() { if (!ligado()) return; if (retro()) { tone(988, 0, 0.07, "square", 0.05); tone(1319, 0.07, 0.22, "square", 0.05); } else { sino(880, 0, 0.3, 0.05); sino(1320, 0.07, 0.45, 0.04); } },
  ligado,
  set(v) { try { localStorage.setItem(SOM, v ? "on" : "off"); } catch (e) {} },
};
document.addEventListener("pointerdown", (e) => { if (e.target.closest && e.target.closest("button,a.btn,.chip,[data-act],[data-go]")) window.__sfx.tap(); }, true);
})();
