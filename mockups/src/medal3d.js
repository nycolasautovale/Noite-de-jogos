/* Medalha 3D com espessura, que gira com o dedo. Compilada com esbuild para src/medal3d.bundle.js. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Shape, ExtrudeGeometry, MeshStandardMaterial, Mesh,
  PlaneGeometry, CanvasTexture, SRGBColorSpace, PMREMGenerator, DirectionalLight, AmbientLight,
  BoxGeometry, MeshBasicMaterial, BackSide, ACESFilmicToneMapping, NoToneMapping, Color,
} from "three";

const TAU = Math.PI * 2;
const P = (x, y) => [(x - 100) / 100, -(y - 100) / 100];

function polygon(pts, k = 1) {
  const s = new Shape();
  pts.forEach(([x, y], i) => { const [u, v] = P(x, y); i ? s.lineTo(u * k, v * k) : s.moveTo(u * k, v * k); });
  s.closePath();
  return s;
}
function hexPts(r) { return Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 180) * (60 * i - 90); return [100 + r * Math.cos(a), 100 + r * Math.sin(a)]; }); }
function burstPts(ro, ri, n) { return Array.from({ length: n * 2 }, (_, i) => { const a = (Math.PI * i) / n - Math.PI / 2, r = i % 2 ? ri : ro; return [100 + r * Math.cos(a), 100 + r * Math.sin(a)]; }); }

function outline(shape, style) {
  // Contorno do corpo físico. No estilo adesivo inclui a borda branca (11 unidades) do desenho.
  const k = style === "sticker" ? 6 : 0;
  if (shape === "hex") return polygon(hexPts(style === "sticker" ? 88 + k : 94));
  if (shape === "burst") return polygon(burstPts(92 + k, 76 + k * 0.6, 14));
  if (shape === "circle") { const s = new Shape(); s.absarc(0, 0, (84 + k) / 100, 0, TAU, false); return s; }
  // escudo
  const s = new Shape(), f = (x, y) => P(x, y), g = style === "sticker" ? 1.1 : 1;
  const M = (x, y) => { const [u, v] = f(x, y); return [u * g, v * g]; };
  s.moveTo(...M(100, 10)); s.lineTo(...M(176, 34)); s.lineTo(...M(176, 100));
  s.bezierCurveTo(...M(176, 144), ...M(142, 176), ...M(100, 192));
  s.bezierCurveTo(...M(58, 176), ...M(24, 144), ...M(24, 100)); s.lineTo(...M(24, 34)); s.closePath();
  return s;
}

const METAL = { common: 0xb07a4a, rare: 0x8fb4d4, epic: 0x9a6bdc, legend: 0xe8b020 };

function envTexture(renderer) {
  const sc = new Scene();
  sc.add(new Mesh(new BoxGeometry(12, 12, 12), new MeshBasicMaterial({ color: 0x20242c, side: BackSide })));
  const panel = (c, w, h, x, y, z, ry) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: c, side: 2 })); m.position.set(x, y, z); m.rotation.y = ry; sc.add(m); };
  panel(0xffffff, 5, 3, 0, 5.5, 2, 0); panel(0xfff1d0, 2, 6, -5.5, 0, 1, Math.PI / 2); panel(0xcfe2ff, 2, 6, 5.5, 0, 1, -Math.PI / 2); panel(0xffffff, 3, 2, 0, -1, 5.5, 0);
  const pm = new PMREMGenerator(renderer), t = pm.fromScene(sc, 0.03).texture; pm.dispose(); return t;
}

function toTexture(svg, size, onLoad) {
  const flat = svg.replace(/(<svg[^>]*?) style="[^"]*"/, "$1").replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
  const cv = document.createElement("canvas"); cv.width = cv.height = size;
  const tex = new CanvasTexture(cv); tex.colorSpace = SRGBColorSpace; tex.anisotropy = 4;
  const img = new Image();
  img.onload = () => { cv.getContext("2d").drawImage(img, 0, 0, size, size); tex.needsUpdate = true; onLoad && onLoad(); };
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(flat);
  return tex;
}

function backTexture(rarity, style) {
  const s = 512, cv = document.createElement("canvas"); cv.width = cv.height = s;
  const c = cv.getContext("2d"), base = "#" + METAL[rarity].toString(16).padStart(6, "0");
  c.fillStyle = style === "sticker" ? "#f4efe2" : base; c.fillRect(0, 0, s, s);
  c.strokeStyle = style === "sticker" ? "#12131f" : "rgba(0,0,0,.35)"; c.lineWidth = 8;
  for (const r of [200, 150, 100]) { c.beginPath(); for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i - Math.PI / 2; c.lineTo(s / 2 + r * Math.cos(a), s / 2 + r * Math.sin(a)); } c.closePath(); c.stroke(); }
  const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; return t;
}

/* opts: { svg, shape, rarity, style: "metal" | "sticker", size } */
export function mount(el, opts) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) { return null; }
  const size = opts.size, art = opts.style === "sticker" ? 2.24 : 2.12;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(size, size, false);
  renderer.toneMapping = opts.style === "sticker" ? NoToneMapping : ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.domElement.style.cssText = `width:${size}px;height:${size}px;display:block;touch-action:none;cursor:grab`;
  el.appendChild(renderer.domElement);

  const scene = new Scene(); scene.environment = envTexture(renderer);
  const cam = new PerspectiveCamera(32, 1, 0.1, 50); cam.position.set(0, 0, 6.4);
  const key = new DirectionalLight(0xffffff, 1.4); key.position.set(2, 3, 5); scene.add(key, new AmbientLight(0xffffff, 0.35));

  const depth = opts.style === "sticker" ? 0.12 : 0.2, grp = new Group(); scene.add(grp);
  const geo = new ExtrudeGeometry(outline(opts.shape, opts.style), { depth, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 4, curveSegments: 28 });
  geo.translate(0, 0, -depth / 2);
  const sc = 1;
  const bodyMat = new MeshStandardMaterial(opts.style === "sticker"
    ? { color: 0xffffff, metalness: 0, roughness: 0.35 }
    : { color: METAL[opts.rarity], metalness: 1, roughness: 0.28 });
  const body = new Mesh(geo, bodyMat); body.scale.set(sc, sc, 1); grp.add(body);

  const front = toTexture(opts.svg, 1024, () => { dirty = true; });
  const fm = new MeshStandardMaterial({ map: front, transparent: true, alphaTest: 0.04, metalness: opts.style === "sticker" ? 0 : 0.35, roughness: opts.style === "sticker" ? 0.55 : 0.42, emissive: 0xffffff, emissiveMap: front, emissiveIntensity: opts.style === "sticker" ? 0.62 : 0.5 });
  const fp = new Mesh(new PlaneGeometry(art, art), fm); fp.position.z = depth / 2 + 0.036; grp.add(fp);
  const bm = new MeshStandardMaterial({ map: backTexture(opts.rarity, opts.style), metalness: opts.style === "sticker" ? 0 : 0.8, roughness: 0.4 });
  const bp = new Mesh(new PlaneGeometry(art * 0.78, art * 0.78), bm); bp.position.z = -depth / 2 - 0.036; bp.rotation.y = Math.PI; bp.visible = false; grp.add(bp);
  // o verso é o mesmo corpo; a placa traseira só desenha o relevo
  bp.visible = true; bp.scale.set(1, 1, 1);

  let rx = 0.12, ry = -0.5, vx = 0, vy = 0, drag = false, lx = 0, ly = 0, t0 = performance.now(), dirty = true, alive = true;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = renderer.domElement;
  const down = (e) => { drag = true; lx = e.clientX; ly = e.clientY; vx = vy = 0; cv.setPointerCapture(e.pointerId); cv.style.cursor = "grabbing"; };
  const move = (e) => { if (!drag) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; vy = dx * 0.012; vx = dy * 0.012; ry += vy; rx = Math.max(-0.9, Math.min(0.9, rx + vx)); };
  const up = () => { drag = false; cv.style.cursor = "grab"; };
  cv.addEventListener("pointerdown", down); cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);

  function frame(now) {
    if (!alive) return;
    if (!el.isConnected) return api.dispose();
    const dt = Math.min(0.05, (now - t0) / 1000); t0 = now;
    if (!drag) {
      ry += vy; vy *= 0.94;
      if (Math.abs(vy) < 0.012) { // volta suavemente para a frente, com leve balanço
        const home = Math.round(ry / TAU) * TAU + (reduce ? 0 : Math.sin(now / 900) * 0.32);
        ry += (home - ry) * Math.min(1, dt * 3);
      }
      rx += ((reduce ? 0.1 : 0.1 + Math.sin(now / 1300) * 0.07) - rx) * Math.min(1, dt * 3);
    }
    grp.rotation.set(rx, ry, 0);
    renderer.render(scene, cam);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  const api = { dispose() { alive = false; try { renderer.dispose(); } catch (e) {} cv.remove(); } };
  return api;
}
