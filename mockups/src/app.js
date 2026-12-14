/* Protótipo clicável. Dados de exemplo, sem servidor. A direção vem de window.__THEME ("A" ou "B"). */
(() => {
const TH = window.__THEME, A = TH === "A", C = TH === "C", CAR = TH !== "B";
try { const q = new URLSearchParams(location.search).get("cor"); let st = null; try { st = localStorage.getItem("nj-cor"); } catch (e) {} document.documentElement.dataset.cor = q || st || "feltro"; } catch (e) {}
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const vib = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Dados de exemplo ---------- */
const PPL = {
  ana: { n: "Ana", l: "A", c: A ? "#7FB4D9" : "#8FB4FF" },
  bruno: { n: "Bruno", l: "B", c: A ? "#F2B134" : "#FFC72C" },
  carla: { n: "Carla", l: "C", c: A ? "#9BD36D" : "#6EE0B0" },
  diego: { n: "Diego", l: "D", c: A ? "#E5706A" : "#FF8FB8" },
  eva: { n: "Eva", l: "E", c: A ? "#C79BF0" : "#FF5238" },
};
const PRESENT = ["ana", "bruno", "carla", "diego", "eva"];
const av = (id, s = 40) => `<span class="av" style="width:${s}px;height:${s}px;background:${PPL[id].c};font-size:${Math.round(s * 0.46)}px">${PPL[id].l}</span>`;

const GAMES = [
  { id: "catan", n: "Catan", sub: "Negociação e construção de rotas", min: 3, max: 4, dur: 90, cx: 2.3, tipo: "Estratégia", dono: "Diego", col: "#FF6B4A", cv: () => coverIsland(),
    rules: ["Cada jogador constrói povoados e estradas para coletar recursos.", "Na sua vez, role os dados, colete recursos e troque com os outros.", "Vence quem chegar primeiro a 10 pontos de vitória."] },
  { id: "dixit", n: "Dixit", sub: "Imaginação e narrativa", min: 3, max: 6, dur: 30, cx: 1.2, tipo: "Narrativa", dono: "Carla", col: "#F08FAE", cv: () => coverMoon(),
    rules: ["O narrador escolhe uma carta e diz uma pista sobre ela.", "Os outros escolhem, na própria mão, a carta que mais combina com a pista.", "Todos votam em qual carta é a do narrador. A pista não pode ser óbvia nem obscura demais."] },
  { id: "carcassonne", n: "Carcassonne", sub: "Montar o mapa peça por peça", min: 2, max: 5, dur: 45, cx: 1.9, tipo: "Peças", dono: "Ana", col: "#9BD36D", cv: () => coverTiles(),
    rules: ["Na sua vez, compre uma peça e encaixe no mapa.", "Posicione um seguidor para disputar cidade, estrada ou campo.", "Pontue ao fechar estruturas. Ganha quem somar mais pontos no fim."] },
  { id: "uno", n: "UNO", sub: "Descarte rápido de cartas", min: 2, max: 10, dur: 20, cx: 1.1, tipo: "Cartas", dono: "Bruno", col: "#E5B62E", cv: () => coverCards(),
    rules: ["Descarte uma carta da mesma cor ou número da última jogada.", "Cartas especiais pulam, invertem a ordem ou fazem o próximo comprar.", "Vence a partida quem ficar sem cartas primeiro."] },
  { id: "azul", n: "Azul", sub: "Escolha de peças e padrões", min: 2, max: 4, dur: 45, cx: 1.8, tipo: "Abstrato", dono: "Ana", col: "#5AA5FF", cv: () => coverAbstract(11, ["#1E3A8A", "#F59E0B", "#38BDF8", "#E5E7EB"]),
    rules: ["Escolha todas as peças de uma cor em uma das fábricas.", "Monte seus padrões nas linhas do painel.", "Pontue ao completar linhas. Peças que sobram custam pontos."] },
  { id: "jenga", n: "Jenga", sub: "Torre de blocos de madeira", min: 2, max: 8, dur: 15, cx: 1.0, tipo: "Destreza", dono: "Fábio", col: "#E1B84A", cv: () => coverAbstract(23, ["#8B5E34", "#D9A15B", "#B97C3F", "#F2D49B"]),
    rules: ["Retire um bloco de qualquer andar, exceto o de cima.", "Coloque o bloco no topo da torre.", "Quem derrubar a torre perde a partida."] },
  { id: "codigo", n: "Código Secreto", sub: "Times, pistas e palavras", min: 4, max: 8, dur: 15, cx: 1.3, tipo: "Palavras", dono: "Eva", col: "#46B7B1", cv: () => coverAbstract(5, ["#12343B", "#46B7B1", "#F4F1DE", "#E07A5F"]),
    rules: ["Dois times, cada um com um mestre que conhece as palavras certas.", "O mestre dá uma pista de uma palavra e um número.", "O time que descobrir todas as suas palavras primeiro vence."] },
  { id: "munchkin", n: "Munchkin", sub: "Cartas, humor e traições", min: 3, max: 6, dur: 60, cx: 1.8, tipo: "Cartas", dono: "Gabi", col: "#E5706A", cv: () => coverAbstract(31, ["#3B1F4A", "#E5706A", "#F2C14E", "#5AC8A8"]),
    rules: ["Abra portas, enfrente monstros e pegue tesouros.", "Os outros jogadores podem atrapalhar ou ajudar.", "Vence quem chegar primeiro ao nível 10."] },
];
const ABSENT = ["Fábio", "Gabi"];
const RANK = {
  noite: [["bruno", 20, "+3"], ["ana", 17, "0"], ["diego", 12, "-1"], ["carla", 10, "+1"], ["eva", 7, "-2"]],
  mes: [["ana", 48, "+2"], ["diego", 41, "0"], ["bruno", 39, "-1"], ["carla", 33, "+1"], ["eva", 27, "-2"]],
  ano: [["ana", 412, "0"], ["bruno", 389, "+1"], ["diego", 351, "-1"], ["carla", 330, "0"], ["eva", 298, "0"]],
};
const ACH = [
  { id: "ano", n: "Campeão do Ano", ic: "crown", r: "legend", d: "Primeiro lugar no ranking anual de 2026.", own: true, by: ["ana", "carla", "diego"], pct: "Só 1 dos 7 jogadores tem esta." },
  { id: "trinca", n: "Trinca de Ouro", ic: "d20", r: "epic", d: "Tirar 20 três vezes seguidas no d20.", own: true, by: ["ana", "eva", "diego"], pct: "2 dos 7 jogadores têm esta." },
  { id: "fogo", n: "Sequência de Fogo", ic: "flame", r: "rare", d: "Estar presente em 5 noites seguidas.", own: true, by: [], pct: "4 dos 7 jogadores têm esta." },
  { id: "dez", n: "Dez na Conta", ic: "swords", r: "common", d: "Somar 10 vitórias.", own: true, by: [], pct: "6 dos 7 jogadores têm esta." },
  { id: "critico", n: "Crítico!", ic: "d20", r: "common", d: "Tirar 20 num d20.", own: true, by: ["carla", "eva", "diego"], pct: "6 dos 7 jogadores têm esta." },
  { id: "primeira", n: "Primeira Vitória", ic: "crown", r: "common", d: "Vencer a primeira partida.", own: true, by: [], pct: "7 dos 7 jogadores têm esta." },
  { id: "emalta", n: "Em Alta", ic: "flame", r: "rare", d: "Vencer 3 partidas seguidas.", own: false, prog: [2, 3], by: [], pct: "1 dos 7 jogadores tem esta." },
  { id: "maratona", n: "Maratona", ic: "hourglass", r: "rare", d: "Jogar 10 partidas do mesmo jogo na mesma noite.", own: false, prog: [6, 10], by: [], pct: "2 dos 7 jogadores têm esta." },
  { id: "descobridor", n: "Descobridor", ic: "eye", r: "rare", d: "Trazer um jogo que ninguém conhecia.", own: false, by: [], pct: "3 dos 7 jogadores têm esta." },
  { id: "explorador", n: "Explorador", ic: "eye", r: "rare", d: "Jogar 15 jogos diferentes.", own: false, prog: [8, 15], by: [], pct: "1 dos 7 jogadores tem esta." },
  { id: "lenda", n: "Lenda da Mesa", ic: "swords", r: "epic", d: "Somar 50 vitórias.", own: false, prog: [31, 50], by: [], pct: "Nenhum jogador tem esta ainda." },
  { id: "revanche", n: "Revanche", ic: "swords", r: "rare", d: "Vencer quem te derrotou na partida anterior.", own: false, by: [], pct: "3 dos 7 jogadores têm esta." },
];
const RARN = { common: "Comum", rare: "Rara", epic: "Épica", legend: "Lendária" };
const ach = (id) => ACH.find((a) => a.id === id);
const M = (a, size, locked = false, rot = 0) => A ? medal(a.ic, a.r, size, locked) : sticker(a.ic, a.r, size, locked, rot);

const ICO = {
  home: '<path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
  games: '<rect x="4" y="6" width="9" height="14" rx="1.5"/><path d="M16 5.2l4 .9-2.6 13.7-3.6-.8"/><path d="M7 10h3"/>',
  spin: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4"/><circle cx="12" cy="12" r="2"/>',
  rank: '<path d="M4 20V13h4.5v7M9.8 20V6h4.4v14M15.5 20V10H20v10"/>',
  profile: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
};
const TABS = [["home", "Início"], ["games", "Jogos"], ["spin", "Roleta"], ["rank", "Placar"], ["profile", "Perfil"]];

/* ---------- Estado ---------- */
const S = { tab: "home", rsvp: false, f: { fit: true, short: false, light: false }, gf: "todos", q: "", game: null, partida: 1, wins: {}, hist: [], sel: null, rank: "mes", rot: 0, spinning: false, winner: null };
const DEF_ACCENT = A ? "#F2B134" : "#FFC72C";
const app = $("#app");

app.innerHTML = `
  <div class="bgfx"></div>
  <div class="stage" id="stage">
    ${TABS.map(([k]) => `<section class="view" id="v-${k}" aria-label="${k}"></section>`).join("")}
  </div>
  <nav class="nav" id="nav" aria-label="Navegação principal">${TABS.map(([k, l]) => `<button data-go="${k}" aria-label="${l}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg><span class="lb">${l}</span></button>`).join("")}</nav>
  <section class="layer" id="play"></section>
  <section class="layer" id="summary"></section>
  <section class="layer unlock" id="unlock"></section>
  <div class="scrim" id="scrim"></div>
  <div class="sheet" id="sheet" role="dialog" aria-modal="true"></div>
  <div class="toast" id="toast" role="status"></div>`;

const setAccent = (c) => app.style.setProperty("--accent", c || DEF_ACCENT);
let toastT;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2300); }

/* ---------- Navegação ---------- */
function go(tab) {
  S.tab = tab; $("#toast").classList.remove("on");
  $$(".view").forEach((v) => v.classList.toggle("on", v.id === "v-" + tab));
  $$("#nav button").forEach((b) => { const on = b.dataset.go === tab; b.classList.toggle("on", on); on ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); });
  if (A) setAccent(tab === "profile" ? "#3DD6C0" : DEF_ACCENT);
  ({ home: renderHome, games: renderGames, spin: renderSpin, rank: renderRank, profile: renderProfile })[tab]();
  $("#v-" + tab).scrollTop = 0;
  history.replaceState(null, "", "#" + tab);
}
const layer = (id, on) => { if (!on && id === "unlock") kill3D(); $("#" + id).classList.toggle("on", on); };

/* ---------- Início ---------- */
function renderHome() {
  const conf = ["ana", "carla", "diego", "eva"].concat(S.rsvp ? ["bruno"] : []);
  const miss = ["Fábio", "Gabi"].concat(S.rsvp ? [] : ["você"]);
  const who = `<div class="stack">${conf.map((p) => av(p, 38)).join("")}</div><small><b>${conf.length} de 7 confirmaram</b><br>faltam ${miss.join(", ").replace(/, ([^,]*)$/, " e $1")}</small>`;
  const acts = `<div class="row2"><button class="btn pri" data-go="spin">Sortear jogo</button><button class="btn sec" data-act="rsvp" aria-pressed="${S.rsvp}">${S.rsvp ? "Confirmado" : "Estou dentro"}</button></div>`;
  const when = `<div class="when"><div class="bignum">20</div><div><b>Sábado</b><span>dezembro, 20h30</span></div></div><p class="where"><b>Casa da Carla</b>, Rua das Acácias 112</p>`;
  const card = A
    ? `<article class="next card">${when}<div class="who">${who}</div>${acts}</article>`
    : `<article class="next card"><div class="top">${when}</div><div class="perf"></div><div class="btm"><div class="who">${who}</div>${acts}</div></article>`;
  const top = RANK.mes.slice(0, 3).map(([id, pt, d], i) => rankRow(id, pt, d, i)).join("");
  $("#v-home").innerHTML = `
    <header class="hdr"><div>${A ? `<p class="hello">Boa noite, Bruno</p>` : `<p class="hello">Sábado<br>tem jogo</p>`}<p class="sub">Liga da Quinta, temporada 2026</p></div><button data-go="profile" aria-label="Meu perfil">${av("bruno", A ? 44 : 48)}</button></header>
    ${card}
    <div class="sec-h"><h2>Placar de dezembro</h2><button data-go="rank">Ver tudo</button></div>
    <div class="list">${top}</div>
    <div class="sec-h"><h2>Agora há pouco</h2></div>
    <button class="feed card" data-act="medal" data-id="emalta"><span style="flex:none;display:flex">${M(ach("emalta"), 44)}</span><div><b>Ana desbloqueou Em Alta</b><span class="s">há 12 minutos, 3 vitórias seguidas no UNO</span></div></button>`;
}
function rankRow(id, pt, d, i) {
  const cls = d.startsWith("+") ? "up" : d.startsWith("-") ? "dn" : "eq";
  return `<div class="row ${i === 0 ? "first" : ""}"><span class="pos">${i + 1}</span>${av(id, 34)}<span class="nm">${PPL[id].n}</span><span class="pt">${pt}</span><span class="dl ${cls}">${d}</span></div>`;
}

/* ---------- Jogos ---------- */
const fits = (g) => PRESENT.length >= g.min && PRESENT.length <= g.max;
function gameList() {
  const q = S.q.trim().toLowerCase();
  return GAMES.filter((g) => (!q || g.n.toLowerCase().includes(q)) && (S.gf === "todos" || (S.gf === "fit" && fits(g)) || (S.gf === "short" && g.dur <= 45) || (S.gf === "light" && g.cx <= 1.5)));
}
function renderGames() {
  const chip = (k, l) => `<button class="chip ${S.gf === k ? "on" : ""}" data-act="gf" data-id="${k}">${l}</button>`;
  $("#v-games").innerHTML = `
    <header class="hdr"><div><p class="hello">Jogos do grupo</p><p class="sub">${GAMES.length} jogos, ${GAMES.filter((g) => ABSENT.includes(g.dono)).length} com dono ausente hoje</p></div></header>
    <label class="search"><svg viewBox="0 0 24 24" aria-hidden="true">${ICO.search}</svg><input id="q" type="search" placeholder="Buscar jogo" value="${S.q.replace(/"/g, "")}" aria-label="Buscar jogo"></label>
    <div class="chips">${chip("todos", "Todos")}${chip("fit", "Cabem em 5")}${chip("short", "Até 45 min")}${chip("light", "Leves")}</div>
    <div id="ggrid"></div>`;
  fillGrid();
  $("#q").addEventListener("input", (e) => { S.q = e.target.value; fillGrid(); });
}
function fillGrid() {
  const L = gameList();
  $("#ggrid").innerHTML = L.length
    ? `<div class="grid2">${L.map((g) => `<button class="gcard" data-act="game" data-id="${g.id}"><div class="cover">${g.cv()}</div><div class="inf"><b>${g.n}</b><span>${g.min === g.max ? g.min : g.min + " a " + g.max} jogadores, ${g.dur} min</span>${ABSENT.includes(g.dono) ? '<em class="tag" style="font-style:normal">Dono ausente</em>' : ""}</div></button>`).join("")}</div>`
    : `<p class="empty">Nenhum jogo com esses filtros. Tire um filtro ou mude a busca.</p>`;
}
function openGame(id) {
  const g = GAMES.find((x) => x.id === id), ausente = ABSENT.includes(g.dono);
  openSheet(`
    <div class="gd"><div class="cover">${g.cv()}</div><div><h3 class="title">${g.n}</h3><p class="muted" style="margin-top:6px">${g.sub}</p></div></div>
    <div class="kv"><div><b>${g.min === g.max ? g.min : g.min + " a " + g.max}</b><span>jogadores</span></div><div><b>${g.dur} min</b><span>duração</span></div><div><b>${String(g.cx).replace(".", ",")} / 5</b><span>complexidade</span></div></div>
    <p class="muted" style="margin:12px 2px 0;font-size:14px">Dono: ${g.dono}, ${ausente ? "ausente nesta noite" : "presente"}. ${fits(g) ? "Cabe nas 5 pessoas presentes." : "Não cabe nas 5 pessoas presentes."}</p>
    <div class="tabs"><span class="chip on" style="flex:1;justify-content:center">Regras resumidas</span></div>
    <ol class="rules">${g.rules.map((r) => `<li>${r}</li>`).join("")}</ol>
    <div style="margin-top:16px"><button class="btn pri" data-act="play" data-id="${g.id}">Iniciar jogo</button></div>`);
}

/* ---------- Roleta ---------- */
const pool = () => GAMES.filter((g) => (!S.f.fit || fits(g)) && (!S.f.short || g.dur <= 45) && (!S.f.light || g.cx <= 1.5));
function renderSpin() {
  const chip = (k, l) => `<button class="chip ${S.f[k] ? "on" : ""}" data-act="flt" data-id="${k}" aria-pressed="${S.f[k]}">${l}</button>`;
  $("#v-spin").innerHTML = `
    <header class="hdr"><div><p class="hello">${A ? "Sortear jogo" : "A roleta<br>decide"}</p><p class="sub">Entre os jogos que servem para hoje</p></div></header>
    <div class="card pool"><p><span class="n" id="pn"></span> <span id="pt"></span></p><div class="chips">${chip("fit", "Cabem em 5")}${chip("short", "Até 45 min")}${chip("light", "Só leves")}</div></div>
    ${CAR ? `<div class="live"><span class="dot" aria-hidden="true"></span><div><b>Ao vivo para os 5 presentes</b><span id="liveTxt">Todo mundo vê a roleta girar no próprio celular.</span></div><div class="stack">${PRESENT.map((p) => av(p, 26)).join("")}</div></div>` : ""}
    <div id="sp"></div>
    <button class="btn pri" id="spinBtn" data-act="spin">Girar</button>
    ${CAR ? `<p class="hint" style="text-align:center">Protótipo: abra esta página em duas abas e gire em uma delas para ver as duas sincronizadas.</p>` : ""}
    <div class="card res" id="res"></div>`;
  drawSpinner();
}
function drawSpinner() {
  const P = pool(), box = $("#sp");
  $("#pn").textContent = P.length;
  $("#pt").textContent = P.length === 1 ? "jogo no sorteio" : "jogos no sorteio";
  $("#spinBtn").disabled = P.length < 2 || S.spinning;
  $("#res").classList.remove("on");
  if (!P.length) { box.innerHTML = `<p class="empty">Nenhum jogo cabe com esses filtros. Tire um filtro para sortear.</p>`; return; }
  if (P.length === 1) { box.innerHTML = `<p class="empty">Só um jogo serve com esses filtros: ${P[0].n}. Tire um filtro para sortear entre mais jogos.</p>`; return; }
  if (CAR) {
    const seq = []; while (seq.length < 30) seq.push(...shuffle(P));
    box.innerHTML = carouselHTML(seq);
    centerStrip(Math.min(2, seq.length - 1));
  } else {
    const n = P.length, step = 360 / n, cols = ["#FF5238", "#FFC72C", "#6EE0B0", "#FFFFFF"], c = 170, R = 138;
    const pt = (a, r) => [c + r * Math.sin(a * Math.PI / 180), c - r * Math.cos(a * Math.PI / 180)];
    let seg = "", txt = "";
    P.forEach((g, i) => {
      const a0 = i * step, a1 = (i + 1) * step, [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R), mid = (a0 + a1) / 2;
      seg += `<path d="M${c} ${c} L${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1}Z" fill="${cols[i === n - 1 && i % 4 === 0 && n > 1 ? 2 : i % 4]}" stroke="#12131F" stroke-width="3"/>`;
      txt += `<text transform="translate(${c} ${c}) rotate(${mid - 90})" x="40" y="6" font-family="Figtree" font-weight="800" font-size="${g.n.length > 9 ? 13 : n > 6 ? 15 : 17}" fill="#12131F">${g.n}</text>`;
    });
    let lights = ""; for (let i = 0; i < 24; i++) { const [x, y] = pt(i * 15, R + 17); lights += `<circle cx="${x}" cy="${y}" r="5" fill="${i % 2 ? "#fff" : "#FFC72C"}" stroke="#12131F" stroke-width="2"/>`; }
    S.rot = 0; S.wp = P;
    box.innerHTML = `<div class="wheelbox"><svg viewBox="0 0 340 340" aria-label="Roda de jogos"><circle cx="${c}" cy="${c}" r="${R + 26}" fill="#12131F" transform="translate(5 6)"/><circle cx="${c}" cy="${c}" r="${R + 26}" fill="#fff" stroke="#12131F" stroke-width="3"/><g id="wg" style="transform-origin:${c}px ${c}px">${seg}${txt}</g>${lights}<circle cx="${c}" cy="${c}" r="28" fill="#12131F"/><circle cx="${c}" cy="${c}" r="23" fill="#FF5238" stroke="#fff" stroke-width="3"/><circle cx="${c}" cy="${c}" r="7" fill="#fff"/></svg><svg class="ptr" viewBox="0 0 40 46"><path d="M20 44 L5 8 Q20 -4 35 8 Z" fill="#FF5238" stroke="#12131F" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="14" r="4" fill="#fff" stroke="#12131F" stroke-width="2"/></svg></div>`;
  }
}
function centerStrip(idx) {
  const car = $("#car"), st = $("#strip"); if (!car) return;
  st.style.transform = `translateX(${car.clientWidth / 2 - (idx * 190 + 88)}px)`;
  $$(".it", st).forEach((e, i) => e.classList.toggle("c", i === idx));
}
/* sorteio determinístico: todos os aparelhos montam a mesma fita a partir da mesma semente */
function rng(seed) { let x = seed % 2147483647; if (x <= 0) x += 2147483646; return () => ((x = (x * 16807) % 2147483647) / 2147483647); }
function seqFor(P, seed, win) {
  const r = rng(seed), out = [];
  while (out.length < 30) { const a = [...P]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } out.push(...a); }
  out[out.length - 5] = win; return out;
}
function carouselHTML(seq) {
  return `<div class="stageSpin"><div class="carousel" id="car"><div class="ticks">${Array.from({ length: 31 }, (_, i) => `<i class="${i === 15 ? "c" : ""}"></i>`).join("")}</div><div class="strip" id="strip">${seq.map((g) => `<div class="it" data-id="${g.id}">${g.cv()}</div>`).join("")}</div></div></div>`;
}
let bc = null;
try { if ("BroadcastChannel" in window) { bc = new BroadcastChannel("noite-de-jogos"); bc.onmessage = (e) => { if (e.data && e.data.t === "spin" && CAR && !S.spinning) runSpin(e.data, false); }; } } catch (e) { bc = null; }

function spin() {
  if (S.spinning) return;
  const P = pool(); if (P.length < 2) return;
  if (!CAR) return spinWheel(P);
  const win = P[Math.floor(Math.random() * P.length)];
  const ev = { t: "spin", pool: P.map((g) => g.id), win: win.id, seed: Math.floor(Math.random() * 1e9), start: Date.now() + 500, dur: reduce ? 500 : 4600 };
  try { bc && bc.postMessage(ev); } catch (e) {}
  runSpin(ev, true);
}
function runSpin(ev, mine) {
  const P = ev.pool.map((id) => GAMES.find((g) => g.id === id)), win = GAMES.find((g) => g.id === ev.win);
  if (S.tab !== "spin") go("spin");
  S.spinning = true; $("#spinBtn").disabled = true; $("#res").classList.remove("on"); vib(15);
  $("#liveTxt") && ($("#liveTxt").textContent = mine ? "Você girou. Todos estão vendo agora." : "Girado em outro aparelho. Você está vendo ao vivo.");
  if (!mine) toast("A roleta foi girada em outro aparelho");
  const seq = seqFor(P, ev.seed, win);
  $("#sp").innerHTML = carouselHTML(seq);
  const car = $("#car"), st = $("#strip"), items = $$(".it", st), W = car.clientWidth, T = seq.length - 5, start = 2;
  const x0 = W / 2 - (start * 190 + 88), x1 = W / 2 - (T * 190 + 88);
  st.style.transform = `translateX(${x0}px)`; items.forEach((e, i) => e.classList.toggle("c", i === start));
  const an = st.animate([{ transform: `translateX(${x0}px)` }, { transform: `translateX(${x1}px)` }], { duration: ev.dur, easing: "cubic-bezier(.12,.7,.08,1)", fill: "both" });
  an.pause();
  const wait = ev.start - Date.now();
  an.currentTime = wait < 0 ? Math.min(-wait, ev.dur) : 0;
  setTimeout(() => an.play(), Math.max(0, wait));
  let last = -1;
  const tick = () => {
    const tx = new DOMMatrix(getComputedStyle(st).transform).m41, idx = Math.round((W / 2 - tx - 88) / 190);
    if (idx !== last && idx >= 0 && idx < items.length) { last = idx; items.forEach((e, i) => e.classList.toggle("c", i === idx)); if (an.playState === "running") vib(6); }
    if (S.spinning) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  an.onfinish = () => { st.style.transform = `translateX(${x1}px)`; an.cancel(); finishSpin(win); };
}
function spinWheel(P) {
  S.spinning = true; $("#spinBtn").disabled = true; $("#res").classList.remove("on"); vib(15);
  const dur = reduce ? 500 : 5000, g = $("#wg"), n = P.length, step = 360 / n, t = Math.floor(Math.random() * n), win = S.wp[t];
  const final = Math.ceil(S.rot / 360) * 360 + 360 * 6 - (t * step + step / 2) + (Math.random() - .5) * step * .5;
  const an = g.animate([{ transform: `rotate(${S.rot}deg)` }, { transform: `rotate(${final}deg)` }], { duration: dur, easing: "cubic-bezier(.12,.6,.1,1)", fill: "forwards" });
  let last = -1;
  const tick = () => {
    const m = new DOMMatrix(getComputedStyle(g).transform), ang = ((Math.atan2(m.m12, m.m11) * 180) / Math.PI + 360) % 360, idx = Math.floor((((360 - ang) % 360)) / step);
    if (idx !== last) { last = idx; vib(6); }
    if (S.spinning) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  S.rot = final;
  an.onfinish = () => { g.style.transform = `rotate(${final}deg)`; an.cancel(); finishSpin(win); };
}
function finishSpin(g) {
  S.spinning = false; S.winner = g; vib([30, 40, 60]);
  if (A) setAccent(g.col);
  $("#spinBtn").disabled = false; $("#spinBtn").textContent = "Girar de novo";
  const r = $("#res");
  r.innerHTML = `<div class="r1"><div class="cover">${g.cv()}</div><div><h3 class="title">${g.n}</h3><p>${g.sub}</p></div></div>
    ${A ? `<div class="kv"><div><b>${g.min === g.max ? g.min : g.min + " a " + g.max}</b><span>jogadores</span></div><div><b>${g.dur} min</b><span>duração</span></div><div><b>${String(g.cx).replace(".", ",")} / 5</b><span>complexidade</span></div></div>` : `<div class="chips k"><span>${g.min} a ${g.max} jogadores</span><span>${g.dur} min</span><span>${g.cx <= 1.5 ? "Leve" : "Médio"}</span></div>`}
    <p class="muted" style="font-size:13px;margin:12px 2px 14px;opacity:.75">Dono: ${g.dono}, ${ABSENT.includes(g.dono) ? "ausente" : "presente"}.</p>
    <div class="row2"><button class="btn pri" data-act="play" data-id="${g.id}">Jogar este</button><button class="btn sec" data-act="spin">Sortear outro</button></div>`;
  r.classList.add("on");
  setTimeout(() => { const v = $("#v-spin"), y = r.offsetTop + r.offsetHeight - v.clientHeight + 24; if (y > v.scrollTop) v.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" }); }, 60);
}

/* ---------- Partida ---------- */
function startGame(id) {
  S.game = GAMES.find((g) => g.id === id); S.partida = 1; S.wins = {}; S.hist = []; S.sel = null;
  if (A) setAccent(S.game.col);
  closeSheet(); renderPlay(); layer("summary", false); layer("play", true);
}
function renderPlay() {
  const g = S.game;
  $("#play").innerHTML = `
    <div class="scroll">
      <header class="hdr"><div><p class="sub">Jogo da noite</p><p class="hello">${g.n}</p></div><button class="chip" data-act="exit">Sair</button></header>
      <p class="muted" style="margin:0 2px 12px;font-size:14px">Partida ${S.partida}. Toque em quem venceu.</p>
      <div class="list">${PRESENT.map((p) => `<button class="who-row ${S.sel === p ? "sel" : ""}" data-act="sel" data-id="${p}" aria-pressed="${S.sel === p}">${av(p, 38)}<span class="nm">${PPL[p].n}</span><span class="w">${S.wins[p] || 0}</span></button>`).join("")}</div>
      ${S.hist.length ? `<p class="hist"><b>Partidas registradas</b><br>${S.hist.map((h, i) => `${i + 1}. ${PPL[h].n} venceu`).join("<br>")}</p>` : `<p class="hist">Nenhuma partida registrada ainda.</p>`}
      <div class="cmd"><button class="btn sec" data-act="dice">Dados</button><button class="btn sec" data-act="end">Encerrar jogo</button></div>
    </div>
    <div class="foot"><button class="btn pri" data-act="reg" ${S.sel ? "" : "disabled"}>${S.sel ? "Registrar vitória de " + PPL[S.sel].n : "Escolha quem venceu"}</button></div>`;
}
const PTS = [10, 7, 5, 3, 2, 1];
function standings() {
  const arr = PRESENT.map((p) => [p, S.wins[p] || 0]).sort((a, b) => b[1] - a[1] || PPL[a[0]].n.localeCompare(PPL[b[0]].n));
  const out = []; let i = 0;
  while (i < arr.length) {
    let j = i; while (j + 1 < arr.length && arr[j + 1][1] === arr[i][1]) j++;
    const k = j - i + 1, pts = Math.round((PTS.slice(i, j + 1).reduce((s, x) => s + x, 0) / k) * 10) / 10;
    for (let x = i; x <= j; x++) out.push({ id: arr[x][0], w: arr[x][1], pos: i + 1, pts, tie: k > 1 });
    i = j + 1;
  }
  return out;
}
function renderSummary() {
  const st = standings();
  $("#summary").innerHTML = `
    <div class="scroll">
      <header class="hdr"><div><p class="sub">Resumo do jogo</p><p class="hello">${S.game.n}</p></div></header>
      <p class="muted" style="margin:0 2px 14px;font-size:14px">${S.hist.length} ${S.hist.length === 1 ? "partida jogada" : "partidas jogadas"}. A colocação final vale pontos no ranking da noite.</p>
      <div class="list">${st.map((r) => `<div class="row ${r.pos === 1 ? "first" : ""}"><span class="pos">${r.pos}</span>${av(r.id, 34)}<span class="nm">${PPL[r.id].n}${r.tie ? ' <span class="muted" style="font-weight:500;font-size:12.5px">empate</span>' : ""}</span><span class="muted" style="font-size:13px">${r.w} ${r.w === 1 ? "vitória" : "vitórias"}</span><span class="pt">+${String(r.pts).replace(".", ",")}</span></div>`).join("")}</div>
      <p class="hist">Os 5 participantes confirmam o resultado antes de ele valer para o ranking.</p>
    </div>
    <div class="foot"><button class="btn pri" data-act="confirm">Confirmar resultado</button><button class="btn sec" data-act="back">Voltar à partida</button></div>`;
}

/* ---------- Dados ---------- */
const D = { sides: 20, qty: 2, busy: false };
function openDice() {
  openSheet(`
    <h3 class="title t-m" style="margin-bottom:12px">Dados</h3>
    <div class="dice-pick" id="dp">${[4, 6, 8, 10, 12, 20, 100].map((s) => `<button class="chip ${D.sides === s ? "on" : ""}" data-act="dside" data-id="${s}">d${s}</button>`).join("")}</div>
    <div class="qty"><button data-act="dq" data-id="-1" aria-label="Menos um dado">−</button><b id="dqn">${D.qty}</b><button data-act="dq" data-id="1" aria-label="Mais um dado">+</button><span class="muted">${"dados"}</span></div>
    <div class="dice-out" id="dout" aria-live="polite"></div>
    <div class="total" id="dtot"></div>
    <button class="btn pri" data-act="droll">Rolar</button>`);
  $("#dout").innerHTML = `<span class="muted" style="align-self:center">Toque em Rolar</span>`;
}
function roll() {
  if (D.busy) return; D.busy = true;
  const out = $("#dout"), tot = $("#dtot"); tot.textContent = "";
  out.innerHTML = Array.from({ length: D.qty }, () => `<div class="die roll">?</div>`).join("");
  const els = $$(".die", out), t0 = performance.now(), final = els.map(() => 1 + Math.floor(Math.random() * D.sides));
  vib([20, 30, 20]);
  const iv = setInterval(() => {
    els.forEach((e) => (e.textContent = 1 + Math.floor(Math.random() * D.sides)));
    if (performance.now() - t0 > (reduce ? 80 : 900)) {
      clearInterval(iv);
      els.forEach((e, i) => { e.classList.remove("roll"); e.textContent = final[i]; if (D.sides === 20 && final[i] === 20) e.classList.add("crit"); if (D.sides === 20 && final[i] === 1) e.classList.add("fail"); });
      const sum = final.reduce((a, b) => a + b, 0);
      tot.textContent = D.sides === 20 && final.includes(20) ? "20 natural!" : D.sides === 20 && final.includes(1) ? "Falha crítica" : D.qty > 1 ? "Total: " + sum : "";
      if (final.includes(20) && D.sides === 20) vib([40, 40, 80]);
      D.busy = false;
    }
  }, 70);
}

/* ---------- Ranking ---------- */
function renderRank() {
  const L = RANK[S.rank], seg = (k, l) => `<button class="${S.rank === k ? "on" : ""}" data-act="rk" data-id="${k}" aria-pressed="${S.rank === k}">${l}</button>`;
  const pod = !A ? (() => {
    const [a, b, c] = L, h = [92, 124, 80], o = [b, a, c], col = ["var(--mint)", "var(--sun)", "var(--tomato)"], n = ["2", "1", "3"];
    return `<div class="podium">${o.map(([id, pt], i) => `<div class="c">${av(id, i === 1 ? 52 : 44)}<div class="bar" style="background:${col[i]};height:${h[i]}px;${i === 2 ? "color:#fff" : ""}">${n[i]}<small>${pt} pts</small></div><span class="nmx">${PPL[id].n}</span></div>`).join("")}</div>`;
  })() : "";
  const rows = (A ? L : L.slice(3)).map(([id, pt, d], i) => rankRow(id, pt, d, A ? i : i + 3)).join("");
  $("#v-rank").innerHTML = `
    <header class="hdr"><div><p class="hello">Placar</p><p class="sub">${S.rank === "noite" ? "Noite de 12/12" : S.rank === "mes" ? "Dezembro de 2026" : "Temporada 2026"}</p></div></header>
    <div class="seg" role="group">${seg("noite", "Noite")}${seg("mes", "Mês")}${seg("ano", "Ano")}</div>
    ${pod}<div class="list">${rows}</div>
    <p class="hist">O ranking usa a colocação final de cada jogo da noite. Empates dividem os pontos.</p>`;
}

/* ---------- Perfil ---------- */
function renderProfile() {
  const slots = ["ano", "trinca", "fogo", "dez"].map((id) => `<button class="slot" data-act="medal" data-id="${id}" aria-label="${ach(id).n}">${M(ach(id), 100)}</button>`).join("");
  $("#v-profile").innerHTML = `
    <div class="me"><div class="avwrap"><span class="av big" style="background:${A ? "#3DD6C0" : "#FFC72C"}">B</span><span class="lvl">12</span></div>
      <div><h1 class="title t-l ${A ? "" : "sh"}" style="color:var(--tx)">Bruno</h1><span class="tagx">Rei do Catan</span></div></div>
    <p class="muted" style="font-size:14px;margin:6px 2px 0">@brunodados</p>
    <div class="xp"><div class="bar"><i></i></div><small><span>2.840 de 3.500 XP</span><span>Nível 13 em 660 XP</span></small></div>
    <div class="stats"><div><b>84</b><span>partidas</span></div><div><b>31</b><span>vitórias</span></div><div><b>37%</b><span>aproveitamento</span></div></div>
    <div class="sec-h"><h2>Vitrine</h2><button data-act="allach">Ver todas (${ACH.filter((a) => a.own).length} de 36)</button></div>
    <div class="slots">${slots}</div>
    <div class="sec-h"><h2>Jogo favorito</h2></div>
    <div class="fav card"><div class="cover">${GAMES[0].cv()}</div><div><b class="title" style="font-size:28px">Catan</b><span>22 partidas, 9 vitórias</span></div></div>
    ${C ? `<div class="sec-h"><h2>Cor do tema</h2></div><div class="chips" id="cores">${["feltro", "vinho", "noite"].map((k) => `<button class="chip ${document.documentElement.dataset.cor === k ? "on" : ""}" data-act="cor" data-id="${k}" aria-pressed="${document.documentElement.dataset.cor === k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div>` : ""}
    <div style="margin-top:18px"><button class="btn sec" data-act="demo">Ver desbloqueio de conquista lendária</button></div>
    <p class="hist" style="text-align:center"><a class="pro" style="color:var(--tx2)" href="index.html">Ver as outras direções</a></p>`;
}
function allAch() {
  openSheet(`<h3 class="title t-m" style="margin-bottom:12px">Conquistas</h3><div class="agrid">${ACH.map((a) => `<button class="acell ${a.own ? "" : "lock"}" data-act="medal" data-id="${a.id}">${M(a, 64, !a.own)}<span>${a.n}</span><small>${a.own ? RARN[a.r] : a.prog ? a.prog[0] + " de " + a.prog[1] : RARN[a.r]}</small></button>`).join("")}</div>`);
}
function openMedal(id) {
  const a = ach(id);
  openSheet(`
    <div id="tl" class="m3dwrap"></div>
    <h3 class="title t-m" style="text-align:center;margin:12px 0 6px">${a.n}</h3>
    <p style="text-align:center;font-size:15px">${a.d}</p>
    <p class="muted" style="text-align:center;font-size:13.5px;margin-top:10px"><b style="color:var(--tx)">${RARN[a.r]}.</b> ${a.pct}</p>
    ${a.own ? (a.by.length ? `<div class="appr" style="display:flex;gap:10px;justify-content:center;align-items:center;margin-top:12px;font-size:13px"><span class="stack">${a.by.map((p) => av(p, 26)).join("")}</span><span class="muted">Aprovada por ${a.by.map((p) => PPL[p].n).join(", ").replace(/, ([^,]*)$/, " e $1")}</span></div>` : `<p class="muted" style="text-align:center;font-size:13px;margin-top:8px">Concedida automaticamente pelo sistema.</p>`)
      : a.prog ? `<div class="xp" style="margin:14px 0 0"><div class="bar"><i style="width:${(a.prog[0] / a.prog[1]) * 100}%"></i></div><small><span>${a.prog[0]} de ${a.prog[1]}</span><span>Faltam ${a.prog[1] - a.prog[0]}</span></small></div>` : `<p class="muted" style="text-align:center;font-size:13px;margin-top:8px">Precisa da aprovação dos jogadores presentes.</p>`}
    <p class="hint" style="text-align:center">Arraste a medalha para girar.</p>`);
  stage3D($("#tl"), a, 230, !a.own);
}
let m3 = null;
function kill3D() { if (m3) { m3.dispose(); m3 = null; } }
const SHAPE = { common: "circle", rare: "shield", epic: "hex", legend: "burst" };
function stage3D(el, a, size, locked) {
  kill3D();
  const fallback = () => { el.className = "tilt"; el.innerHTML = `<div class="in">${M(a, size, locked)}<div class="glare"></div></div>`; bindTilt(el); };
  if (locked || !window.Medal3D) return fallback();
  el.style.height = size + "px";
  const svg = A ? medal(a.ic, a.r, 1024) : sticker(a.ic, a.r, 1024, false, 0);
  m3 = window.Medal3D.mount(el, { svg, shape: A ? "hex" : SHAPE[a.r], rarity: a.r, style: A ? "metal" : "sticker", size });
  if (!m3) { el.style.height = ""; fallback(); }
}
function bindTilt(el) {
  if (!el) return;
  const inn = $(".in", el), gl = $(".glare", el);
  const mv = (e) => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    inn.style.transform = `rotateY(${(x - .5) * 34}deg) rotateX(${-(y - .5) * 34}deg) scale(1.04)`;
    gl.style.opacity = ".9"; gl.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%,rgba(255,255,255,.95),transparent 55%)`; };
  const rs = () => { inn.style.transform = ""; gl.style.opacity = "0"; };
  el.addEventListener("pointermove", mv); el.addEventListener("pointerdown", mv); el.addEventListener("pointerleave", rs); el.addEventListener("pointerup", rs);
}

/* ---------- Desbloqueio ---------- */
function showUnlock(id) {
  const a = ach(id);
  const confetti = !A ? (() => {
    const c = ["#FFC72C", "#6EE0B0", "#fff", "#FF5238", "#FF8FB8", "#8FB4FF"]; let s0 = 11; const r = () => ((s0 = (s0 * 16807) % 2147483647) / 2147483647); let h = "";
    const shape = (z, col, t) => t === 0 ? `width:${z}px;height:${z * .5}px;background:${col};border-radius:2px` : t === 1 ? `width:${z * .8}px;height:${z * .8}px;background:${col};border-radius:50%` : `width:${z * .7}px;height:${z * .7}px;background:${col};clip-path:polygon(50% 0,100% 100%,0 100%)`;
    for (let i = 0; i < 28; i++) { const ang = (i / 28) * Math.PI * 2 + r() * .3, d = 110 + r() * 150, z = 9 + r() * 10, col = c[Math.floor(r() * c.length)];
      h += `<i class="bu" style="${shape(z, col, i % 3)};--bx:${Math.cos(ang) * d}px;--by:${Math.sin(ang) * d - 30}px;--rot:${Math.round(r() * 720)}deg"></i>`; }
    for (let i = 0; i < 44; i++) { const z = 8 + r() * 10, col = c[Math.floor(r() * c.length)];
      h += `<i class="fa" style="${shape(z, col, i % 3)};left:${(r() * 100).toFixed(1)}%;--dx:${Math.round((r() - .5) * 90)}px;--rot:${Math.round(360 + r() * 700)}deg;animation-duration:${(3.4 + r() * 3).toFixed(2)}s;animation-delay:-${(r() * 6).toFixed(2)}s"></i>`; }
    return `<div class="conf" aria-hidden="true">${h}</div>`; })() : "";
  const big = a.r === "legend" ? 250 : 210;
  const info = `<p class="small">Conquista desbloqueada</p><h2 class="title">${a.n}</h2><p>${a.d}</p>
    <div class="meta"><span class="gem"></span><span><b>${RARN[a.r]}.</b> ${a.pct}</span></div>
    <div class="appr">${a.by.length ? `<span class="stack">${a.by.map((p) => av(p, 26)).join("")}</span><span>Aprovada por ${a.by.map((p) => PPL[p].n).join(", ").replace(/, ([^,]*)$/, " e $1")}</span>` : `<span>Concedida automaticamente pelo sistema.</span>`}</div>`;
  $("#unlock").innerHTML = `<div class="rays"></div>${confetti}
    <div class="scroll"><div id="ut" class="m3dwrap"></div>
    ${A ? info : `<div class="card">${info}</div>`}<p class="hint">Arraste a medalha para girar.</p></div>
    <div class="foot"><button class="btn pri" data-act="uprof">Ver no perfil</button><button class="btn sec" data-act="ushare">Compartilhar</button></div>`;
  $("#toast").classList.remove("on"); if (A) setAccent(); layer("unlock", true); stage3D($("#ut"), a, big, false); vib(a.r === "legend" ? [60, 40, 60, 40, 120] : [40, 30, 40]);
}

/* ---------- Folha e eventos ---------- */
function openSheet(html) { $("#sheet").innerHTML = `<div class="grab"></div>${html}`; $("#scrim").classList.add("on"); $("#sheet").classList.add("on"); $("#sheet").scrollTop = 0; }
function closeSheet() { kill3D(); $("#scrim").classList.remove("on"); $("#sheet").classList.remove("on"); }
$("#scrim").addEventListener("click", closeSheet);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

app.addEventListener("click", (e) => {
  const t = e.target.closest("[data-go],[data-act]"); if (!t) return;
  if (t.dataset.go) { closeSheet(); layer("play", false); layer("summary", false); layer("unlock", false); return go(t.dataset.go); }
  const id = t.dataset.id;
  switch (t.dataset.act) {
    case "rsvp": S.rsvp = !S.rsvp; renderHome(); toast(S.rsvp ? "Presença confirmada para sábado" : "Presença removida"); break;
    case "gf": S.gf = id; renderGames(); break;
    case "game": openGame(id); break;
    case "flt": S.f[id] = !S.f[id]; $$("[data-act=flt]").forEach((b) => { b.classList.toggle("on", S.f[b.dataset.id]); b.setAttribute("aria-pressed", S.f[b.dataset.id]); }); $("#spinBtn").textContent = "Girar"; drawSpinner(); if (A) setAccent(); break;
    case "spin": spin(); break;
    case "play": startGame(id); break;
    case "sel": S.sel = id; renderPlay(); break;
    case "reg": { const p = S.sel; S.wins[p] = (S.wins[p] || 0) + 1; S.hist.push(p); S.partida++; S.sel = null; renderPlay(); toast(`Partida ${S.hist.length} registrada: ${PPL[p].n} venceu`); vib(25); break; }
    case "exit": layer("play", false); break;
    case "end": if (!S.hist.length) return toast("Registre ao menos uma partida antes de encerrar"); renderSummary(); layer("summary", true); break;
    case "back": layer("summary", false); break;
    case "confirm": layer("summary", false); layer("play", false); toast("Resultado confirmado"); setTimeout(() => showUnlock("revanche"), 500); break;
    case "dice": openDice(); break;
    case "dside": D.sides = +id; $$("#dp .chip").forEach((c) => c.classList.toggle("on", +c.dataset.id === D.sides)); break;
    case "dq": D.qty = Math.min(6, Math.max(1, D.qty + +id)); $("#dqn").textContent = D.qty; break;
    case "droll": roll(); break;
    case "rk": S.rank = id; renderRank(); break;
    case "medal": openMedal(id); break;
    case "allach": allAch(); break;
    case "demo": showUnlock("ano"); break;
    case "cor": document.documentElement.dataset.cor = id; try { localStorage.setItem("nj-cor", id); } catch (e) {} renderProfile(); break;
    case "uprof": layer("unlock", false); go("profile"); break;
    case "ushare": toast("Imagem do resultado pronta para compartilhar"); break;
  }
});

const h0 = location.hash.slice(1);
go(/^(home|games|spin|rank|profile)$/.test(h0) ? h0 : "home");
})();
