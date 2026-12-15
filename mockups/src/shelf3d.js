/* Estante 3D reutilizável: armário com caixas de jogos, mesa e interações. Compilada para src/shelf3d.bundle.js (global Shelf3D). */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, PlaneGeometry, MeshStandardMaterial,
  CanvasTexture, SRGBColorSpace, AmbientLight, DirectionalLight, PointLight, Raycaster, Vector2, Vector3, Plane,
} from "three";

const W = 1.0, H = 1.33, D = 0.34;
const COLS = 3, ROWS = 3, PER = COLS * ROWS, GX = 1.2, ROW_H = 1.95, BOARD0 = 1.9, TABLE_Y = -2.75;
const ease = (t) => 1 - Math.pow(1 - t, 3);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const vib = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

function woodTexture(base, grain) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512; const x = c.getContext("2d");
  x.fillStyle = base; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i++) { x.strokeStyle = grain + (0.04 + Math.random() * 0.1) + ")"; x.lineWidth = 1 + Math.random() * 2; x.beginPath(); const y = Math.random() * 512; x.moveTo(0, y); x.bezierCurveTo(150, y + Math.random() * 18 - 9, 350, y + Math.random() * 18 - 9, 512, y + Math.random() * 14 - 7); x.stroke(); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
const loadImg = (svg) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });

/* opts: { interactive, mesa, onTap(id), onMesa(ids), onDrag(bool) } */
export function mount(el, opts = {}) {
  const o = { interactive: true, mesa: true, onTap() {}, onMesa() {}, onDrag() {}, ...opts };
  let renderer;
  try { renderer = new WebGLRenderer({ antialias: !o.pixel, alpha: true, powerPreference: "low-power" }); } catch (e) { return null; }
  renderer.setPixelRatio(o.pixel || Math.min(devicePixelRatio || 1, 2));
  const cv = renderer.domElement; cv.style.cssText = `position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:${o.interactive ? "none" : "auto"}${o.pixel ? ";image-rendering:pixelated" : ""}`;
  el.appendChild(cv);

  const scene = new Scene(), cam = new PerspectiveCamera(38, 1, 0.1, 80);
  scene.add(new AmbientLight(0xffffff, 0.75));
  const key = new DirectionalLight(0xfff1dd, 1.6); key.position.set(-3, 6, 9); scene.add(key);
  const P = { wood: "#2c3a6b", woodS: "rgba(10,14,40,", back: "#1b2446", table: "#3a2e22", felt: 0x1f6b52, fill: 0x9db4ff, ...(o.pal || {}) };
  const fill = new PointLight(P.fill, 14, 30); fill.position.set(4, 2, 7); scene.add(fill);

  const wood = new MeshStandardMaterial({ map: woodTexture(P.wood, P.woodS), roughness: 0.55, metalness: 0.05 });
  const backMat = new MeshStandardMaterial({ map: woodTexture(P.back, "rgba(0,0,0,"), roughness: 0.9 });
  const SHELF_W = COLS * GX + 0.5, top = BOARD0 + H + 0.32, bottom = BOARD0 - ROW_H * (ROWS - 1) - 0.14;
  const add = (w, h, d, m, x, y, z) => { const b = new Mesh(new BoxGeometry(w, h, d), m); b.position.set(x, y, z); scene.add(b); return b; };
  add(SHELF_W, top - bottom + 0.1, 0.08, backMat, 0, (top + bottom) / 2, -0.42);
  add(0.16, top - bottom + 0.2, 0.9, wood, -SHELF_W / 2 - 0.02, (top + bottom) / 2, 0);
  add(0.16, top - bottom + 0.2, 0.9, wood, SHELF_W / 2 + 0.02, (top + bottom) / 2, 0);
  add(SHELF_W + 0.36, 0.14, 0.95, wood, 0, top + 0.06, 0);
  for (let r = 0; r < ROWS; r++) add(SHELF_W, 0.12, 0.9, wood, 0, BOARD0 - ROW_H * r - 0.06, 0);
  add(14, 0.2, 9, new MeshStandardMaterial({ map: woodTexture(P.table, "rgba(0,0,0,"), roughness: 0.7 }), 0, TABLE_Y - 0.1, 3.6);
  const felt = new Mesh(new PlaneGeometry(5.6, 2.9), new MeshStandardMaterial({ color: P.felt, roughness: 1 })); felt.rotation.x = -Math.PI / 2; felt.position.set(0, TABLE_Y + 0.005, 3.2); scene.add(felt);

  /* ---------- Caixas ---------- */
  const meshes = new Map(), texs = [];
  let list = [], page = 0, mesaIds = [], tableIds = [], okFn = () => true, previewId = null, alive = true, px = 0.5, camX = 0;
  const tweens = [];
  const slot = (i) => { const r = Math.floor(i / COLS), c = i % COLS; return { x: (c - 1) * GX, y: BOARD0 - ROW_H * r + H / 2, z: 0.05 }; };
  const tex = (c) => { const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; texs.push(t); return t; };
  function side(g, vertical) {
    const c = document.createElement("canvas"); c.width = vertical ? 128 : 512; c.height = vertical ? 512 : 128; const x = c.getContext("2d");
    x.fillStyle = g.col; x.fillRect(0, 0, c.width, c.height); x.fillStyle = "rgba(10,12,24,.55)"; x.fillRect(0, 0, c.width, 10); x.fillRect(0, c.height - 10, c.width, 10);
    x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = '40px "Bowlby One", sans-serif';
    if (vertical) { x.translate(64, 256); x.rotate(-Math.PI / 2); x.fillText(g.n, 0, 0); } else x.fillText(g.n, 256, 64);
    return tex(c);
  }
  async function paintFront(g, mat) {
    const img = await loadImg(g.cover()); if (!alive) return;
    const c = document.createElement("canvas"); c.width = 480; c.height = 640; const x = c.getContext("2d");
    if (img) x.drawImage(img, 0, 0, 480, 640); else { x.fillStyle = g.col; x.fillRect(0, 0, 480, 640); }
    const gr = x.createLinearGradient(0, 400, 0, 640); gr.addColorStop(0, "rgba(10,12,24,0)"); gr.addColorStop(1, "rgba(10,12,24,.88)"); x.fillStyle = gr; x.fillRect(0, 380, 480, 260);
    x.fillStyle = "#fff"; x.textAlign = "center"; let fs = 58; x.font = `${fs}px "Bowlby One", sans-serif`;
    while (x.measureText(g.n).width > 420 && fs > 24) { fs -= 3; x.font = `${fs}px "Bowlby One", sans-serif`; }
    x.fillText(g.n, 240, 600); x.lineWidth = 10; x.strokeStyle = "rgba(10,12,24,.9)"; x.strokeRect(5, 5, 470, 630);
    mat.map = tex(c); mat.needsUpdate = true;
  }
  function meshFor(g) {
    let m = meshes.get(g.id); if (m) return m;
    const sv = side(g, true), sh = side(g, false), dark = new MeshStandardMaterial({ color: 0x15182a, roughness: 0.8 });
    const front = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, emissive: 0x000000 });
    const mats = [new MeshStandardMaterial({ map: sv, roughness: 0.6 }), new MeshStandardMaterial({ map: sv, roughness: 0.6 }), new MeshStandardMaterial({ map: sh, roughness: 0.6 }), new MeshStandardMaterial({ map: sh, roughness: 0.6 }), front, dark];
    m = new Mesh(new BoxGeometry(W, H, D), mats); m.userData = { g, mats, home: slot(0) }; m.visible = false; scene.add(m); meshes.set(g.id, m);
    document.fonts.load('40px "Bowlby One"').then(() => paintFront(g, front)); return m;
  }
  const tint = (m) => { const ok = okFn(m.userData.g.id), c = ok ? 0xffffff : 0x4a4f66; m.userData.mats.slice(0, 5).forEach((x) => x.color.setHex(c)); };
  const cancel = (m) => { for (let i = tweens.length - 1; i >= 0; i--) if (tweens[i].m === m) tweens.splice(i, 1); };
  function tween(m, to, dur = 450, done) {
    cancel(m); const from = { x: m.position.x, y: m.position.y, z: m.position.z, rx: m.rotation.x, ry: m.rotation.y, rz: m.rotation.z, s: m.scale.x };
    tweens.push({ m, from, to, dur: reduce ? 1 : dur, t0: performance.now(), done });
  }
  function stepTweens(now) {
    for (let i = tweens.length - 1; i >= 0; i--) {
      const t = tweens[i], k = Math.min(1, (now - t.t0) / t.dur), e = ease(k), f = t.from, q = t.to, m = t.m, v = (a, b) => (b === undefined ? a : a + (b - a) * e);
      m.position.set(v(f.x, q.x), v(f.y, q.y), v(f.z, q.z)); m.rotation.set(v(f.rx, q.rx), v(f.ry, q.ry), v(f.rz, q.rz)); const sc = v(f.s, q.s); m.scale.set(sc, sc, sc);
      if (k >= 1) { tweens.splice(i, 1); t.done && t.done(); }
    }
  }
  const home = (m, dur = 520) => { const h = m.userData.home; tween(m, { x: h.x, y: h.y, z: h.z, rx: 0, ry: 0, rz: 0, s: 1 }, dur); };

  /* mesa: caixas escolhidas (modo de seleção) ou resultado do sorteio */
  function layoutTable(ids, dur = 520) {
    const n = ids.length, gap = Math.min(1.18, 3.7 / Math.max(n, 1)), sc = 0.82;
    ids.forEach((id, i) => { const m = meshes.get(id); if (!m) return; m.visible = true; tween(m, { x: (i - (n - 1) / 2) * gap, y: TABLE_Y + (H * sc) / 2 + 0.02, z: 3.5, rx: -0.05, ry: ((i * 37) % 7 - 3) * 0.05, rz: 0, s: sc }, dur); });
  }
  function refresh() {
    const per = PER, start = page * per, shown = list.slice(start, start + per), shownIds = new Set(shown.map((g) => g.id));
    meshes.forEach((m, id) => { if (!shownIds.has(id) && !mesaIds.includes(id) && !tableIds.includes(id)) m.visible = false; });
    shown.forEach((g, i) => {
      const m = meshFor(g); m.userData.home = slot(i); tint(m);
      if (mesaIds.includes(g.id) || tableIds.includes(g.id)) return;
      if (!m.visible) { m.visible = true; const h = m.userData.home; m.position.set(h.x, h.y, h.z); m.rotation.set(0, 0, 0); m.scale.setScalar(1); } else home(m, 380);
    });
    [...mesaIds, ...tableIds].forEach((id) => { const m = meshes.get(id); if (m) tint(m); });
  }

  /* ---------- Ponteiro ---------- */
  const ray = new Raycaster(), ndc = new Vector2(), plane = new Plane(new Vector3(0, 0, 1), -2.2);
  const setNdc = (e) => { const r = cv.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); };
  const inZone = (e) => { const r = cv.getBoundingClientRect(); return (e.clientY - r.top) / r.height > 0.66; };
  const visibleBoxes = () => [...meshes.values()].filter((m) => m.visible);
  let pend = null, drag = null;
  if (o.interactive) {
    cv.addEventListener("pointerdown", (e) => {
      setNdc(e);
      if (previewId) { const m = meshes.get(previewId), h = ray.intersectObject(m, false); pend = { rot: true, x: e.clientX, ry: m.rotation.y, moved: false, hit: !!h.length, m }; cv.setPointerCapture(e.pointerId); return; }
      const hit = ray.intersectObjects(visibleBoxes(), false)[0]; if (!hit) return;
      pend = { m: hit.object, x: e.clientX, y: e.clientY, moved: false }; cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener("pointermove", (e) => {
      const r = cv.getBoundingClientRect(); px = (e.clientX - r.left) / r.width; if (!pend) return;
      const dx = e.clientX - pend.x, dy = e.clientY - (pend.y || 0);
      if (pend.rot) { if (Math.abs(dx) > 4) pend.moved = true; pend.m.rotation.y = pend.ry + dx * 0.012; return; }
      if (o.mesa && !pend.moved && Math.hypot(dx, dy) > 9) { pend.moved = true; drag = pend.m; cancel(drag); drag.userData.mats[4].emissive.setHex(0x2a2200); o.onDrag(true); vib(10); }
      if (drag) { setNdc(e); const p = new Vector3(); if (ray.ray.intersectPlane(plane, p)) { drag.position.set(p.x, p.y, p.z); drag.rotation.set(0.05, 0, -0.04 * Math.sign(dx || 1)); drag.scale.setScalar(1.18); } }
    });
    cv.addEventListener("pointerup", (e) => {
      const p = pend; pend = null; if (!p) return;
      if (p.rot) { if (!p.moved && !p.hit) o.onTap(null); return; }
      if (drag) { const m = drag; drag = null; o.onDrag(false); m.userData.mats[4].emissive.setHex(0x000000); const id = m.userData.g.id;
        if (inZone(e)) api.addMesa(id); else { api.removeMesa(id); home(m); } return; }
      if (!p.moved) o.onTap(p.m.userData.g.id);
    });
    cv.addEventListener("pointercancel", () => { if (drag) { home(drag); drag = null; o.onDrag(false); } pend = null; });
  } else cv.addEventListener("pointermove", (e) => { const r = cv.getBoundingClientRect(); px = (e.clientX - r.left) / r.width; });

  /* ---------- Laço ---------- */
  function fit() {
    const r = el.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height), a = w / h;
    renderer.setSize(w, h, false); cam.aspect = a; cam.updateProjectionMatrix();
    const t = 2 * Math.tan((cam.fov * Math.PI) / 360), dW = (SHELF_W + 0.9) / (t * a), dH = 9.4 / t; cam.userData.d = Math.max(dW, dH);
  }
  const ro = new ResizeObserver(fit); ro.observe(el);
  function frame(now) {
    if (!alive) return; if (!el.isConnected) return api.dispose();
    stepTweens(now); const d = cam.userData.d || 12; camX += ((px - 0.5) * 0.9 - camX) * 0.06;
    cam.position.set(camX, 1.6, d); cam.lookAt(camX * 0.3, -0.35, 0); renderer.render(scene, cam); requestAnimationFrame(frame);
  }

  const api = {
    setGames(l, p = 0) { list = l; page = Math.max(0, Math.min(p, Math.ceil(l.length / PER) - 1)); refresh(); },
    page() { return page; }, pages() { return Math.max(1, Math.ceil(list.length / PER)); },
    setPage(p) { page = Math.max(0, Math.min(p, api.pages() - 1)); refresh(); },
    dim(fn) { okFn = fn; meshes.forEach(tint); },
    highlight(id, on) { const m = meshes.get(id); if (!m) return; m.userData.mats[4].emissive.setHex(on ? 0x6a5410 : 0x000000); const h = m.userData.home; tween(m, { x: h.x, y: h.y + (on ? 0.16 : 0), z: h.z + (on ? 0.38 : 0), rx: 0, ry: 0, rz: 0, s: on ? 1.06 : 1 }, 140); },
    clearGlow() { meshes.forEach((m) => { m.userData.mats[4].emissive.setHex(0x000000); }); },
    preview(id) { const m = meshes.get(id); if (!m) return; previewId = id; m.visible = true; tween(m, { x: 0, y: 1.05, z: 4.6, rx: 0.04, ry: -0.4, rz: 0, s: 1.55 }, 650); },
    unpreview() { const id = previewId; previewId = null; const m = meshes.get(id); if (!m) return; if (mesaIds.includes(id)) layoutTable(mesaIds); else if (tableIds.includes(id)) layoutTable(tableIds); else home(m); },
    mesa() { return mesaIds.slice(); },
    addMesa(id, g) { meshFor(g || list.find((x) => x.id === id) || { id, n: id, col: "#555", cover: () => "" }); if (!mesaIds.includes(id)) mesaIds.push(id); layoutTable(mesaIds); o.onMesa(mesaIds.slice()); vib(20); },
    removeMesa(id) { mesaIds = mesaIds.filter((x) => x !== id); layoutTable(mesaIds); o.onMesa(mesaIds.slice()); },
    clearMesa() { const old = mesaIds; mesaIds = []; old.forEach((id) => { const m = meshes.get(id); if (m) { if (list.slice(page * PER, page * PER + PER).some((g) => g.id === id)) home(m); else m.visible = false; } }); o.onMesa([]); },
    showOnTable(id) { tableIds = [id]; const m = meshes.get(id); if (m) { m.visible = true; layoutTable(tableIds, 700); } },
    clearTable() { const old = tableIds; tableIds = []; old.forEach((id) => { const m = meshes.get(id); if (m) home(m); }); },
    screenPos(id) { const m = meshes.get(id), v = m.position.clone().project(cam), r = cv.getBoundingClientRect(); return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height }; },
    ids() { return list.slice(page * PER, page * PER + PER).map((g) => g.id); },
    dispose() { if (!alive) return; alive = false; try { ro.disconnect(); texs.forEach((t) => t.dispose()); renderer.dispose(); } catch (e) {} cv.remove(); },
    el,
  };
  fit(); requestAnimationFrame(frame);
  return api;
}
