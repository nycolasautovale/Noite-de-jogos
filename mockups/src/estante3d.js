/* Protótipo da estante 3D: caixas de jogos em um armário, sorteio percorrendo as caixas e mesa para onde se arrasta. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, PlaneGeometry, MeshStandardMaterial, MeshBasicMaterial,
  CanvasTexture, SRGBColorSpace, AmbientLight, DirectionalLight, PointLight, Raycaster, Vector2, Vector3, Plane, Color,
  PMREMGenerator, BackSide, Fog,
} from "three";

const G = window.EG;                       // jogos de exemplo
const $ = (s) => document.querySelector(s);
const PRESENT = 5;
const W = 1.0, H = 1.33, D = 0.34;         // caixa
const COLS = 3, ROWS = 3, GX = 1.2, ROW_H = 1.95, BOARD0 = 1.9;
const TABLE_Y = -2.75;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const vib = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const ease = (t) => 1 - Math.pow(1 - t, 3);

const stage = $("#gl");
const renderer = new WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
stage.appendChild(renderer.domElement);
renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block";

const scene = new Scene();
const cam = new PerspectiveCamera(38, 1, 0.1, 80);
scene.add(new AmbientLight(0xffffff, 0.75));
const key = new DirectionalLight(0xfff1dd, 1.6); key.position.set(-3, 6, 9); scene.add(key);
const fill = new PointLight(0x9db4ff, 14, 30); fill.position.set(4, 2, 7); scene.add(fill);

/* ---------- Armário ---------- */
function woodTexture(base, grain) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512; const x = c.getContext("2d");
  x.fillStyle = base; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) { x.strokeStyle = grain + (0.04 + Math.random() * 0.1) + ")"; x.lineWidth = 1 + Math.random() * 2; x.beginPath(); const y = Math.random() * 512; x.moveTo(0, y); x.bezierCurveTo(150, y + Math.random() * 18 - 9, 350, y + Math.random() * 18 - 9, 512, y + Math.random() * 14 - 7); x.stroke(); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
const wood = new MeshStandardMaterial({ map: woodTexture("#2c3a6b", "rgba(10,14,40,"), roughness: 0.55, metalness: 0.05 });
const backMat = new MeshStandardMaterial({ map: woodTexture("#1b2446", "rgba(0,0,0,"), roughness: 0.9 });
const unit = new Group(); scene.add(unit);
const SHELF_W = COLS * GX + 0.5;
const top = BOARD0 + H + 0.32;
const bottom = BOARD0 - ROW_H * (ROWS - 1) - 0.14;
const mkBox = (w, h, d, m, x, y, z) => { const b = new Mesh(new BoxGeometry(w, h, d), m); b.position.set(x, y, z); unit.add(b); return b; };
mkBox(SHELF_W, top - bottom + 0.1, 0.08, backMat, 0, (top + bottom) / 2, -0.42);
mkBox(0.16, top - bottom + 0.2, 0.9, wood, -SHELF_W / 2 - 0.02, (top + bottom) / 2, 0);
mkBox(0.16, top - bottom + 0.2, 0.9, wood, SHELF_W / 2 + 0.02, (top + bottom) / 2, 0);
mkBox(SHELF_W + 0.36, 0.14, 0.95, wood, 0, top + 0.06, 0);
for (let r = 0; r < ROWS; r++) mkBox(SHELF_W, 0.12, 0.9, wood, 0, BOARD0 - ROW_H * r - 0.06, 0);
const tableMat = new MeshStandardMaterial({ map: woodTexture("#3a2e22", "rgba(0,0,0,"), roughness: 0.7 });
const table = new Mesh(new BoxGeometry(14, 0.2, 9), tableMat); table.position.set(0, TABLE_Y - 0.1, 3.6); scene.add(table);
const felt = new Mesh(new PlaneGeometry(5.6, 2.9), new MeshStandardMaterial({ color: 0x1f6b52, roughness: 1 })); felt.rotation.x = -Math.PI / 2; felt.position.set(0, TABLE_Y + 0.005, 3.2); scene.add(felt);

/* ---------- Caixas ---------- */
const loadImg = (svg) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
async function frontTexture(g) {
  const img = await loadImg(g.cover());
  const c = document.createElement("canvas"); c.width = 480; c.height = 640; const x = c.getContext("2d");
  x.drawImage(img, 0, 0, 480, 640);
  const gr = x.createLinearGradient(0, 400, 0, 640); gr.addColorStop(0, "rgba(10,12,24,0)"); gr.addColorStop(1, "rgba(10,12,24,.88)"); x.fillStyle = gr; x.fillRect(0, 380, 480, 260);
  x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "alphabetic"; let fs = 58; x.font = `${fs}px "Bowlby One", sans-serif`;
  while (x.measureText(g.n).width > 420 && fs > 24) { fs -= 3; x.font = `${fs}px "Bowlby One", sans-serif`; }
  x.fillText(g.n, 240, 600);
  x.lineWidth = 10; x.strokeStyle = "rgba(10,12,24,.9)"; x.strokeRect(5, 5, 470, 630);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}
function sideTexture(g, vertical) {
  const c = document.createElement("canvas"); c.width = vertical ? 128 : 512; c.height = vertical ? 512 : 128; const x = c.getContext("2d");
  x.fillStyle = g.col; x.fillRect(0, 0, c.width, c.height); x.fillStyle = "rgba(10,12,24,.55)"; x.fillRect(0, 0, c.width, 10); x.fillRect(0, c.height - 10, c.width, 10);
  x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = '40px "Bowlby One", sans-serif';
  if (vertical) { x.translate(64, 256); x.rotate(-Math.PI / 2); x.fillText(g.n, 0, 0); } else x.fillText(g.n, 256, 64);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
const boxes = [], byId = {};
const slot = (i) => { const r = Math.floor(i / COLS), c = i % COLS; return { x: (c - 1) * GX, y: BOARD0 - ROW_H * r + H / 2, z: 0.05 }; };
async function build() {
  await document.fonts.load('40px "Bowlby One"'); await document.fonts.ready;
  for (let i = 0; i < G.length; i++) {
    const g = G[i], front = await frontTexture(g), sv = sideTexture(g, true), sh = sideTexture(g, false);
    const dark = new MeshStandardMaterial({ color: 0x15182a, roughness: 0.8 });
    const mats = [new MeshStandardMaterial({ map: sv, roughness: 0.6 }), new MeshStandardMaterial({ map: sv, roughness: 0.6 }), new MeshStandardMaterial({ map: sh, roughness: 0.6 }), new MeshStandardMaterial({ map: sh, roughness: 0.6 }), new MeshStandardMaterial({ map: front, roughness: 0.45, emissive: 0x000000 }), dark];
    const m = new Mesh(new BoxGeometry(W, H, D), mats); const s = slot(i);
    m.position.set(s.x, s.y, s.z); m.userData = { g, home: s, mats }; scene.add(m); boxes.push(m); byId[g.id] = m;
  }
  applyFilters(); fit();
}

/* ---------- Animação ---------- */
const tweens = [];
function tween(m, to, dur = 450, done) {
  const from = { x: m.position.x, y: m.position.y, z: m.position.z, rx: m.rotation.x, ry: m.rotation.y, rz: m.rotation.z, s: m.scale.x };
  const t = { m, from, to, dur: reduce ? 1 : dur, t0: performance.now(), done }; tweens.push(t); return t;
}
function stepTweens(now) {
  for (let i = tweens.length - 1; i >= 0; i--) {
    const t = tweens[i], k = Math.min(1, (now - t.t0) / t.dur), e = ease(k), f = t.from, o = t.to, m = t.m;
    const v = (a, b) => (b === undefined ? a : a + (b - a) * e);
    m.position.set(v(f.x, o.x), v(f.y, o.y), v(f.z, o.z)); m.rotation.set(v(f.rx, o.rx), v(f.ry, o.ry), v(f.rz, o.rz)); const sc = v(f.s, o.s); m.scale.set(sc, sc, sc);
    if (k >= 1) { tweens.splice(i, 1); t.done && t.done(); }
  }
}
const cancel = (m) => { for (let i = tweens.length - 1; i >= 0; i--) if (tweens[i].m === m) tweens.splice(i, 1); };
const toHome = (m, dur = 520) => { cancel(m); const h = m.userData.home; tween(m, { x: h.x, y: h.y, z: h.z, rx: 0, ry: 0, rz: 0, s: 1 }, dur); };

/* ---------- Estado e filtros ---------- */
const S = { f: { fit: false, short: false, light: false }, mesa: [], preview: null, drag: null, busy: false };
const eligible = (g) => (!S.f.fit || (PRESENT >= g.min && PRESENT <= g.max)) && (!S.f.short || g.dur <= 45) && (!S.f.light || g.cx <= 1.5);
function applyFilters() {
  boxes.forEach((m) => { const ok = eligible(m.userData.g); m.userData.ok = ok; m.userData.mats[4].color.setHex(ok ? 0xffffff : 0x4a4f66); m.userData.mats.slice(0, 4).forEach((x) => x.color.setHex(ok ? 0xffffff : 0x4a4f66)); });
  const n = boxes.filter((m) => m.userData.ok).length; $("#count").textContent = n + (n === 1 ? " jogo no sorteio" : " jogos no sorteio");
  $("#btnSort").disabled = n < 2 || S.busy;
}
function renderMesa() {
  const mm = S.mesa.map((id) => byId[id]);
  const n = mm.length, gap = Math.min(1.18, 3.7 / Math.max(n, 1));
  mm.forEach((m, i) => { const x = (i - (n - 1) / 2) * gap, sc = 0.82; tween(m, { x, y: TABLE_Y + (H * sc) / 2 + 0.02, z: 3.5, rx: -0.05, ry: ((i * 37) % 7 - 3) * 0.05, rz: 0, s: sc }, 520); });
  $("#mesaTxt").textContent = n ? `Na mesa: ${mm.map((m) => m.userData.g.n).join(", ")}` : "A mesa está vazia. Arraste caixas para cá.";
  $("#btnJogar").disabled = !n;
}
function toMesa(m) { const id = m.userData.g.id; if (!S.mesa.includes(id)) S.mesa.push(id); renderMesa(); vib(20); }
function fromMesa(m) { S.mesa = S.mesa.filter((x) => x !== m.userData.g.id); toHome(m); renderMesa(); }

/* ---------- Pré-visualização ---------- */
function openPreview(m, label) {
  if (S.preview) return; S.preview = m; cancel(m);
  tween(m, { x: 0, y: 1.05, z: 4.6, rx: 0.04, ry: -0.4, rz: 0, s: 1.55 }, 650);
  const g = m.userData.g, lv = g.cx <= 1.5 ? "Leve" : g.cx <= 2.5 ? "Média" : "Pesada", onMesa = S.mesa.includes(g.id);
  $("#info").innerHTML = `${label ? `<p class="lbl">${label}</p>` : ""}<h2 class="title">${g.n}</h2><p class="sub">${g.sub}</p>
    <div class="kv"><div><b>${g.min === g.max ? g.min : g.min + " a " + g.max}</b><span>jogadores</span></div><div><b>${g.dur} min</b><span>duração</span></div><div><b>${lv}</b><span>dificuldade</span></div></div>
    <div class="row2"><button class="btn pri" id="pvMesa">${onMesa ? "Já está na mesa" : "Colocar na mesa"}</button><button class="btn sec" id="pvClose">Guardar</button></div>`;
  $("#info").classList.add("on"); $("#scrim").classList.add("on");
  $("#pvMesa").onclick = () => { closePreview(true); }; $("#pvClose").onclick = () => closePreview(false);
}
function closePreview(toTable) {
  const m = S.preview; if (!m) return; S.preview = null;
  $("#info").classList.remove("on"); $("#scrim").classList.remove("on");
  if (toTable) toMesa(m); else if (S.mesa.includes(m.userData.g.id)) renderMesa(); else toHome(m);
}

/* ---------- Sorteio ---------- */
function spin() {
  if (S.busy) return; const E = boxes.filter((m) => m.userData.ok); if (E.length < 2) return;
  S.busy = true; $("#btnSort").disabled = true; $("#btnSort").textContent = "Sorteando..."; closePreview(false);
  const win = E[Math.floor(Math.random() * E.length)], steps = 26 + Math.floor(Math.random() * 5), start = ((E.indexOf(win) - steps) % E.length + E.length) % E.length;
  let i = 0, last = null;
  const glow = (m, on) => { if (!m) return; m.userData.mats[4].emissive.setHex(on ? 0x6a5410 : 0x000000); cancel(m); const h = m.userData.home; tween(m, { x: h.x, y: h.y + (on ? 0.16 : 0), z: h.z + (on ? 0.38 : 0), rx: 0, ry: 0, rz: 0, s: on ? 1.06 : 1 }, 140); };
  const tick = () => {
    const m = E[(start + i) % E.length]; glow(last, false); glow(m, true); last = m; vib(8);
    if (i >= steps) {
      setTimeout(() => { glow(m, false); m.userData.mats[4].emissive.setHex(0x000000); S.busy = false; $("#btnSort").textContent = "Sortear de novo"; applyFilters(); openPreview(m, "Sorteado"); vib([30, 40, 70]); }, reduce ? 50 : 650);
      return;
    }
    i++; const p = i / steps, wait = reduce ? 20 : 60 + 420 * Math.pow(p, 3.2); setTimeout(tick, wait);
  };
  tick();
}

/* ---------- Ponteiro: tocar, arrastar e soltar ---------- */
const ray = new Raycaster(), ndc = new Vector2(), plane = new Plane(new Vector3(0, 0, 1), -2.2);
function setNdc(e) { const r = renderer.domElement.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); return r; }
const inZone = (e) => { const r = renderer.domElement.getBoundingClientRect(); return (e.clientY - r.top) / r.height > 0.66; };
let pend = null;
renderer.domElement.addEventListener("pointerdown", (e) => {
  if (S.busy) return; setNdc(e);
  if (S.preview) { const h = ray.intersectObject(S.preview, false); pend = { rot: true, x: e.clientX, y: e.clientY, moved: false, ry: S.preview.rotation.y, hit: !!h.length }; renderer.domElement.setPointerCapture(e.pointerId); return; }
  const hit = ray.intersectObjects(boxes, false)[0]; if (!hit) return;
  pend = { m: hit.object, x: e.clientX, y: e.clientY, moved: false }; renderer.domElement.setPointerCapture(e.pointerId);
});
renderer.domElement.addEventListener("pointermove", (e) => {
  px = e.clientX / innerWidth; if (!pend) return;
  const dx = e.clientX - pend.x, dy = e.clientY - pend.y;
  if (pend.rot) { if (Math.abs(dx) > 4) pend.moved = true; S.preview.rotation.y = pend.ry + dx * 0.012; return; }
  if (!pend.moved && Math.hypot(dx, dy) > 9) { pend.moved = true; S.drag = pend.m; cancel(pend.m); pend.m.userData.mats[4].emissive.setHex(0x2a2200); $("#dz").classList.add("on"); vib(10); }
  if (S.drag) { setNdc(e); const p = new Vector3(); ray.ray.intersectPlane(plane, p); if (p) { S.drag.position.set(p.x, p.y, p.z); S.drag.rotation.set(0.05, 0, -0.04 * Math.sign(dx || 1)); S.drag.scale.setScalar(1.18); } }
});
renderer.domElement.addEventListener("pointerup", (e) => {
  const p = pend; pend = null; if (!p) return;
  if (p.rot) { if (!p.moved && !p.hit) closePreview(false); return; }
  if (S.drag) { const m = S.drag; S.drag = null; $("#dz").classList.remove("on"); m.userData.mats[4].emissive.setHex(0x000000);
    if (inZone(e)) toMesa(m); else { S.mesa = S.mesa.filter((x) => x !== m.userData.g.id); toHome(m); renderMesa(); } return; }
  if (!p.moved) openPreview(p.m);
});
renderer.domElement.addEventListener("pointercancel", () => { if (S.drag) { toHome(S.drag); S.drag = null; $("#dz").classList.remove("on"); } pend = null; });

/* ---------- Câmera, tamanho e laço ---------- */
let px = 0.5, camX = 0;
function fit() {
  const r = stage.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height), a = w / h;
  renderer.setSize(w, h, false); cam.aspect = a; cam.updateProjectionMatrix();
  const need = SHELF_W + 0.9, dW = need / (2 * Math.tan((cam.fov * Math.PI) / 360) * a), dH = 9.4 / (2 * Math.tan((cam.fov * Math.PI) / 360));
  cam.userData = { d: Math.max(dW, dH) };
}
addEventListener("resize", fit);
function frame(now) {
  stepTweens(now);
  const d = cam.userData.d || 12; camX += ((px - 0.5) * 0.9 - camX) * 0.06;
  cam.position.set(camX, 1.6, d); cam.lookAt(camX * 0.3, -0.35, 0);
  renderer.render(scene, cam); requestAnimationFrame(frame);
}
$("#btnSort").onclick = spin;
$("#btnJogar").onclick = () => { const n = S.mesa.length; const t = $("#toast"); t.textContent = n === 1 ? `Iniciando ${byId[S.mesa[0]].userData.g.n}...` : `Iniciando ${n} jogos em sequência...`; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 2200); };
document.querySelectorAll("#chips .chip").forEach((b) => (b.onclick = () => { S.f[b.dataset.f] = !S.f[b.dataset.f]; b.classList.toggle("on", S.f[b.dataset.f]); applyFilters(); }));
$("#clearMesa").onclick = () => { [...S.mesa].forEach((id) => toHome(byId[id])); S.mesa = []; renderMesa(); };
window.__est = { pos: (id) => { const m = byId[id], v = m.position.clone().project(cam), r = renderer.domElement.getBoundingClientRect(); return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height }; }, mesa: () => S.mesa.slice(), ready: false, busy: () => S.busy, previewing: () => !!S.preview };
fit(); requestAnimationFrame(frame); build().then(() => { renderMesa(); window.__est.ready = true; });
