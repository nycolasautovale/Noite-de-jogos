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
  return `<svg class="art" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="300" height="400" fill="#1E4E79"/>${out}</svg>`;
}

function coverMoon() {
  return `<svg class="art" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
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
  return `<svg class="art" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${out}</svg>`;
}

function coverCards() {
  const cs = [["#E5B62E", -24], ["#3FA46A", -8], ["#2E7BD0", 8], ["#D6423C", 24]];
  let out = '<rect width="300" height="400" fill="#1D1D26"/>';
  cs.forEach(([c, a], i) => {
    out += `<g transform="translate(150 360) rotate(${a}) translate(-62 -250)"><rect width="124" height="190" rx="14" fill="${c}"/><rect x="9" y="9" width="106" height="172" rx="9" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/><text x="62" y="118" text-anchor="middle" font-family="Big Shoulders Display" font-weight="900" font-size="84" fill="#fff">${i + 3}</text></g>`;
  });
  return `<svg class="art" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${out}</svg>`;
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
  return `<svg class="art" viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${out}</svg>`;
}

/* ---------- Mascote (peão de papel, com rosto e acessório por pessoa) ---------- */
/* Acessórios curtos, para diferenciar cada pessoa sem depender só da cor. Formas simples, traço grosso. */
const MASCOT_GEAR = {
  none: "",
  crown: `<path d="M31 6 L37 18 L47 4 L50 18 L53 4 L63 18 L69 6 L67 20 H33 Z" fill="var(--mg-gear,#FFC72C)" stroke="#12131F" stroke-width="4" stroke-linejoin="round"/>`,
  cap: `<path d="M27 10 A23 17 0 0 1 73 10 V16 H27Z" fill="var(--mg-gear,#5B8DEF)" stroke="#12131F" stroke-width="4" stroke-linejoin="round"/><rect x="60" y="5" width="20" height="9" rx="3" fill="var(--mg-gear,#5B8DEF)" stroke="#12131F" stroke-width="4"/>`,
  bow: `<path d="M26 10 L16 2 V18 Z M26 10 L36 2 V18 Z" fill="var(--mg-gear,#FF6F9C)" stroke="#12131F" stroke-width="4" stroke-linejoin="round"/><circle cx="26" cy="10" r="5" fill="var(--mg-gear,#FF6F9C)" stroke="#12131F" stroke-width="4"/>`,
  band: `<rect x="24" y="6" width="52" height="9" rx="4.5" fill="var(--mg-gear,#9FE870)" stroke="#12131F" stroke-width="4"/><circle cx="50" cy="4" r="7" fill="var(--mg-gear,#9FE870)" stroke="#12131F" stroke-width="4"/>`,
  glasses: `<circle cx="40" cy="41" r="8.5" fill="none" stroke="#12131F" stroke-width="4"/><circle cx="60" cy="41" r="8.5" fill="none" stroke="#12131F" stroke-width="4"/><path d="M48.5 41 H51.5 M31.5 41 H25 M74.5 41 H68" stroke="#12131F" stroke-width="4" stroke-linecap="round"/>`,
  mohawk: `<path d="M42 2 L50 20 L58 2 L63 22 L50 17 L37 22 Z" fill="var(--mg-gear,#B9A4FF)" stroke="#12131F" stroke-width="4" stroke-linejoin="round"/>`,
};
/* Corpo do peão (como as fichas de tabuleiro), rosto expressivo, sombra recortada igual ao resto do tema Papel. */
function mascotSvg(color, gear = "none", expr = "happy") {
  const mouth = expr === "sly" ? `<path d="M40 70 Q50 76 62 68" stroke="#12131F" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
    : expr === "cool" ? `<path d="M40 70 H62" stroke="#12131F" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
    : `<path d="M38 66 Q50 80 64 64" stroke="#12131F" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  return `<svg class="art mascot" viewBox="0 -8 100 108" xmlns="http://www.w3.org/2000/svg" style="--mg-gear:${color}">
  <ellipse cx="52" cy="90" rx="30" ry="7" fill="rgba(18,19,31,.18)"/>
  <path d="M50 14 C30 14 22 32 24 52 C25 68 30 86 32 94 H68 C70 86 75 68 76 52 C78 32 70 14 50 14Z" fill="${color}" stroke="#12131F" stroke-width="5" stroke-linejoin="round"/>
  <path d="M30 40 C30 24 38 16 50 16 C62 16 70 24 70 40 C70 48 62 54 50 54 C38 54 30 48 30 40Z" fill="${color}" stroke="#12131F" stroke-width="5" stroke-linejoin="round"/>
  ${gear !== "none" ? MASCOT_GEAR[gear] : ""}
  <circle cx="40" cy="42" r="5.5" fill="#12131F"/><circle cx="60" cy="42" r="5.5" fill="#12131F"/>
  <circle cx="38.3" cy="40.3" r="1.6" fill="#fff"/><circle cx="58.3" cy="40.3" r="1.6" fill="#fff"/>
  ${mouth}
  <ellipse cx="30" cy="54" rx="6" ry="3.4" fill="#FF9E9E" opacity=".75"/><ellipse cx="70" cy="54" rx="6" ry="3.4" fill="#FF9E9E" opacity=".75"/>
  </svg>`;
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
/* Antes: todo selo bloqueado virava cinza uniforme (#d9d3c2), perdendo a cor de raridade — comum e lendária
   bloqueadas ficavam idênticas. Depois: a forma e a cor de raridade continuam visíveis, só dessaturadas e
   mais claras, e o selo ganha um fecho (cadeado) em vez de ficar genérico. */
function sticker(icon, rarity, size = 100, locked = false, rot = 0) {
  const k = STK[rarity], ink = "#12131F";
  const body = k.shape === "burst" ? `<polygon points="${burstPts(100, 100, 92, 76, 14)}"/>`
    : k.shape === "shield" ? `<path d="M100 10 L176 34 V100 C176 144 142 176 100 192 C58 176 24 144 24 100 V34Z"/>`
    : k.shape === "hex" ? `<polygon points="${hexPts(100, 100, 88)}"/>`
    : `<circle cx="100" cy="100" r="84"/>`;
  const fill = locked ? `${k.f}55` : k.f, st = locked ? "#8e8977" : ink;
  return `<svg class="art stk" viewBox="-12 -12 224 224" width="${size}" height="${size}" style="transform:rotate(${rot}deg);overflow:visible;filter:drop-shadow(4px 5px 0 rgba(18,19,31,.85))" xmlns="http://www.w3.org/2000/svg">
  <g fill="#fff" stroke="#fff" stroke-width="22" stroke-linejoin="round">${body}</g>
  <g fill="${fill}" stroke="${st}" stroke-width="6" stroke-linejoin="round" opacity="${locked ? .8 : 1}">${body}</g>
  <g transform="translate(100 100) scale(1.12) translate(-50 -50)" fill="${locked ? "#efeadb" : "#fff"}" stroke="${st}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="${locked ? .75 : 1}">${ICONS[icon]}</g>
  ${locked ? `<g transform="translate(142 142)"><circle r="21" fill="#fff" stroke="${ink}" stroke-width="5"/><rect x="-9" y="-2" width="18" height="15" rx="3" fill="${ink}"/><path d="M-6 -2 V-7 A6 6 0 0 1 6 -7 V-2" fill="none" stroke="${ink}" stroke-width="4.5"/></g>` : '<path d="M40 58 Q52 36 78 30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".75"/>'}
  </svg>`;
}
