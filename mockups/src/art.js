/* Geradores de arte do mockup: capas, medalhas, avatares. Tudo em SVG, sem imagens externas. */
let _uid = 0;
const uid = (p) => `${p}${++_uid}`;
const S3 = Math.sqrt(3);

function hexPts(cx, cy, r, pointy = true) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i - (pointy ? 90 : 0));
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

/* ---------- Capas de jogos (300 x 400) ---------- */
function coverIsland() {
  const cols = ["#2F6B3A", "#E1B84A", "#C8553D", "#7A7F8C", "#8CC063", "#2F6B3A", "#E1B84A", "#C8553D", "#8CC063", "#E8D6A0", "#7A7F8C", "#2F6B3A", "#E1B84A", "#8CC063", "#C8553D", "#2F6B3A", "#7A7F8C", "#E1B84A", "#8CC063"];
  const nums = [10, 2, 9, 12, 6, 4, 10, 9, 11, 0, 3, 8, 8, 3, 4, 5, 5, 6, 11];
  const rows = [3, 4, 5, 4, 3], r = 47, w = S3 * r;
  let k = 0, out = "";
  rows.forEach((n, ri) => {
    const y = 200 + (ri - 2) * r * 1.5;
    for (let i = 0; i < n; i++) {
      const x = 150 + (i - (n - 1) / 2) * w;
      out += `<polygon points="${hexPts(x, y, r - 1.5)}" fill="${cols[k]}" stroke="#14384f" stroke-width="2"/>`;
      if (nums[k]) {
        const red = nums[k] === 6 || nums[k] === 8;
        out += `<circle cx="${x}" cy="${y}" r="13" fill="#F3E7C9"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-family="Big Shoulders Display" font-weight="800" font-size="17" fill="${red ? "#B8321F" : "#3b2a1a"}">${nums[k]}</text>`;
      }
      k++;
    }
  });
  return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="300" height="400" fill="#1E4E79"/>${out}</svg>`;
}

function coverMoon() {
  return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
  <rect width="300" height="400" fill="#27325A"/>
  <circle cx="190" cy="140" r="96" fill="#F5D061"/>
  <circle cx="110" cy="230" r="84" fill="#F08FAE"/>
  <circle cx="200" cy="290" r="62" fill="#46B7B1"/>
  <path d="M0 330 Q80 290 150 330 T300 320 V400 H0Z" fill="#171f3b"/>
  <g fill="#F7ECC8"><path d="M44 60l6 14 14 6-14 6-6 14-6-14-14-6 14-6z"/><path d="M250 250l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/><circle cx="60" cy="150" r="3"/><circle cx="260" cy="60" r="3"/></g></svg>`;
}

function coverTiles() {
  let out = '<rect width="300" height="400" fill="#5E8A3A"/>';
  const roads = ["M0 50 A50 50 0 0 1 50 0", "M100 50 A50 50 0 0 0 50 0", "M0 50 H100", "M50 0 V100", "M0 50 A50 50 0 0 0 50 100"];
  const bg = ["#7FAE55", "#6B9A47", "#8DB85F", "#A59655", "#7FAE55"];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const i = (r * 3 + c * 2) % 5, x = c * 100, y = r * 100;
    out += `<g transform="translate(${x} ${y})"><rect width="100" height="100" fill="${bg[(r + c) % 5]}" stroke="#4b6f2c" stroke-width="2"/><path d="${roads[i]}" stroke="#EBDDAE" stroke-width="12" fill="none"/>${(r + c) % 3 === 0 ? '<rect x="62" y="14" width="24" height="22" fill="#B5442E"/><path d="M58 14 L74 0 L90 14Z" fill="#7d2a1b"/>' : ""}</g>`;
  }
  return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${out}</svg>`;
}

function coverCards() {
  const cs = [["#E5B62E", -24], ["#3FA46A", -8], ["#2E7BD0", 8], ["#D6423C", 24]];
  let out = '<rect width="300" height="400" fill="#1D1D26"/>';
  cs.forEach(([c, a], i) => {
    out += `<g transform="translate(150 360) rotate(${a}) translate(-62 -250)"><rect width="124" height="190" rx="14" fill="${c}"/><rect x="9" y="9" width="106" height="172" rx="9" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/><text x="62" y="118" text-anchor="middle" font-family="Big Shoulders Display" font-weight="900" font-size="84" fill="#fff">${i + 3}</text></g>`;
  });
  return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${out}</svg>`;
}

/* ---------- Ícones de medalha (caixa 100 x 100) ---------- */
const ICONS = {
  crown: `<path d="M22 72 L17 36 L36 52 L50 26 L64 52 L83 36 L78 72 Z"/><path d="M24 82 H76"/>`,
  d20: `<polygon points="50,14 82,32 82,68 50,86 18,68 18,32"/><polygon points="50,30 69,62 31,62"/><path d="M50 14 V30 M82 32 L69 62 M82 68 L69 62 M50 86 L69 62 M50 86 L31 62 M18 68 L31 62 M18 32 L31 62"/>`,
  flame: `<path d="M50 14 C57 30 72 38 72 58 C72 74 62 86 50 86 C38 86 28 74 28 58 C28 47 35 43 39 33 C42 42 46 45 49 42 C52 35 49 25 50 14 Z"/><path d="M50 70 C45 66 44 60 50 54 C56 60 55 66 50 70Z"/>`,
  swords: `<path d="M24 24 L68 68 M76 24 L32 68"/><path d="M62 74 L74 62 M38 74 L26 62 M66 82 L82 66 M34 82 L18 66"/>`,
  hourglass: `<path d="M28 18 H72 M28 82 H72"/><path d="M32 18 C32 44 50 44 50 50 C50 56 32 56 32 82 M68 18 C68 44 50 44 50 50 C50 56 68 56 68 82"/>`,
  eye: `<path d="M12 50 C28 26 72 26 88 50 C72 74 28 74 12 50Z"/><circle cx="50" cy="50" r="13"/>`,
};

const RAR = {
  common: { a: "#E6B88A", b: "#7A4F2A", inner: "#251C14", ic: "#F3D9BC", name: "Comum" },
  rare: { a: "#D2E6F4", b: "#4F82AA", inner: "#13202B", ic: "#E3F0FA", name: "Rara" },
  epic: { a: "#D8BCF7", b: "#6A3FB5", inner: "#1B142B", ic: "#F0E4FF", name: "Épica" },
  legend: { a: "#FFE79A", b: "#C07A12", inner: "#2A1C07", ic: "#FFF4CC", name: "Lendária" },
};

function medal(icon = "crown", rarity = "legend", size = 120, locked = false) {
  const R = RAR[rarity], g = uid("g"), cl = uid("c");
  const rays = rarity === "legend" ? Array.from({ length: 24 }, (_, i) => { const a = (i * 15 * Math.PI) / 180; return `<line x1="${100 + 96 * Math.cos(a)}" y1="${100 + 96 * Math.sin(a)}" x2="${100 + 103 * Math.cos(a)}" y2="${100 + 103 * Math.sin(a)}" stroke="${R.a}" stroke-width="2" stroke-linecap="round" opacity=".85"/>`; }).join("") : "";
  const rivets = Array.from({ length: 6 }, (_, i) => { const a = ((60 * i - 90) * Math.PI) / 180; return `<circle cx="${100 + 85 * Math.cos(a)}" cy="${100 + 85 * Math.sin(a)}" r="3.4" fill="${R.inner}" stroke="${R.a}" stroke-width="1"/>`; }).join("");
  const filter = locked ? 'style="filter:grayscale(1) brightness(.45)"' : "";
  return `<svg viewBox="-6 -6 212 212" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" ${filter}>
  <defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${R.a}"/><stop offset=".5" stop-color="${R.b}"/><stop offset="1" stop-color="${R.a}"/></linearGradient>
  <clipPath id="${cl}"><polygon points="${hexPts(100, 100, 70)}"/></clipPath></defs>
  ${rays}
  <polygon points="${hexPts(100, 100, 94)}" fill="url(#${g})"/>
  <polygon points="${hexPts(100, 100, 80)}" fill="${R.inner}" stroke="${R.b}" stroke-width="2"/>
  <polygon points="${hexPts(100, 100, 70)}" fill="none" stroke="${R.a}" stroke-opacity=".35" stroke-width="1.5"/>
  <g clip-path="url(#${cl})"><polygon points="20,0 70,0 -10,200 -60,200" fill="#fff" opacity=".07" transform="translate(70 0)"/></g>
  ${rivets}
  <g transform="translate(100 100) scale(1.18) translate(-50 -50)" fill="none" stroke="${R.ic}" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round">${ICONS[icon]}</g>
  </svg>`;
}

function avatar(letter, color, size = 40, ring = "") {
  return `<span class="av" style="width:${size}px;height:${size}px;background:${color};${ring ? `box-shadow:0 0 0 2px ${ring};` : ""}font-size:${Math.round(size * 0.46)}px">${letter}</span>`;
}

function inject(sel, html) { document.querySelectorAll(sel).forEach((el) => (el.innerHTML = html)); }

/* ---------- Capa abstrata determinística ---------- */
function coverAbstract(seed, pal) {
  let s = seed * 9301 + 49297;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let out = `<rect width="300" height="400" fill="${pal[0]}"/>`;
  for (let i = 0; i < 7; i++) {
    const c = pal[1 + Math.floor(r() * (pal.length - 1))], t = Math.floor(r() * 3);
    const x = r() * 300, y = r() * 400, z = 50 + r() * 90;
    if (t === 0) out += `<circle cx="${x}" cy="${y}" r="${z / 2}" fill="${c}"/>`;
    else if (t === 1) out += `<rect x="${x - z / 2}" y="${y - z / 2}" width="${z}" height="${z * 0.6}" fill="${c}" transform="rotate(${Math.floor(r() * 90)} ${x} ${y})"/>`;
    else out += `<polygon points="${x},${y - z / 2} ${x + z / 2},${y + z / 2} ${x - z / 2},${y + z / 2}" fill="${c}"/>`;
  }
  return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${out}</svg>`;
}

/* ---------- Adesivo (direção B) ---------- */
function burstPts(cx, cy, ro, ri, n) {
  const p = [];
  for (let i = 0; i < n * 2; i++) { const a = (Math.PI * i) / n - Math.PI / 2, r = i % 2 ? ri : ro; p.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`); }
  return p.join(" ");
}
const STK = {
  common: { f: "#6EE0B0", shape: "circle" },
  rare: { f: "#8FB4FF", shape: "shield" },
  epic: { f: "#FF8FB8", shape: "hex" },
  legend: { f: "#FFC72C", shape: "burst" },
};
function sticker(icon, rarity, size = 100, locked = false, rot = 0) {
  const k = STK[rarity], ink = "#12131F";
  const body = k.shape === "burst" ? `<polygon points="${burstPts(100, 100, 92, 76, 14)}"/>`
    : k.shape === "shield" ? `<path d="M100 10 L176 34 V100 C176 144 142 176 100 192 C58 176 24 144 24 100 V34Z"/>`
    : k.shape === "hex" ? `<polygon points="${hexPts(100, 100, 88)}"/>`
    : `<circle cx="100" cy="100" r="84"/>`;
  const fill = locked ? "#d9d3c2" : k.f, st = locked ? "#8e8977" : ink;
  return `<svg viewBox="-12 -12 224 224" width="${size}" height="${size}" style="transform:rotate(${rot}deg);overflow:visible;filter:drop-shadow(4px 5px 0 rgba(18,19,31,.85))" xmlns="http://www.w3.org/2000/svg">
  <g fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round">${body}</g>
  <g fill="${fill}" stroke="${st}" stroke-width="6" stroke-linejoin="round">${body}</g>
  <g transform="translate(100 100) scale(1.12) translate(-50 -50)" fill="${locked ? "#efeadb" : "#fff"}" stroke="${st}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${ICONS[icon]}</g>
  ${locked ? "" : '<path d="M40 58 Q52 36 78 30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75"/>'}
  </svg>`;
}
