/* Protótipo clicável. Dados de exemplo, sem servidor. */
(() => {
try { const qt = new URLSearchParams(location.search).get("tema"); let tt = null; try { tt = localStorage.getItem("nj-tema"); } catch (e) {} const t = qt || tt;
  const q = new URLSearchParams(location.search).get("cor"); let st = null; try { st = localStorage.getItem("nj-cor"); } catch (e) {} document.documentElement.dataset.cor = q || st || "noite";
  /* Antes: ?cor= gravava em nj-cor mesmo com ?tema=retro ou ?tema=opala, onde a cor não tem efeito nenhum.
     Ao voltar para o Papel depois, a pessoa via uma cor que nunca escolheu ali. Depois: só grava se o tema
     resultante for o Papel (a cor só existe nesse estilo). */
  if (q && !["retro", "opala"].includes(t)) { try { localStorage.setItem("nj-cor", q); } catch (e) {} }
  { const qa = new URLSearchParams(location.search).get("arte"); let sa = null; try { sa = localStorage.getItem("nj-arte"); } catch (e) {} if ((qa || sa) === "orig" || (qa || sa) === "original") document.documentElement.dataset.arte = "orig"; }
  if (["retro", "opala"].includes(t)) document.documentElement.dataset.tema = t;
} catch (e) {}
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const vib = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const WDS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"], WD = WDS.map((x) => x.toLowerCase());
const MO = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const pd = (t) => { const [y, m, d] = t.split("-").map(Number); return new Date(y, m - 1, d); };
const isoD = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const hT = (t) => { const [h, m] = t.split(":"); return m === "00" ? `${+h}h` : `${+h}h${m}`; };
const hm = () => { const d = new Date(); return String(d.getHours()).padStart(2, "0") + "h" + String(d.getMinutes()).padStart(2, "0"); };
const list = (a) => a.join(", ").replace(/, ([^,]*)$/, " e $1");

/* ---------- Dados de exemplo ---------- */
const PPL = {
  ana: { n: "Ana", l: "A", c: "#8FB4FF", foto: null },
  bruno: { n: "Bruno", l: "B", c: "#FFC72C", foto: null },
  carla: { n: "Carla", l: "C", c: "#6EE0B0", foto: null },
  diego: { n: "Diego", l: "D", c: "#FF8FB8", foto: null },
  eva: { n: "Eva", l: "E", c: "#FF5238", foto: null },
  fabio: { n: "Fábio", l: "F", c: "#B9A4FF", foto: null },
  gabi: { n: "Gabi", l: "G", c: "#9FE870", foto: null },
};
/* Avatar: foto enviada pela pessoa; sem foto, cai nas iniciais sobre a cor dela (como antes do mascote). */
const av = (id, s = 40) => PPL[id].foto
  ? `<span class="av" style="width:${s}px;height:${s}px"><img src="${PPL[id].foto}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit"></span>`
  : `<span class="av" style="width:${s}px;height:${s}px;background:${PPL[id].c};font-size:${Math.round(s * 0.46)}px">${PPL[id].l}</span>`;
/* presença: pend = sem resposta, vai = confirmou, nao = não vai */
const MEMBERS = ["ana", "bruno", "carla", "diego", "eva", "fabio", "gabi"];
const S = {
  tab: "home", gf: "todos", q: "", game: null, partida: 1, wins: {}, hist: [], sel: null, rank: "mes", rot: 0, spinning: false, winner: null, night: [],
  open: false, players: [], queue: [], played: [], draw: [], pick: [], rev: "vol", auto: true, carry: null,
  ev: { date: "2026-12-19", time: "20:30", place: "Casa da Carla", address: "Rua das Acácias 112", map: "", notes: "", host: "carla", dlDate: "2026-12-18", dlTime: "19:00", rem1: 2, rem1h: "19:00", rem2: 2, cancelled: false, updated: "" },
  prevEv: { date: "2026-12-05", time: "20:00", place: "Casa da Ana", address: "Rua das Flores 80", map: "", notes: "Estacionar na rua de cima", host: "ana", dlDate: "2026-12-04", dlTime: "19:00", rem1: 2, rem1h: "19:00", rem2: 2 },
  m: {
    ana: { st: "vai", conf: "ontem, 19h42" },
    carla: { st: "vai", conf: "ontem, 21h05" },
    diego: { st: "vai", conf: "hoje, 08h12" },
    eva: { st: "vai", conf: "hoje, 10h30" },
    bruno: { st: "pend", admin: true },
    fabio: { st: "pend" },
    gabi: { st: "nao", conf: "hoje, 09h01" },
  },
  F: { players: null, dur: 0, diff: [], cat: [], owner: false, queue: false },
};
const DEMO = new URLSearchParams(location.search).get("demo") === "noite";
const DEMO_M = { ana: { st: "vai", conf: "ontem, 19h42" }, carla: { st: "vai", conf: "ontem, 21h05" }, diego: { st: "vai", conf: "hoje, 08h12" }, eva: { st: "vai", conf: "hoje, 10h30" }, bruno: { st: "pend", admin: true }, fabio: { st: "pend" }, gabi: { st: "nao", conf: "hoje, 09h01" } };
const DEMO_EV = S.ev, DEMO_PREV = S.prevEv;
S.m = DEMO ? DEMO_M : Object.fromEntries(MEMBERS.map((id) => [id, id === "bruno" ? { st: "pend", admin: true } : { st: "pend" }]));
S.ev = DEMO ? DEMO_EV : null; S.prevEv = DEMO ? DEMO_PREV : null;
S.places = DEMO ? [{ name: "Casa da Carla", address: "Rua das Acácias 112", map: "", host: "carla" }, { name: "Casa da Ana", address: "Rua das Flores 80", map: "", host: "ana" }, { name: "Casa do Diego", address: "Av. das Flores 45", map: "", host: "diego" }] : [];
const GNK = "nj-grupo", GN_PAD = "Noite de Jogos";
const gname = () => { try { return (localStorage.getItem(GNK) || "").trim() || GN_PAD; } catch (e) { return GN_PAD; } };
const gsub = () => `${gname().replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c]))}, temporada ${new Date().getFullYear()}`;
const VWK = "nj-vw";
S.vw = (() => { try { return { spin: "carrossel", games: "grade", ...JSON.parse(localStorage.getItem(VWK) || "{}") }; } catch (e) { return { spin: "carrossel", games: "grade" }; } })();
(() => { const q = new URLSearchParams(location.search), a = q.get("sorteio"), b = q.get("jogos_ver"); if (a === "estante" || a === "carrossel") S.vw.spin = a; if (b === "estante" || b === "grade") S.vw.games = b; })();
S.mesaIds = [];
const saveVw = () => { try { localStorage.setItem(VWK, JSON.stringify(S.vw)); } catch (e) {} };
const HAS3D = () => !!window.Shelf3D;
let shJ = null, shS = null;
const killSpinShelf = () => { if (shS) { shS.dispose(); shS = null; } };
const killShelves = () => { if (shJ) { shJ.dispose(); shJ = null; } killSpinShelf(); };
const gShelf = (g) => ({ id: g.id, n: g.n, col: g.col, cover: g.cv });
const EV = () => S.ev;
const evDate = () => pd(EV().date);
const deadlineTxt = () => `${WD[pd(EV().dlDate).getDay()]}, ${hT(EV().dlTime)}`;
function minusHours(date, time, h) { const [hh, mm] = time.split(":").map(Number), d = pd(date); d.setHours(hh - h, mm); return { wd: WD[d.getDay()], t: `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}` }; }
function remindersTxt() {
  const e = EV(), out = [];
  if (e.rem1 > 0) { const d = evDate(); d.setDate(d.getDate() - e.rem1); out.push(`${WD[d.getDay()]} às ${hT(e.rem1h)} para quem não respondeu`); }
  if (e.rem2 > 0) { const m = minusHours(e.date, e.time, e.rem2); out.push(`${m.wd} às ${hT(m.t)} para quem vai`); }
  return out.length ? out.join(" e ") : "";
}
const hostId = () => EV().host;
const present = () => MEMBERS.filter((id) => S.m[id].st === "vai");
const going = present;
const pending = () => MEMBERS.filter((id) => S.m[id].st === "pend");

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
  { id: "terraforming", n: "Terraforming Mars", sub: "Construir um império em Marte", min: 1, max: 5, dur: 120, cx: 3.2, tipo: "Estratégia", dono: "Eva", col: "#D9653B", cv: () => coverAbstract(41, ["#3A1A12", "#D9653B", "#F2A65A", "#8C3B2B"]),
    rules: ["Cada jogador comanda uma corporação e eleva temperatura, oxigênio e oceanos.", "Jogue cartas de projeto e produza recursos a cada geração.", "Quando Marte estiver terraformado, vence quem tiver mais pontos."] },
];
(() => {
  const n = +(new URLSearchParams(location.search).get("jogos") || 0);
  const pal = [["#1E3A8A", "#F59E0B", "#38BDF8", "#E5E7EB"], ["#3B1F4A", "#E5706A", "#F2C14E", "#5AC8A8"], ["#12343B", "#46B7B1", "#F4F1DE", "#E07A5F"], ["#8B5E34", "#D9A15B", "#B97C3F", "#F2D49B"], ["#3A1A12", "#D9653B", "#F2A65A", "#8C3B2B"]];
  const tipos = ["Estratégia", "Cartas", "Narrativa", "Peças", "Palavras", "Destreza", "Abstrato"], donos = ["Ana", "Bruno", "Carla", "Diego", "Eva"];
  for (let i = GAMES.length; i < n; i++) { const mn = 2 + (i % 3), pl = pal[i % pal.length];
    GAMES.push({ id: "x" + i, n: "Jogo " + (i + 1), sub: "Jogo de exemplo " + (i + 1), min: mn, max: mn + 2 + (i % 4), dur: [15, 20, 30, 45, 60, 90, 120][i % 7], cx: [1.0, 1.4, 1.9, 2.3, 3.0][i % 5], tipo: tipos[i % tipos.length], dono: donos[i % donos.length], col: pl[1], cv: () => coverAbstract(100 + i, pl), rules: ["Regras de exemplo."] }); }
})();
const levelOf = (g) => (g.cx <= 1.5 ? "leve" : g.cx <= 2.5 ? "media" : "pesada");
const LV = { leve: "Leve", media: "Média", pesada: "Pesada" };
const catOf = (g) => ({ Estratégia: "tabuleiro", Peças: "tabuleiro", Abstrato: "tabuleiro", Cartas: "cartas", Narrativa: "festa", Palavras: "festa", Destreza: "destreza" }[g.tipo]);
const CT = { tabuleiro: "Tabuleiro", cartas: "Cartas", festa: "Festa", destreza: "Destreza" };
const ownerHere = (g) => present().some((id) => PPL[id].n === g.dono);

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
const M = (a, size, locked = false, rot = 0) => sticker(a.ic, a.r, size, locked, rot);

const ICO = {
  home: '<path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
  games: '<rect x="4" y="6" width="9" height="14" rx="1.5"/><path d="M16 5.2l4 .9-2.6 13.7-3.6-.8"/><path d="M7 10h3"/>',
  night: '<path d="M6 20V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15M3.5 20h17"/><circle cx="14.6" cy="12.4" r=".9" fill="currentColor"/>',
  rank: '<path d="M4 20V13h4.5v7M9.8 20V6h4.4v14M15.5 20V10H20v10"/>',
  profile: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  filter: '<path d="M4 7h16M7 12h10M10 17h4"/>',
};
const TEMAS = [["papel", "Papel"], ["retro", "Retrô"], ["opala", "Opala"]];
const TEMA_COR = { papel: "#243059", retro: "#1A1410", opala: "#2D2A63" };
const shelfPal = () => (document.documentElement.dataset.tema === "opala" ? { wood: "#7467BF", woodS: "rgba(20,10,60,", back: "#3B3579", table: "#4B4094", felt: 0x9A86E0, fill: 0xFFD6C4 } : null);
const RETRO = () => document.documentElement.dataset.tema === "retro";
const PIXART = () => RETRO() && document.documentElement.dataset.arte !== "orig";
const icone = (k, extra) => (RETRO() && window.__pxIcon && window.__pxIcon(k, extra)) || `<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
const sfx = (n) => { try { window.__sfx && window.__sfx[n](); } catch (e) {} };
const TABS = [["home", "Início"], ["games", "Jogos"], ["night", "Noite"], ["rank", "Placar"], ["profile", "Perfil"]];
const VIEWS = ["home", "games", "night", "spin", "rank", "profile", "config"];
const app = $("#app");

app.innerHTML = `
  <div class="bgfx"></div>
  <div class="stage" id="stage">${VIEWS.map((k) => `<section class="view" id="v-${k}" aria-label="${k}"></section>`).join("")}<div class="spinfoot" id="spinFoot" aria-hidden="true"></div></div>
  <nav class="nav" id="nav" aria-label="Navegação principal"></nav>
  <section class="layer" id="play"></section>
  <section class="layer" id="summary"></section>
  <section class="layer unlock" id="unlock"></section>
  <section class="layer login" id="login" aria-label="Entrar"></section>
  <div class="scrim" id="scrim"></div>
  <div class="sheet" id="sheet" role="dialog" aria-modal="true"></div>
  <div class="toast" id="toast" role="status"></div>`;

let toastT;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2300); }

/* ---------- Navegação ---------- */
const RENDER = { home: () => renderHome(), games: () => renderGames(), night: () => renderNight(), spin: () => renderSpin(), rank: () => renderRank(), profile: () => renderProfile(), config: () => renderConfig() };
function buildNav() { $("#nav").innerHTML = TABS.map(([k, l]) => `<button data-go="${k}" aria-label="${l}">${icone(k)}<span class="lb">${l}</span></button>`).join(""); markNav(S.tab || "home"); }
function markNav(tab) {
  const navTab = tab === "spin" ? "night" : tab === "config" ? "home" : tab;
  $$("#nav button").forEach((b) => { const on = b.dataset.go === navTab; b.classList.toggle("on", on); on ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); });
}
function go(tab) {
  killShelves();
  if (tab === "spin" && !S.ev) tab = "night";
  if (!RENDER[tab]) tab = "home";
  S.tab = tab; $("#toast").classList.remove("on");
  $$(".view").forEach((v) => v.classList.toggle("on", v.id === "v-" + tab));
  $("#spinFoot").classList.toggle("on", tab === "spin");
  markNav(tab);
  RENDER[tab]();
  $("#v-" + tab).scrollTop = 0;
  history.replaceState(null, "", "#" + tab);
}
const layer = (id, on) => { if (!on && id === "unlock") kill3D(); $("#" + id).classList.toggle("on", on); };

/* ---------- Presença ---------- */
function setStatus(id, st) { const m = S.m[id]; m.st = st; if (st === "pend") delete m.conf; else m.conf = `hoje, ${hm()}`; }
function setMine(st) {
  setStatus("bruno", st);
  toast(st === "vai" ? "Presença confirmada para sábado" : st === "nao" ? "Você avisou que não vai" : "Confirmação desfeita");
}
const stText = (id) => { const m = S.m[id]; return m.st === "vai" ? `Confirmou ${m.conf}` : m.st === "nao" ? `Não vai, avisou ${m.conf}` : "Sem resposta"; };
const pill = (st) => `<span class="pill ${st}">${{ vai: "Vai", pend: "Pendente", nao: "Não vai" }[st]}</span>`;
const canManage = () => true; /* no protótipo, Bruno é admin */

/* ---------- Início ---------- */
const SCISSORS = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="6.5" r="3"/><circle cx="6" cy="17.5" r="3"/><path d="M8.6 8 20 17M8.6 16 20 7"/></svg>';
function zigzag() { let pts = "", up = true; for (let x = 0; x <= 100; x += 4) { pts += `${x},${up ? 2 : 11} `; up = !up; } return `<svg class="zz" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,0 100,0 ${pts.trim().split(" ").reverse().join(" ")}" fill="var(--panel)"/><polyline points="${pts.trim()}" fill="none" stroke="#12131F" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`; }
const TICKET_ICON = '<svg viewBox="0 0 64 40" width="64" height="40" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6h52a2 2 0 0 1 2 2v7a5 5 0 0 0 0 10v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a5 5 0 0 0 0-10V8a2 2 0 0 1 2-2Z" stroke-dasharray="4 5"/><path d="M42 8v24" stroke-dasharray="2 4"/></svg>';
function emptyNight(where) {
  return `<article class="emptyt"><div class="ei">${TICKET_ICON}</div><h2 class="title t-m">Nenhuma noite marcada</h2>
    <p>${where === "night" ? "A sala da noite abre quando houver uma noite marcada." : "Quando o anfitrião marcar a próxima noite, o ticket aparece aqui para você rasgar e confirmar presença."}</p>
    ${canManage() ? `<button class="btn pri" data-act="newnight">Marcar a próxima noite</button><p class="small">Só o anfitrião e os admins marcam noites.</p>` : ""}</article>`;
}
function homeTail() {
  const top = RANK.mes.slice(0, 3).map(([id, pt, d], i) => rankRow(id, pt, d, i)).join("");
  return `<div class="sec-h"><h2>Placar de dezembro</h2><button data-go="rank">Ver tudo</button></div>
    <div class="list">${top}</div>
    <div class="sec-h"><h2>Agora há pouco</h2></div>
    <button class="feed card" data-act="medal" data-id="emalta"><span style="flex:none;display:flex">${M(ach("emalta"), 44)}</span><div><b>Ana desbloqueou Em Alta</b><span class="s">há 12 minutos, 3 vitórias seguidas no UNO</span></div></button>`;
}
/* gancho para o mockup do novo início (inicio-novo.html); no app normal não faz nada */
function homeHook() { if (window.__homeNovo) window.__homeNovo(window.__app); }
function renderHomeEmpty() {
  $("#v-home").innerHTML = `
    <header class="hdr"><div><p class="hello">Olá,<br>Bruno</p><p class="sub">${gsub()}</p></div><button data-go="profile" aria-label="Meu perfil">${av("bruno", 48)}</button></header>
    ${emptyNight("home")}
    ${homeTail()}`;
  homeHook();
}
function renderHome() {
  if (!S.ev) return renderHomeEmpty();
  const g = going(), pend = pending().map((id) => (id === "bruno" ? "você" : PPL[id].n));
  const mine = S.m.bruno.st;
  const who = `<div class="stack">${g.length ? g.slice(0, 5).map((p) => av(p, 38)).join("") : [0, 1, 2].map(() => `<span class="av ghost" style="width:38px;height:38px;font-size:15px">?</span>`).join("")}${g.length > 5 ? `<span class="av ghost" style="width:38px;height:38px;font-size:15px">+${g.length - 5}</span>` : ""}</div><small><b>${g.length} de 7 vão</b><br>${pend.length > 3 ? `${pend.length} ainda sem resposta` : pend.length ? `sem resposta: ${list(pend)}` : "todos responderam"}<br>confirmar até ${deadlineTxt()}</small>`;
  const e = EV(), ed = evDate(), canc = e.cancelled;
  const when = `<div class="when"><div class="bignum">${ed.getDate()}</div><div><b>${WDS[ed.getDay()]}</b><span>${MO[ed.getMonth()]}, ${hT(e.time)}</span></div></div><p class="where"><b>${e.place}</b>${e.address ? ", " + e.address : ""}</p>${e.notes ? `<p class="aviso"><b>Aviso:</b> ${e.notes}</p>` : ""}`;
  const top = RANK.mes.slice(0, 3).map(([id, pt, d], i) => rankRow(id, pt, d, i)).join("");
  let card;
  const torn = mine === "vai", fx = S.fx; S.fx = null;
  const stamp = canc ? `<div class="stamp no">CANCELADA</div>` : torn ? `<div class="stamp ok">VOU</div>` : mine === "nao" ? `<div class="stamp no">NÃO VOU</div>` : "";
  const lbl = mine === "nao" ? "Mudar de ideia" : "Arraste";
  card = `<article class="tkt ${torn ? "torn" : ""} ${mine === "nao" || canc ? "dim" : ""} ${canc ? "torn canc" : ""}" id="tkt">
    <div class="tmain">${when}<div class="who">${who}</div>${stamp}${zigzag()}</div>
    ${torn || canc ? "" : (() => { const piece = `<div class="perf2"></div><div class="stub2"><p>${mine === "nao" ? "Mudou de ideia? Rasgue aqui." : "Rasgue o ticket para confirmar presença"}</p><div class="chev" aria-hidden="true"><i></i><i></i><i></i></div><div class="bc" aria-hidden="true"><span>Nº ${String(evDate().getDate()).padStart(4, "0")}</span><i></i></div></div>`;
      return `<div class="stubwrap ${fx === "stubin" ? "stubin" : ""}" id="tkStub"><div class="sp ghost" aria-hidden="true">${piece}</div><div class="spall">${Array.from({ length: 18 }, () => `<div class="sp s" aria-hidden="true">${piece}</div>`).join("")}<div class="sp r" aria-hidden="true">${piece}</div></div><i class="notch nl"></i><i class="notch nr"></i><button class="tkH" id="tkH" aria-label="${mine === "nao" ? "Mudar de ideia e confirmar presença" : "Confirmar presença"}: arraste para rasgar o ticket, ou toque">${SCISSORS}<span>${lbl}</span></button></div>`; })()}
  </article>
  ${canc ? `<p class="tkn" style="color:#fff;font-weight:800">Noite cancelada. O grupo foi avisado.</p><div class="row2 tka"><button class="btn pri" data-act="reactivate">Reativar noite</button><button class="btn sec" data-act="another">Marcar outra noite</button></div>`
    : `<div class="row2 tka"><button class="btn pri" data-go="night">${S.open ? "Entrar na sala" : "Abrir sala da noite"}</button>${mine === "pend" ? `<button class="btn sec" data-act="rsvpno">Não vou</button>` : mine === "vai" ? `<button class="btn sec" data-act="undo">Desfazer</button>` : `<button class="btn sec" data-act="undo">Limpar resposta</button>`}</div>
  ${torn ? `<p class="tkn">Presença confirmada ${S.m.bruno.conf}.</p>` : ""}
  <div class="editrow"><button class="chip sm" data-go="config">Editar detalhes da noite</button>${e.updated ? `<span>Atualizado ${e.updated}</span>` : ""}</div>`}`;
  $("#v-home").innerHTML = `
    <header class="hdr"><div><p class="hello">${EV().cancelled ? "Noite<br>cancelada" : WDS[evDate().getDay()] + "<br>tem jogo"}</p><p class="sub">${gsub()}</p></div><button data-go="profile" aria-label="Meu perfil">${av("bruno", 48)}</button></header>
    ${card}
    <div class="sec-h"><h2>Placar de dezembro</h2><button data-go="rank">Ver tudo</button></div>
    <div class="list">${top}</div>
    <div class="sec-h"><h2>Agora há pouco</h2></div>
    <button class="feed card" data-act="medal" data-id="emalta"><span style="flex:none;display:flex">${M(ach("emalta"), 44)}</span><div><b>Ana desbloqueou Em Alta</b><span class="s">há 12 minutos, 3 vitórias seguidas no UNO</span></div></button>`;
  bindTicket();
  homeHook();
}
/* rasgar o ticket: arrastar a tesoura pelo picote (ou tocar nela) */
let tearing = false;
function bindTicket() {
  const h = $("#tkH"), tk = $("#tkt"); if (!h || !tk) return;
  let p = 0, drag = false, sx = 0, moved = false, lastTick = 0;
  const wrap = $("#tkStub"), track = () => Math.max(40, wrap.clientWidth - 8 - h.offsetWidth);
  const strips = $$(".sp.s", wrap), right = $(".sp.r", wrap);
  /* o papel já cortado pende em curva contínua: cada tira se inclina um pouco mais que a vizinha, sem degrau no ponto do corte */
  const layout = () => {
    const W = wrap.clientWidth, f = p * W, w = 20, L = 130, tmax = 0.26, amp = Math.min(1, p * 3); let x = f, y = 0;
    right.style.clipPath = `inset(0 0 0 ${f}px)`;
    strips.forEach((el) => {
      if (x <= 0.5) { el.style.display = "none"; return; }
      const xl = Math.max(0, x - w), d = Math.min(1, (f - (x + xl) / 2) / L), slope = tmax * amp * d * d * (3 - 2 * d);
      el.style.display = "block"; el.style.clipPath = `inset(0 ${Math.max(0, W - x - 1)}px 0 ${xl}px)`; el.style.transformOrigin = `${x}px 0`;
      el.style.transform = `translateY(${y.toFixed(2)}px) skewY(${(-Math.atan(slope)).toFixed(4)}rad)`;
      y += (x - xl) * slope; x = xl;
    });
  };
  const setP = (v) => { p = Math.max(0, Math.min(1, v)); tk.style.setProperty("--p", p.toFixed(4)); layout(); h.style.transform = `translateX(${p * track()}px)`; const t = Math.floor(p * 12); if (t !== lastTick) { lastTick = t; vib(4); } };
  const run = (to, ms, done) => { const from = p, t0 = performance.now(); const f = (now) => { const k = Math.min(1, (now - t0) / ms); setP(from + (to - from) * (to > from ? k * k : 1 - Math.pow(1 - k, 2))); if (k < 1) requestAnimationFrame(f); else done && done(); }; requestAnimationFrame(f); };
  const finish = () => tearTicket(tk, "vai");
  h.addEventListener("pointerdown", (e) => { if (tearing) return; drag = true; moved = false; sx = e.clientX - p * track(); h.setPointerCapture(e.pointerId); h.classList.add("holding"); });
  h.addEventListener("pointermove", (e) => { if (!drag) return; const v = (e.clientX - sx) / track(); if (Math.abs(v - p) > 0.004) moved = true; setP(v); });
  const end = () => { if (!drag) return; drag = false; h.classList.remove("holding"); if (p >= 0.78) run(1, reduce ? 10 : 160, finish); else run(0, reduce ? 10 : 260); };
  h.addEventListener("pointerup", end); h.addEventListener("pointercancel", end);
  h.addEventListener("click", () => { if (moved || tearing) { moved = false; return; } run(1, reduce ? 10 : 520, finish); });
}
function tearTicket(tk, to) {
  if (tearing) return; tearing = true; vib([30, 40, 90]); sfx("ok");
  tk.classList.add("tearing"); tk.style.setProperty("--p", 1); const st = $("#tkStub"); st && st.classList.add("fall");
  const main = $(".tmain", tk), old = $(".stamp", main), stamp = document.createElement("div");
  stamp.className = "stamp ok thump"; stamp.textContent = "VOU";
  if (old) { old.classList.add("out"); stamp.classList.add("late"); setTimeout(() => old.remove(), 240); }
  tk.classList.remove("dim"); main.appendChild(stamp);
  const r = tk.getBoundingClientRect(), by = main.offsetHeight;
  for (let i = 0; i < 18; i++) { const b = document.createElement("i"); b.className = "tb"; const x = 8 + Math.random() * 84; b.style.cssText = `left:${x}%;top:${by}px;--bx:${(Math.random() - 0.5) * 120}px;--by:${-30 - Math.random() * 90}px;--rot:${Math.round(Math.random() * 540)}deg;width:${6 + Math.random() * 7}px;height:${4 + Math.random() * 6}px;background:${["#FBF7EE", "#FFC72C", "#6EE0B0", "#fff"][i % 4]}`; tk.appendChild(b); }
  setTimeout(() => { tearing = false; setMine(to); renderHome(); }, reduce ? 50 : 1000);
}
function shakeNo() {
  const tk = $("#tkt"); if (!tk || tearing) return; tearing = true; vib([60, 40, 60]); sfx("no");
  tk.classList.add("shake"); const old = $(".tmain .stamp", tk); old && old.remove();
  const st = document.createElement("div"); st.className = "stamp no thump"; st.textContent = "NÃO VOU"; $(".tmain", tk).appendChild(st);
  setTimeout(() => { tearing = false; setMine("nao"); renderHome(); }, reduce ? 50 : 900);
}
function rankRow(id, pt, d, i) {
  const cls = d.startsWith("+") ? "up" : d.startsWith("-") ? "dn" : "eq";
  return `<div class="row ${i === 0 ? "first" : ""}"><span class="pos">${i + 1}</span>${av(id, 34)}<span class="nm">${PPL[id].n}</span><span class="pt">${pt}</span><span class="dl ${cls}">${d}</span></div>`;
}

/* ---------- Detalhes da noite ---------- */
const BLANK = { date: "", time: "20:00", place: "", address: "", map: "", notes: "", host: "", dlDate: "", dlTime: "19:00", rem1: 2, rem1h: "19:00", rem2: 2 };
let dlTouched = false, hostTouched = false;
function renderConfig() {
  const create = !S.ev; dlTouched = false; hostTouched = !create;
  const e = S.ev || BLANK, opt = (v, l, cur) => `<option value="${v}" ${String(cur) === String(v) ? "selected" : ""}>${l}</option>`;
  const hostOpts = (create ? `<option value="" ${e.host ? "" : "selected"}>Escolha quem recebe</option>` : "") + MEMBERS.map((id) => opt(id, PPL[id].n, e.host)).join("");
  const hours = ["09:00", "12:00", "18:00", "19:00", "20:00"].map((h) => opt(h, hT(h), e.rem1h)).join("");
  $("#v-config").innerHTML = `
    <header class="hdr"><div><p class="hello">${create ? "Marcar a próxima noite" : "Detalhes da noite"}</p><p class="sub"><button class="back" data-go="home">Voltar ao início</button></p></div></header>
    <p class="note" style="margin-top:0">${create ? "Preencha a data e o local. Ao criar, o grupo é avisado e já pode confirmar presença." : "Só o anfitrião e os admins editam. O grupo é avisado de mudanças em data, horário, local e anfitrião."}</p>
    ${S.prevEv ? `<div class="repbox"><button class="btn sec" data-act="repprev">Repetir a última noite</button><p class="repcap">Copia local, endereço, anfitrião, horário, aviso e lembretes da noite de ${pd(S.prevEv.date).getDate()} de ${MO[pd(S.prevEv.date).getMonth()]}, ${S.prevEv.place}. Você só escolhe a data.</p></div>` : ""}
    <div class="card cfgprev" id="cfgPrev"></div>
    <div class="card cfgcard"><h3>Quando</h3><div class="two"><label class="fld"><span>Data</span><input id="cfDate" type="date" value="${e.date}"></label><label class="fld"><span>Horário</span><input id="cfTime" type="time" value="${e.time}"></label></div></div>
    <div class="card cfgcard"><h3>Onde</h3>
      ${S.places.length ? `<p class="muted" style="font-size:13px;margin:0 0 6px">Locais já usados</p><div class="chips" id="cfPlaces" style="margin-bottom:12px">${S.places.map((x, i) => `<button class="chip sm" data-act="usePlace" data-id="${i}">${x.name}</button>`).join("")}</div>` : ""}
      <label class="fld"><span>Nome do local</span><input id="cfPlace" type="text" value="${e.place.replace(/"/g, "&quot;")}" maxlength="40" placeholder="Casa da Carla"></label>
      <label class="fld"><span>Endereço</span><input id="cfAddr" type="text" value="${e.address.replace(/"/g, "&quot;")}" maxlength="80" placeholder="Rua, número, bairro"></label>
      <label class="fld"><span>Link do mapa (opcional)</span><input id="cfMap" type="url" value="${e.map.replace(/"/g, "&quot;")}" placeholder="https://maps..."></label>
      <label class="fld"><span>Aviso para o grupo (opcional)</span><textarea id="cfNotes" maxlength="140" placeholder="Portão azul, levar bebida">${e.notes.replace(/</g, "&lt;")}</textarea></label></div>
    <div class="card cfgcard"><h3>Anfitrião</h3><label class="fld"><span>Dono da casa (quem recebe)</span><select id="cfHost">${hostOpts}</select></label></div>
    <div class="card cfgcard"><h3>Confirmação</h3>
      <div class="two"><label class="fld"><span>Confirmar até (dia)</span><input id="cfDl" type="date" value="${e.dlDate}"></label><label class="fld"><span>Hora</span><input id="cfDlT" type="time" value="${e.dlTime}"></label></div>
      <div class="two"><label class="fld"><span>Lembrar quem não respondeu</span><select id="cfR1">${opt(0, "Não lembrar", e.rem1)}${opt(1, "1 dia antes", e.rem1)}${opt(2, "2 dias antes", e.rem1)}${opt(3, "3 dias antes", e.rem1)}</select></label><label class="fld"><span>Às</span><select id="cfR1h">${hours}</select></label></div>
      <label class="fld"><span>Avisar quem vai, no dia</span><select id="cfR2">${opt(0, "Não avisar", e.rem2)}${opt(1, "1 hora antes", e.rem2)}${opt(2, "2 horas antes", e.rem2)}${opt(4, "4 horas antes", e.rem2)}</select></label></div>
    <div class="row2" style="margin-top:14px"><button class="btn pri" data-act="cfsave">${create ? "Criar noite e avisar o grupo" : "Salvar e avisar o grupo"}</button><button class="btn sec" data-go="home">${create ? "Voltar" : "Descartar"}</button></div>
    ${create ? "" : `<div class="dangerz"><button class="btn danger" data-act="cancelask" ${e.cancelled ? "disabled" : ""}>${e.cancelled ? "Noite já cancelada" : "Cancelar esta noite"}</button></div>`}`;
  updateCfg();
}
function cfgVals() {
  const g = (i) => ($("#" + i) ? $("#" + i).value : "");
  return { date: g("cfDate"), time: g("cfTime"), place: g("cfPlace").trim(), address: g("cfAddr").trim(), map: g("cfMap").trim(), notes: g("cfNotes").trim(), host: g("cfHost"), dlDate: g("cfDl"), dlTime: g("cfDlT"), rem1: +g("cfR1"), rem1h: g("cfR1h"), rem2: +g("cfR2") };
}
function updateCfg() {
  const v = cfgVals(), prev = $("#cfgPrev"); if (!prev) return;
  if (!v.date) { prev.innerHTML = `<div class="when"><div class="bignum" style="font-size:64px">?</div><div><b>Escolha a data</b><span>${v.time ? hT(v.time) : ""}</span></div></div><p class="where"><b>${v.place || "Local ainda sem nome"}</b>${v.address ? ", " + v.address : ""}</p>`; return; }
  const d = pd(v.date);
  prev.innerHTML = `<div class="when"><div class="bignum" style="font-size:64px">${d.getDate()}</div><div><b>${WDS[d.getDay()]}</b><span>${MO[d.getMonth()]}, ${v.time ? hT(v.time) : ""}</span></div></div><p class="where"><b>${v.place || "Local ainda sem nome"}</b>${v.address ? ", " + v.address : ""}</p>`;
}
function repeatPrev() {
  const q = S.prevEv, offset = Math.round((pd(q.date) - pd(q.dlDate)) / 86400000), date = ($("#cfDate") && $("#cfDate").value) || EV().date, dl = pd(date);
  dl.setDate(dl.getDate() - offset);
  const set = (i, v) => { const el = $("#" + i); if (!el || el.value === String(v)) return 0; el.value = v; const f = el.closest(".fld"); if (f) { f.classList.remove("flash"); void f.offsetWidth; f.classList.add("flash"); } return 1; };
  hostTouched = true;
  const n = set("cfTime", q.time) + set("cfPlace", q.place) + set("cfAddr", q.address) + set("cfMap", q.map) + set("cfNotes", q.notes) + set("cfHost", q.host) + set("cfDl", isoD(dl)) + set("cfDlT", q.dlTime) + set("cfR1", q.rem1) + set("cfR1h", q.rem1h) + set("cfR2", q.rem2);
  updateCfg();
  toast(n ? `Preenchido com a noite de ${pd(q.date).getDate()} de ${MO[pd(q.date).getMonth()]}. Escolha a data e ajuste o que mudou.` : "Já está igual à última noite.");
}
function rememberPlace(v) {
  const i = S.places.findIndex((x) => x.name.toLowerCase() === v.place.toLowerCase()), item = { name: v.place, address: v.address, map: v.map, host: v.host };
  if (i >= 0) S.places[i] = item; else S.places.push(item);
}
const norm = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function suggestHost(place) {
  const m = norm(place).match(/\bcas[ao]?\s+d[aeo]s?\s+([a-z]+)/); if (!m) return null;
  return MEMBERS.find((id) => norm(PPL[id].n) === m[1]) || null;
}
function saveCfg() {
  const create = !S.ev, v = cfgVals(), e = S.ev || {}, today = new Date(); today.setHours(0, 0, 0, 0);
  if (!v.date) return toast("Escolha a data da noite");
  if (!v.time) return toast("Escolha o horário");
  if (pd(v.date) < today) return toast("A data precisa ser hoje ou depois");
  if (!v.place) return toast("Dê um nome ao local");
  if (!v.host) return toast("Escolha quem recebe a noite");
  if (!v.dlDate || pd(v.dlDate) > pd(v.date)) return toast("O prazo para confirmar precisa ser antes da noite");
  rememberPlace(v);
  if (create) { S.ev = { ...v, cancelled: false, updated: "" }; MEMBERS.forEach((id) => { S.m[id] = id === "bruno" ? { st: "pend", admin: true } : { st: "pend" }; }); S.open = false; S.night = []; S.carry = null; go("home"); toast("Noite criada. O grupo foi avisado e já pode confirmar presença."); return; }
  const changed = ["date", "time", "place", "address", "host"].filter((k) => v[k] !== e[k]).map((k) => ({ date: "data", time: "horário", place: "local", address: "endereço", host: "anfitrião" }[k]));
  Object.assign(e, v); if (changed.length) e.updated = `hoje, ${hm()} por Bruno`;
  go("home"); toast(changed.length ? `Noite atualizada. O grupo será avisado: ${list(changed)}.` : "Detalhes salvos.");
}
function endNight() {
  S.prevEv = { ...S.ev, updated: "" }; S.ev = null; S.open = false; S.carry = null; S.night = [];
  MEMBERS.forEach((id) => { S.m[id] = id === "bruno" ? { st: "pend", admin: true } : { st: "pend" }; });
  closeSheet(); go("home"); toast("Noite encerrada. Os resultados já estão no placar.");
}
function endAsk() {
  const n = S.night.length;
  openSheet(`<h3 class="title t-m" style="margin-bottom:6px">Encerrar a noite?</h3><p class="muted" style="font-size:14px;margin-bottom:14px">${n ? `Foram ${n} ${n === 1 ? "jogo" : "jogos"} nesta noite. ` : "Nenhum jogo foi registrado. "}A sala fecha, as confirmações são zeradas e o app volta a ficar sem noite marcada. Dá para repetir esta noite quando for marcar a próxima.</p><div class="cmd1"><button class="btn pri" data-act="endok">Encerrar a noite</button><button class="btn sec" data-act="keep">Voltar</button></div>`);
}
function cancelAsk() {
  openSheet(`<h3 class="title t-m" style="margin-bottom:6px">Cancelar esta noite?</h3><p class="muted" style="font-size:14px;margin-bottom:14px">O grupo recebe um aviso, as confirmações ficam guardadas e você pode reativar a noite depois.</p><div class="cmd1"><button class="btn danger" data-act="cancelok">Cancelar a noite</button><button class="btn sec" data-act="keep">Voltar</button></div>`);
}

/* ---------- Sala da noite ---------- */
function renderNight() {
  if (!S.ev) { $("#v-night").innerHTML = `<header class="hdr"><div><p class="hello">Sala da noite</p><p class="sub">Nenhuma noite marcada</p></div></header>${emptyNight("night")}`; return; }
  const cnt = (f) => MEMBERS.filter((id) => f(S.m[id].st)).length, n = present().length, mine = S.m.bruno;
  const mineCard = mine.st === "pend"
    ? `<p>Você ainda não respondeu.</p><div class="row2" style="margin-top:12px"><button class="btn pri" data-act="rsvp">Vou</button><button class="btn sec" data-act="rsvpno">Não vou</button></div>`
    : mine.st === "vai"
    ? `<p>Você confirmou ${mine.conf}.</p><div style="margin-top:12px"><button class="btn sec" data-act="undo">Desfazer</button></div>`
    : `<p>Você avisou que não vai.</p><div style="margin-top:12px"><button class="btn sec" data-act="rsvp">Mudar para vou</button></div>`;
  const rows = [...MEMBERS].sort((a, b) => ["vai", "pend", "nao"].indexOf(S.m[a].st) - ["vai", "pend", "nao"].indexOf(S.m[b].st)).map((id) => {
    const m = S.m[id];
    return `<div class="row mrow">${av(id, 40)}<div class="mi"><b>${PPL[id].n}${id === hostId() ? ' <em class="host">anfitrião</em>' : ""}${m.admin ? ' <em class="host">admin</em>' : ""}${id === "bruno" ? ' <em class="host">você</em>' : ""}</b><span>${stText(id)}</span></div>${canManage() && id !== "bruno" ? `<button class="chip sm" data-act="member" data-id="${id}">Alterar</button>` : ""}${pill(m.st)}</div>`;
  }).join("");
  const log = S.night.length
    ? `<div class="list">${S.night.map((x) => `<div class="row"><span class="nm">${x.n}<span class="muted" style="display:block;font-weight:500;font-size:12.5px">${x.np} ${x.np === 1 ? "partida" : "partidas"}, venceu ${x.top}</span></span><span class="pt">+${x.pts}</span></div>`).join("")}</div>`
    : `<p class="muted" style="margin:0 2px;font-size:14px">Nenhum jogo ainda. Abra a sala e sorteie o primeiro.</p>`;
  $("#v-night").innerHTML = `
    <header class="hdr"><div><p class="hello">Sala da noite</p><p class="sub">${WDS[evDate().getDay()]}, ${evDate().getDate()} de ${MO[evDate().getMonth()]}, ${hT(EV().time)}, ${EV().place}</p></div></header>
    ${EV().cancelled ? `<div class="card room"><div class="rt"><span class="dot2"></span><div><b>Noite cancelada</b><span>O grupo foi avisado. Reative a noite para voltar a usar a sala.</span></div></div><button class="btn pri" data-act="reactivate" style="margin-top:12px">Reativar noite</button></div>` : ""}
    <div class="card room"><div class="rt"><span class="dot2 ${S.open ? "on" : ""}" aria-hidden="true"></span><div><b>${S.open ? "Sala aberta" : "Sala fechada"}</b><span>${S.open ? "O anfitrião e os admins podem fechar a qualquer momento." : "O anfitrião ou um admin abre a sala quando a noite começar."}</span></div></div>
      <button class="btn ${S.open ? "sec" : "pri"}" data-act="room" style="margin-top:12px" ${EV().cancelled ? "disabled" : ""}>${S.open ? "Fechar sala" : "Abrir sala"}</button>
      ${EV().cancelled ? "" : `<button class="chip sm endn" data-act="endask">Encerrar noite</button>`}</div>
    <div class="kv3"><div><b>${n}</b><span>vão</span></div><div><b>${cnt((s) => s === "pend")}</b><span>sem resposta</span></div><div><b>${cnt((s) => s === "nao")}</b><span>não vão</span></div></div>
    <div class="card mine"><h3>Sua presença</h3>${mineCard}</div>
    <p class="note">Confirmar até <b>${deadlineTxt()}</b>. ${remindersTxt() ? "Lembretes automáticos: " + remindersTxt() + "." : "Sem lembretes automáticos."}</p>
    ${EV().notes ? `<p class="note"><b>Aviso do anfitrião:</b> ${EV().notes}</p>` : ""}
    <div class="card where2"><div><b>${EV().place}</b><span>${EV().address || "Sem endereço informado"}</span></div><div class="wbtns">${EV().map ? `<a class="chip sm" href="${EV().map}" target="_blank" rel="noopener">Como chegar</a>` : ""}<button class="chip sm" data-go="config">Editar</button></div></div>
    <div class="sec-h"><h2>Quem vem</h2></div>
    <div class="list">${rows}</div>
    <div class="sec-h"><h2>Escolher o jogo</h2></div>
    <div class="cmd1"><button class="btn pri" data-go="spin" ${!S.open || n < 2 ? "disabled" : ""}>Sortear jogo</button><button class="btn sec" data-go="games">Escolher manualmente</button></div>
    ${!S.open ? `<p class="hint">Abra a sala para sortear.</p>` : n < 2 ? `<p class="hint">Precisa de pelo menos 2 pessoas confirmadas para sortear.</p>` : `<p class="hint">O sorteio considera as ${n} pessoas que vão e aparece ao vivo para todas.</p>`}
    <div class="sec-h"><h2>Jogos desta noite</h2></div>${log}`;
}

/* ---------- Jogos ---------- */
const fits = (g) => present().length >= g.min && present().length <= g.max;
function gameList() {
  const q = S.q.trim().toLowerCase();
  return GAMES.filter((g) => (!q || g.n.toLowerCase().includes(q)) && (S.gf === "todos" || (S.gf === "fit" && fits(g)) || (S.gf === "short" && g.dur <= 45) || (S.gf === "light" && g.cx <= 1.5)));
}
function renderGames() {
  const chip = (k, l) => `<button class="chip ${S.gf === k ? "on" : ""}" data-act="gf" data-id="${k}">${l}</button>`;
  $("#v-games").innerHTML = `
    <header class="hdr"><div><p class="hello">Jogos do grupo</p><p class="sub">${GAMES.length} jogos${S.ev && present().length ? `, ${GAMES.filter((g) => !ownerHere(g)).length} com dono que não vai` : ""}</p></div></header>
    ${HAS3D() ? `<div class="seg two" role="group" aria-label="Como ver os jogos"><button class="${S.vw.games === "grade" ? "on" : ""}" data-act="vwg" data-id="grade" aria-pressed="${S.vw.games === "grade"}">Grade</button><button class="${S.vw.games === "estante" ? "on" : ""}" data-act="vwg" data-id="estante" aria-pressed="${S.vw.games === "estante"}">Estante</button></div>` : ""}
    <label class="search">${icone("search")}<input id="q" type="search" placeholder="Buscar jogo" value="${S.q.replace(/"/g, "")}" aria-label="Buscar jogo"></label>
    <div class="chips">${chip("todos", "Todos")}${chip("fit", present().length ? `Cabem em ${present().length}` : "Cabem na noite")}${chip("short", "Até 45 min")}${chip("light", "Leves")}</div>
    <div id="ggrid"></div>`;
  fillGrid();
  $("#q").addEventListener("input", (e) => { S.q = e.target.value; fillGrid(); });
}
function fillShelf(L) {
  const box = $("#ggrid");
  if (!shJ || !shJ.el.isConnected) {
    box.innerHTML = `<div class="shelfbox" id="gsh"><div class="dz" id="gdz">Solte aqui para colocar na mesa</div></div><div class="shctl" id="gctl"></div>`;
    shJ = Shelf3D.mount($("#gsh"), { pal: shelfPal(), pixel: PIXART() ? 0.6 : 0, interactive: true, mesa: true, onTap: (id) => id && openShelfCard(id), onMesa: (ids) => { S.mesaIds = ids; shCtl(); }, onDrag: (on) => { const z = $("#gdz"); z && z.classList.toggle("on", on); } });
    if (!shJ) { S.vw.games = "grade"; return fillGrid(); }
    S.mesaIds.forEach((id) => shJ.addMesa(id, gShelf(GAMES.find((g) => g.id === id))));
  }
  shJ.setGames(L.map(gShelf), 0); shCtl();
}
function shCtl() {
  const el = $("#gctl"); if (!el || !shJ) return;
  const pg = shJ.pages(), p = shJ.page(), m = shJ.mesa();
  el.innerHTML = `${pg > 1 ? `<div class="pager"><button class="chip sm" data-act="gpg" data-id="-1" ${p === 0 ? "disabled" : ""}>Anterior</button><span>Prateleira ${p + 1} de ${pg}</span><button class="chip sm" data-act="gpg" data-id="1" ${p >= pg - 1 ? "disabled" : ""}>Próxima</button></div>` : ""}
    <p class="mesatxt">${m.length ? "Na mesa: " + m.map((id) => GAMES.find((g) => g.id === id).n).join(", ") : "Toque numa caixa para ver o jogo ou arraste até a mesa."}</p>
    <div class="row2"><button class="btn pri" data-act="mesaplay" ${m.length ? "" : "disabled"}>Jogar com a mesa</button><button class="btn sec" data-act="mesaclr" ${m.length ? "" : "disabled"}>Limpar mesa</button></div>`;
}
function openShelfCard(id) {
  const g = GAMES.find((x) => x.id === id); if (!shJ || !g) return;
  shJ.preview(id); S.pv = id;
  const v = $("#v-games"), c = $("#gsh"); if (v && c) v.scrollTo({ top: Math.max(0, c.offsetTop - 8), behavior: "auto" });
  const onMesa = shJ.mesa().includes(id);
  openSheet(`<h3 class="title t-m" style="margin-bottom:2px">${g.n}</h3><p class="muted" style="font-size:14px;margin-bottom:10px">${g.sub}</p>
    <div class="kv"><div><b>${g.min === g.max ? g.min : g.min + " a " + g.max}</b><span>jogadores</span></div><div><b>${g.dur} min</b><span>duração</span></div><div><b>${LV[levelOf(g)]}</b><span>dificuldade</span></div></div>
    <div class="row2" style="margin-top:14px"><button class="btn pri" data-act="play" data-id="${id}">Iniciar jogo</button><button class="btn sec" data-act="${onMesa ? "shout" : "shin"}" data-id="${id}">${onMesa ? "Tirar da mesa" : "Pôr na mesa"}</button></div>
    <div style="margin-top:10px"><button class="btn sec" data-act="game" data-id="${id}">Ver regras</button></div>`);
}
function fillGrid() {
  const L = gameList();
  if (S.vw.games === "estante" && HAS3D()) return fillShelf(L);
  if (shJ) { shJ.dispose(); shJ = null; }
  $("#ggrid").innerHTML = L.length
    ? `<div class="grid2">${L.map((g) => `<button class="gcard" data-act="game" data-id="${g.id}"><div class="cover">${g.cv()}</div><div class="inf"><b>${g.n}</b><span>${g.min === g.max ? g.min : g.min + " a " + g.max} jogadores, ${g.dur} min</span>${ownerHere(g) ? "" : '<em class="tag" style="font-style:normal">Dono não vai</em>'}</div></button>`).join("")}</div>`
    : `<p class="empty">Nenhum jogo com esses filtros. Tire um filtro ou mude a busca.</p>`;
}
function openGame(id) {
  const g = GAMES.find((x) => x.id === id);
  openSheet(`
    <div class="gd"><div class="cover">${g.cv()}</div><div><h3 class="title">${g.n}</h3><p class="muted" style="margin-top:6px">${g.sub}</p></div></div>
    <div class="kv"><div><b>${g.min === g.max ? g.min : g.min + " a " + g.max}</b><span>jogadores</span></div><div><b>${g.dur} min</b><span>duração</span></div><div><b>${LV[levelOf(g)]}</b><span>dificuldade</span></div></div>
    <p class="muted" style="margin:12px 2px 0;font-size:14px">Dono: ${g.dono}, ${ownerHere(g) ? "vai" : "não vai"}. ${!present().length ? "Ninguém confirmou presença ainda." : fits(g) ? `Cabe nas ${present().length} pessoas confirmadas.` : `Comporta ${g.max} e há ${present().length} confirmadas: os outros entram na fila.`}</p>
    <div class="tabs"><span class="chip on" style="flex:1;justify-content:center">Regras resumidas</span></div>
    <ol class="rules">${g.rules.map((r) => `<li>${r}</li>`).join("")}</ol>
    <div style="margin-top:16px"><button class="btn pri" data-act="play" data-id="${g.id}">Iniciar jogo</button></div>`);
}

/* ---------- Roleta: filtros ---------- */
const nPlayers = () => (S.F.players == null ? present().length : S.F.players);
const pool = () => GAMES.filter((g) => {
  const n = nPlayers(), F = S.F;
  return n >= g.min && (n <= g.max || F.queue) && (!F.dur || g.dur <= F.dur) && (!F.diff.length || F.diff.includes(levelOf(g))) && (!F.cat.length || F.cat.includes(catOf(g))) && (!F.owner || ownerHere(g));
});
function filterSummary() {
  const F = S.F, p = [`${nPlayers()} ${nPlayers() === 1 ? "pessoa" : "pessoas"}`];
  if (F.dur) p.push(`até ${F.dur} min`);
  if (F.diff.length) p.push(F.diff.map((d) => LV[d].toLowerCase()).join(" ou "));
  if (F.cat.length) p.push(F.cat.map((c) => CT[c].toLowerCase()).join(" ou "));
  if (F.owner) p.push("dono presente");
  if (F.queue) p.push("com fila de espera");
  return p.join(", ");
}
function refreshPool() {
  const P = pool();
  if ($("#pn")) { $("#pn").textContent = P.length; $("#pt").textContent = P.length === 1 ? "jogo no sorteio" : "jogos no sorteio"; $("#fsum").textContent = filterSummary(); drawSpinner(); }
  if ($("#fdone")) $("#fdone").textContent = P.length === 1 ? "Ver 1 jogo" : `Ver ${P.length} jogos`;
}
function openFilters() {
  const F = S.F, y = $("#sheet").scrollTop, P = pool();
  const ch = (act, id, label, on) => `<button class="chip ${on ? "on" : ""}" data-act="${act}" data-id="${id}" aria-pressed="${on}">${label}</button>`;
  openSheet(`
    <h3 class="title t-m" style="margin-bottom:4px">Filtros do sorteio</h3>
    <p class="muted" style="font-size:13.5px;margin-bottom:6px">Escolha o que serve para esta noite. A roleta sorteia só entre os jogos que passam.</p>
    <div class="fgroup"><h4>Quantas pessoas vão jogar</h4><div class="qty"><button data-act="fp" data-id="-1" aria-label="Menos uma pessoa">−</button><b>${nPlayers()}</b><button data-act="fp" data-id="1" aria-label="Mais uma pessoa">+</button><span class="muted">${present().length} confirmadas</span></div></div>
    <div class="fgroup"><h4>Tempo máximo</h4><div class="chips">${[[0, "Qualquer"], [20, "20 min"], [45, "45 min"], [90, "90 min"]].map(([v, l]) => ch("fd", v, l, F.dur === v)).join("")}</div></div>
    <div class="fgroup"><h4>Dificuldade</h4><div class="chips">${Object.keys(LV).map((k) => ch("fl", k, LV[k], F.diff.includes(k))).join("")}</div></div>
    <div class="fgroup"><h4>Tipo de jogo</h4><div class="chips">${Object.keys(CT).map((k) => ch("fc", k, CT[k], F.cat.includes(k))).join("")}</div></div>
    <div class="fgroup"><h4>Dono</h4><div class="chips">${ch("fo", 1, "Só jogos de quem vai", F.owner)}</div></div>
    <div class="fgroup"><h4>Lotação</h4><div class="chips">${ch("fq", 1, "Incluir jogos que não cabem todo mundo", F.queue)}</div><p class="muted" style="font-size:13px;margin-top:8px">Quem não couber entra na fila de espera e joga conforme abrirem vagas.</p></div>
    <div class="row2" style="margin-top:18px"><button class="btn sec" data-act="fclear">Limpar</button><button class="btn pri" id="fdone" data-act="fdone">${P.length === 1 ? "Ver 1 jogo" : `Ver ${P.length} jogos`}</button></div>`);
  $("#sheet").scrollTop = y;
}

/* ---------- Roleta ---------- */
function renderSpin() {
  const mesa = present();
  $("#v-spin").innerHTML = `
    <header class="hdr"><div><p class="hello">A roleta<br>decide</p><p class="sub"><button class="back" data-go="night">Voltar à sala da noite</button></p></div></header>
    ${HAS3D() ? `<div class="seg two" role="group" aria-label="Como ver o sorteio"><button class="${S.vw.spin === "carrossel" ? "on" : ""}" data-act="vws" data-id="carrossel" aria-pressed="${S.vw.spin === "carrossel"}">Carrossel</button><button class="${S.vw.spin === "estante" ? "on" : ""}" data-act="vws" data-id="estante" aria-pressed="${S.vw.spin === "estante"}">Estante</button></div>` : ""}
    <div class="card pool"><div class="pl1"><p><span class="n" id="pn"></span> <span id="pt"></span></p><button class="chip" data-act="filters" aria-label="Abrir filtros">${RETRO() ? icone("filter", "fx") : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" style="margin-right:6px">${ICO.filter}</svg>`}Filtros</button></div><p class="fsum" id="fsum"></p></div>
    ${`<div class="live"><span class="dot" aria-hidden="true"></span><div><b>Ao vivo para as ${mesa.length} pessoas que vão</b><span id="liveTxt">Todo mundo vê a roleta girar no próprio celular.</span></div><div class="stack">${mesa.slice(0, 5).map((p) => av(p, 26)).join("")}</div></div>`}
    <div id="sp"></div>
    ${`<p class="hint" style="text-align:center">Protótipo: abra esta página em duas abas e gire em uma delas para ver as duas sincronizadas.</p>`}
    <div class="card res" id="res"></div>
    <div style="height:72px" aria-hidden="true"></div>`;
  $("#spinFoot").innerHTML = `<button class="btn pri" id="spinBtn" data-act="spin">Girar</button>`;
  $("#fsum").textContent = filterSummary();
  $("#pn").textContent = pool().length;
  drawSpinner();
}
function drawSpinner() {
  const P = pool(), box = $("#sp"); if (!box) return;
  $("#pn").textContent = P.length; $("#pt").textContent = P.length === 1 ? "jogo no sorteio" : "jogos no sorteio";
  $("#spinBtn").disabled = P.length < 2 || S.spinning;
  $("#res").classList.remove("on"); $("#spinBtn").textContent = "Girar";
  if (!P.length) { box.innerHTML = `<p class="empty">Nenhum jogo passa nesses filtros. Abra os filtros e tire alguma restrição.</p>`; return; }
  if (P.length === 1) { box.innerHTML = `<p class="empty">Só um jogo passa nesses filtros: ${P[0].n}. Abra os filtros para sortear entre mais jogos.</p>`; return; }
  if (S.vw.spin === "estante" && HAS3D()) { drawShelfSpin(P); }
  else {
    killSpinShelf();
    const seq = seqFor(P, 7, P[0]);
    box.innerHTML = carouselHTML(seq); centerStrip(Math.min(2, seq.length - 1));
  }
}
function centerStrip(idx) {
  const car = $("#car"), st = $("#strip"); if (!car) return;
  st.style.transform = `translateX(${car.clientWidth / 2 - (idx * 190 + 88)}px)`;
  $$(".it", st).forEach((e, i) => e.classList.toggle("c", i === idx));
}
/* sorteio determinístico: todos os aparelhos montam a mesma fita a partir da mesma semente */
function rng(seed) { let x = seed % 2147483647; if (x <= 0) x += 2147483646; return () => ((x = (x * 16807) % 2147483647) / 2147483647); }
const STRIP = 30;
function seqFor(P, seed, win) {
  const r = rng(seed), out = []; let bag = [];
  while (out.length < STRIP) {
    if (!bag.length) { bag = [...P]; for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } }
    const g = bag.pop(); if (out.length && out[out.length - 1] === g && P.length > 1) continue; out.push(g);
  }
  out[out.length - 5] = win; return out;
}
function carouselHTML(seq) {
  return `<div class="stageSpin"><div class="carousel" id="car"><div class="ticks">${Array.from({ length: 31 }, (_, i) => `<i class="${i === 15 ? "c" : ""}"></i>`).join("")}</div><div class="strip" id="strip">${seq.map((g) => `<div class="it" data-id="${g.id}">${g.cv()}</div>`).join("")}</div></div></div>`;
}
let bc = null;
try { if ("BroadcastChannel" in window) { bc = new BroadcastChannel("noite-de-jogos"); bc.onmessage = (e) => { const d = e.data; if (!d) return; if (d.t === "spin" && !S.spinning && S.ev) runSpin(d, false); else if (d.t === "draw") showDraw(d, false); else if (d.t === "leaver") showLeaver(d, false); }; } } catch (e) { bc = null; }

function spin() {
  if (S.spinning) return;
  const P = pool(); if (P.length < 2) return;
  const win = P[Math.floor(Math.random() * P.length)];
  const ev = { t: "spin", pool: P.map((g) => g.id), win: win.id, seed: Math.floor(Math.random() * 1e9), start: Date.now() + 500, dur: reduce ? 500 : 4600 };
  try { bc && bc.postMessage(ev); } catch (e) {}
  runSpin(ev, true);
}
/* estante: mostra até 9 caixas do conjunto sorteado (incluindo a vencedora) e o destaque percorre as caixas */
function shelfSample(P, seed, win) {
  const uniq = []; seqFor(P, seed, win).forEach((g) => { if (!uniq.includes(g)) uniq.push(g); });
  const others = uniq.filter((g) => g !== win).slice(0, 8), r = rng(seed + 1), pos = Math.floor(r() * (others.length + 1));
  others.splice(pos, 0, win); return others;
}
function mountSpinShelf(sample, total) {
  const box = $("#sp");
  if (!shS || !shS.el.isConnected) {
    box.innerHTML = `<div class="shelfbox" id="ssh"></div><p class="hint" id="shnote" style="text-align:center"></p>`;
    shS = Shelf3D.mount($("#ssh"), { pal: shelfPal(), pixel: PIXART() ? 0.6 : 0, interactive: false, mesa: false });
    if (!shS) { S.vw.spin = "carrossel"; return drawSpinner(); }
  }
  shS.clearTable(); shS.clearGlow(); shS.setGames(sample.map(gShelf), 0);
  $("#shnote").textContent = total > sample.length ? `A estante mostra ${sample.length} de ${total} jogos. O sorteio vale para todos.` : "";
}
function drawShelfSpin(P) { mountSpinShelf(shelfSample(P, 7, P[0]), P.length); }
function runSpinShelf(ev, mine) {
  const P = ev.pool.map((id) => GAMES.find((g) => g.id === id)), win = GAMES.find((g) => g.id === ev.win);
  if (S.tab !== "spin") go("spin");
  S.spinning = true; $("#spinBtn").disabled = true; $("#res").classList.remove("on"); vib(15);
  $("#liveTxt") && ($("#liveTxt").textContent = mine ? "Você girou. Todos estão vendo agora." : "Girado em outro aparelho. Você está vendo ao vivo.");
  if (!mine) toast("A roleta foi girada em outro aparelho");
  const sample = shelfSample(P, ev.seed, win); mountSpinShelf(sample, P.length);
  const n = sample.length, wi = sample.findIndex((g) => g.id === win.id), steps = Math.max(18, Math.min(26, n * 3)), path = [];
  for (let i = 0; i <= steps; i++) path.push(sample[(((wi - (steps - i)) % n) + n) % n].id);
  const tAt = (i) => ev.dur * (0.25 * (i / steps) + 0.75 * Math.pow(i / steps, 3));
  let prev = null;
  const show = (i) => { if (!shS) return; if (prev) shS.highlight(prev, false); shS.highlight(path[i], true); prev = path[i]; if (i < steps) vib(6); };
  let passed = -1; for (let i = 0; i <= steps; i++) if (ev.start + tAt(i) - Date.now() <= 0) passed = i;
  if (passed >= 0) show(passed);
  for (let i = passed + 1; i <= steps; i++) setTimeout(() => show(i), Math.max(0, ev.start + tAt(i) - Date.now()));
  setTimeout(() => { if (!shS) return finishSpin(win); shS.highlight(prev, false); shS.clearGlow(); setTimeout(() => { if (shS) shS.showOnTable(win.id); finishSpin(win); }, reduce ? 50 : 300); }, Math.max(0, ev.start + ev.dur - Date.now()) + (reduce ? 0 : 650));
}
function runSpin(ev, mine) {
  if (S.vw.spin === "estante" && HAS3D()) return runSpinShelf(ev, mine);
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
function finishSpin(g) {
  S.spinning = false; S.winner = g; vib([30, 40, 60]); sfx("coin");
  $("#spinBtn").disabled = false; $("#spinBtn").textContent = "Girar de novo";
  const r = $("#res");
  r.innerHTML = `<div class="r1"><div class="cover">${g.cv()}</div><div><h3 class="title">${g.n}</h3><p>${g.sub}</p></div></div>
    ${`<div class="chips k"><span>${g.min} a ${g.max} jogadores</span><span>${g.dur} min</span><span>${LV[levelOf(g)]}</span></div>`}
    <p class="muted" style="font-size:13px;margin:12px 2px 14px;opacity:.85">Dono: ${g.dono}, ${ownerHere(g) ? "vai" : "não vai"}.${present().length > g.max ? ` Cabem ${g.max} e vocês são ${present().length}: quem não jogar primeiro entra na fila.` : ""}</p>
    <div class="row2"><button class="btn pri" data-act="play" data-id="${g.id}">Jogar este</button><button class="btn sec" data-act="spin">Sortear outro</button></div>`;
  r.classList.add("on");
  setTimeout(() => { const v = $("#v-spin"), y = r.offsetTop + r.offsetHeight - v.clientHeight + 24; if (y > v.scrollTop) v.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" }); }, 60);
}

/* ---------- Partida ---------- */
function startGame(id) {
  const g = GAMES.find((x) => x.id === id), P = present();
  if (!S.ev) return toast("Marque uma noite antes de iniciar um jogo");
  if (EV().cancelled) return toast("Esta noite foi cancelada");
  if (!S.open) return toast("Abra a sala da noite para iniciar um jogo");
  if (P.length < g.min) return toast(`${g.n} precisa de ${g.min} pessoas e só ${P.length} confirmaram`);
  closeSheet(); S.game = g; S.partida = 1; S.wins = {}; S.hist = []; S.sel = null;
  if (P.length <= g.max) { S.carry = null; return beginPlay(P, []); }
  if (S.carry) return openCarry();
  openDraw();
}
/* a fila é da noite: ao trocar de jogo, quem joga segue jogando e quem espera segue esperando */
function carryOrder() {
  const P = present(), c = S.carry, g = S.game;
  const order = [...c.players, ...c.queue].filter((id) => P.includes(id));
  P.forEach((id) => { if (!order.includes(id)) order.push(id); });
  return { players: order.slice(0, g.max), queue: order.slice(g.max) };
}
function openCarry() {
  const g = S.game, o = carryOrder(), names = (a) => list(a.map((id) => PPL[id].n));
  openSheet(`
    <h3 class="title t-m" style="margin-bottom:6px">A fila da noite continua</h3>
    <p class="muted" style="font-size:14px;margin-bottom:12px">${g.n} comporta ${g.max}. Quem estava esperando segue esperando, na mesma ordem.</p>
    <div class="card carry"><p><b>Jogam:</b> ${names(o.players)}</p><p><b>Esperam:</b> ${names(o.queue)}</p></div>
    <p class="muted" style="font-size:13px;margin:10px 2px 14px">Quem está jogando pode ceder o lugar depois, em Abrir vaga.</p>
    <div class="cmd1"><button class="btn pri" data-act="carryok">Manter como estava</button><button class="btn sec" data-act="draw">Sortear de novo</button><button class="btn sec" data-act="drawpick">Escolher na mão</button></div>`);
}
function beginPlay(players, queue) {
  S.players = [...players]; S.queue = [...queue]; S.played = [...players];
  renderPlay(); layer("summary", false); layer("play", true);
}
function openDraw() {
  const g = S.game, n = present().length;
  openSheet(`
    <h3 class="title t-m" style="margin-bottom:6px">Cabem ${g.max}, vocês são ${n}</h3>
    <p class="muted" style="font-size:14px;margin-bottom:14px">${n - g.max} ${n - g.max === 1 ? "pessoa fica" : "pessoas ficam"} na fila e entram conforme abrirem vagas. Como escolher quem joga primeiro?</p>
    <div class="cmd1"><button class="btn pri" data-act="draw">Sortear quem joga</button><button class="btn sec" data-act="drawpick">Escolher na mão</button></div>`);
}
function runDraw() {
  const g = S.game, order = shuffle(present());
  const ev = { t: "draw", game: g.id, order, start: Date.now() + 500 };
  try { bc && bc.postMessage(ev); } catch (e) {}
  showDraw(ev, true);
}
function liveBar(text) { return `<div class="live"><span class="dot" aria-hidden="true"></span><div><b>Ao vivo para todos</b><span>${text}</span></div></div>`; }
function showDraw(ev, mine) {
  const g = GAMES.find((x) => x.id === ev.game), order = ev.order; S.game = g; S.draw = order;
  const row = (i) => `<div class="row drow ${i < g.max ? "in" : ""}"><span class="pos">${i < g.max ? i + 1 : i - g.max + 1}</span><span class="dslot" id="ds${i}"><span class="av ghost" style="width:38px;height:38px">?</span><span class="nm muted">Sorteando...</span></span><span class="pill ${i < g.max ? "vai" : "pend"}">${i < g.max ? "Joga" : "Fila"}</span></div>`;
  openSheet(`
    <h3 class="title t-m" style="margin-bottom:10px">Sorteio dos jogadores</h3>
    ${liveBar(mine ? "Você iniciou o sorteio. Todos estão vendo agora." : "Sorteio iniciado em outro aparelho. Você está vendo ao vivo.")}
    <div class="list">${order.map((_, i) => row(i)).join("")}</div>
    <div style="margin-top:16px"><button class="btn pri" id="dgo" data-act="dgo" disabled>Sorteando...</button></div>`);
  const now = Date.now();
  order.forEach((id, i) => {
    const t0 = ev.start + 300 + i * (reduce ? 120 : 850), tEnd = t0 + (reduce ? 80 : 650);
    const lock = () => { const e = $("#ds" + i); if (!e) return; e.innerHTML = `${av(id, 38)}<span class="nm">${PPL[id].n}</span>`; if (i === order.length - 1) { const b = $("#dgo"); if (b) { b.disabled = false; b.textContent = "Começar o jogo"; } } };
    if (tEnd <= now) return lock();
    setTimeout(() => {
      const el = $("#ds" + i); if (!el) return;
      const iv = setInterval(() => { const r = order[Math.floor(Math.random() * order.length)]; const e = $("#ds" + i); if (e) e.innerHTML = `${av(r, 38)}<span class="nm">${PPL[r].n}</span>`; }, 70);
      setTimeout(() => { clearInterval(iv); lock(); vib(15); }, Math.max(0, tEnd - Date.now()));
    }, Math.max(0, t0 - now));
  });
}
function openPick() {
  const g = S.game, P = present(), y = $("#sheet").scrollTop;
  openSheet(`
    <h3 class="title t-m" style="margin-bottom:6px">Quem joga primeiro</h3>
    <p class="muted" style="font-size:14px;margin-bottom:12px">Escolha ${g.max} pessoas. Quem sobrar entra na fila, na ordem de confirmação.</p>
    <div class="list">${P.map((id) => `<button class="who-row ${S.pick.includes(id) ? "sel" : ""}" data-act="dpick" data-id="${id}" aria-pressed="${S.pick.includes(id)}">${av(id, 38)}<span class="nm">${PPL[id].n}</span></button>`).join("")}</div>
    <div style="margin-top:16px"><button class="btn pri" data-act="dpickgo" ${S.pick.length === g.max ? "" : "disabled"}>${S.pick.length === g.max ? "Começar o jogo" : `Escolhidos ${S.pick.length} de ${g.max}`}</button></div>`);
  $("#sheet").scrollTop = y;
}
function renderPlay() {
  const g = S.game;
  $("#play").innerHTML = `
    <div class="scroll">
      <header class="hdr"><div><p class="sub">Jogo da noite</p><p class="hello">${g.n}</p></div><button class="chip" data-act="exit">Sair</button></header>
      <p class="muted" style="margin:0 2px 12px;font-size:14px">Partida ${S.partida}. Toque em quem venceu.</p>
      <div class="list">${S.players.map((p) => `<button class="who-row ${S.sel === p ? "sel" : ""}" data-act="sel" data-id="${p}" aria-pressed="${S.sel === p}">${av(p, 38)}<span class="nm">${PPL[p].n}</span><span class="w">${S.wins[p] || 0}</span></button>`).join("")}</div>
      ${S.queue.length ? `<div class="sec-h" style="margin-top:18px"><h2>Fila de espera</h2><button data-act="vaga">Abrir vaga</button></div><div class="list">${S.queue.map((p, i) => `<div class="row qrow"><span class="pos">${i + 1}</span>${av(p, 32)}<span class="nm">${PPL[p].n}</span><span class="muted" style="font-size:12.5px">${i === 0 ? "próximo" : "aguarda"}</span></div>`).join("")}</div>
      <div class="rev"><h4>Quando abrir vaga</h4><div class="chips">${[["vol", "Quem quiser sai"], ["sorteio", "Sorteio"], ["poupa", "Sorteio sem o campeão"]].map(([k, l]) => `<button class="chip ${S.rev === k ? "on" : ""}" data-act="rev" data-id="${k}" aria-pressed="${S.rev === k}">${l}</button>`).join("")}</div><div class="chips" style="margin-top:8px"><button class="chip ${S.auto ? "on" : ""}" data-act="auto" aria-pressed="${S.auto}">Revezar a cada partida</button></div></div>` : ""}
      ${S.hist.length ? `<p class="hist"><b>Partidas registradas</b><br>${S.hist.map((h, i) => `${i + 1}. ${PPL[h].n} venceu`).join("<br>")}</p>` : `<p class="hist">Nenhuma partida registrada ainda.</p>`}
      <div class="cmd"><button class="btn sec" data-act="dice">Dados</button><button class="btn sec" data-act="end">Encerrar jogo</button></div>
    </div>
    <div class="foot"><button class="btn pri" data-act="reg" ${S.sel ? "" : "disabled"}>${S.sel ? "Registrar vitória de " + PPL[S.sel].n : "Escolha quem venceu"}</button></div>`;
}
const lastWinner = () => S.hist[S.hist.length - 1];
function eligible() {
  const e = S.rev === "poupa" && S.hist.length ? S.players.filter((p) => p !== lastWinner()) : [...S.players];
  return e.length ? e : [...S.players];
}
function openVaga() {
  if (!S.queue.length) return;
  const next = PPL[S.queue[0]].n;
  const skip = `<div style="margin-top:12px"><button class="btn sec" data-act="keep">Ninguém sai agora</button></div>`;
  if (S.rev === "vol") {
    openSheet(`<h3 class="title t-m" style="margin-bottom:6px">Alguém quer sair?</h3>
      <p class="muted" style="font-size:14px;margin-bottom:12px">Quem não quiser jogar esta rodada toca no próprio nome. ${next} é o próximo da fila, e quem sai vai para o fim dela.</p>
      <div class="list">${S.players.map((p) => `<button class="who-row" data-act="leave" data-id="${p}">${av(p, 38)}<span class="nm">${PPL[p].n}</span><span class="muted" style="font-size:13px">Eu saio</span></button>`).join("")}</div>${skip}`);
  } else {
    const el = eligible(), poupa = S.rev === "poupa" && S.hist.length;
    openSheet(`<h3 class="title t-m" style="margin-bottom:6px">Sorteio da vaga</h3>
      <p class="muted" style="font-size:14px;margin-bottom:12px">${next} é o próximo da fila. O sorteio escolhe quem perde a vez${poupa ? `, sem incluir ${PPL[lastWinner()].n}, campeão da rodada` : " entre todos que estão jogando"}.</p>
      <div class="stack" style="margin-bottom:14px">${el.map((p) => av(p, 40)).join("")}</div>
      <button class="btn pri" data-act="lvdraw">Sortear quem sai</button>${skip}`);
  }
}
function drawLeaver() {
  const el = eligible(), pick = el[Math.floor(Math.random() * el.length)];
  const ev = { t: "leaver", game: S.game.id, pool: el, pick, inn: S.queue[0], start: Date.now() + 400 };
  try { bc && bc.postMessage(ev); } catch (e) {}
  showLeaver(ev, true);
}
function showLeaver(ev, mine) {
  openSheet(`<h3 class="title t-m" style="margin-bottom:10px">Sorteio da vaga</h3>
    ${liveBar(mine ? "Você iniciou o sorteio. Todos estão vendo agora." : "Sorteio iniciado em outro aparelho. Você está vendo ao vivo.")}
    <div class="lvbox" id="lv"><span class="av ghost" style="width:84px;height:84px">?</span></div>
    <p class="lvt" id="lvt">Sorteando quem perde a vez...</p><div id="lvb"></div>`);
  const dur = reduce ? 200 : 1800, now = Date.now(), t0 = ev.start;
  const done = () => {
    const box = $("#lv"); if (!box) return;
    box.innerHTML = av(ev.pick, 84); $("#lvt").innerHTML = `<b>${PPL[ev.pick].n}</b> perde a vez e <b>${PPL[ev.inn].n}</b> entra.`; vib([30, 30, 50]);
    $("#lvb").innerHTML = mine ? `<div class="row2" style="margin-top:14px"><button class="btn pri" data-act="leaveok" data-id="${ev.pick}">Confirmar troca</button><button class="btn sec" data-act="keep">Manter todos</button></div>` : `<div style="margin-top:14px"><button class="btn sec" data-act="keep">Fechar</button></div>`;
  };
  if (t0 + dur <= now) return done();
  setTimeout(() => {
    const iv = setInterval(() => { const r = ev.pool[Math.floor(Math.random() * ev.pool.length)]; const b = $("#lv"); if (b) b.innerHTML = av(r, 84); }, 80);
    setTimeout(() => { clearInterval(iv); done(); }, Math.max(0, t0 + dur - Date.now()));
  }, Math.max(0, t0 - now));
}
function leave(out) {
  const inn = S.queue.shift(); S.players[S.players.indexOf(out)] = inn; S.queue.push(out);
  if (!S.played.includes(inn)) S.played.push(inn);
  if (S.sel === out) S.sel = null;
  closeSheet(); renderPlay(); toast(`${PPL[inn].n} entra no lugar de ${PPL[out].n}. ${PPL[out].n} é ${S.queue.length}º da fila.`); vib(20);
}
const PTS = [10, 7, 5, 3, 2, 1];
function standings() {
  const arr = S.played.map((p) => [p, S.wins[p] || 0]).sort((a, b) => b[1] - a[1] || PPL[a[0]].n.localeCompare(PPL[b[0]].n));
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
  const st = standings(), n = S.played.length;
  $("#summary").innerHTML = `
    <div class="scroll">
      <header class="hdr"><div><p class="sub">Resumo do jogo</p><p class="hello">${S.game.n}</p></div></header>
      <p class="muted" style="margin:0 2px 14px;font-size:14px">${S.hist.length} ${S.hist.length === 1 ? "partida jogada" : "partidas jogadas"}. A colocação final vale pontos no ranking da noite.</p>
      <div class="list">${st.map((r) => `<div class="row ${r.pos === 1 ? "first" : ""}"><span class="pos">${r.pos}</span>${av(r.id, 34)}<span class="nm">${PPL[r.id].n}${r.tie ? ' <span class="muted" style="font-weight:500;font-size:12.5px">empate</span>' : ""}</span><span class="muted" style="font-size:13px">${r.w} ${r.w === 1 ? "vitória" : "vitórias"}</span><span class="pt">+${String(r.pts).replace(".", ",")}</span></div>`).join("")}</div>
      <p class="hist">Os ${n} participantes confirmam o resultado antes de ele valer para o ranking.</p>
    </div>
    <div class="foot"><button class="btn pri" data-act="confirm">Confirmar resultado</button><button class="btn sec" data-act="back">Voltar à partida</button></div>`;
}

/* ---------- Dados ---------- */
const D = { sides: 20, qty: 2, busy: false };
function openDice() {
  openSheet(`
    <h3 class="title t-m" style="margin-bottom:12px">Dados</h3>
    <div class="dice-pick" id="dp">${[4, 6, 8, 10, 12, 20, 100].map((s) => `<button class="chip ${D.sides === s ? "on" : ""}" data-act="dside" data-id="${s}">d${s}</button>`).join("")}</div>
    <div class="qty"><button data-act="dq" data-id="-1" aria-label="Menos um dado">−</button><b id="dqn">${D.qty}</b><button data-act="dq" data-id="1" aria-label="Mais um dado">+</button><span class="muted">dados</span></div>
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
  const pod = (() => {
    const [a, b, c] = L, h = [104, 136, 92], o = [b, a, c], col = ["var(--mint)", "var(--sun)", "var(--tomato)"], n = ["2", "1", "3"];
    return `<div class="podium">${o.map(([id, pt], i) => `<div class="c">${av(id, i === 1 ? 52 : 44)}<div class="bar" style="background:${col[i]};height:${h[i]}px;${i === 2 ? "color:#fff" : ""}">${n[i]}<small>${pt} pts</small></div><span class="nmx">${PPL[id].n}</span></div>`).join("")}</div>`;
  })();
  const rows = L.slice(3).map(([id, pt, d], i) => rankRow(id, pt, d, i + 3)).join("");
  $("#v-rank").innerHTML = `
    <header class="hdr"><div><p class="hello">Placar</p><p class="sub">${S.rank === "noite" ? "Noite de 12/12" : S.rank === "mes" ? "Dezembro de 2026" : "Temporada 2026"}</p></div></header>
    <div class="seg" role="group" aria-label="Período">${seg("noite", "Noite")}${seg("mes", "Mês")}${seg("ano", "Ano")}</div>
    ${pod}<div class="list">${rows}</div>
    <p class="hist">O ranking usa a colocação final de cada jogo da noite. Empates dividem os pontos.</p>`;
}

/* ---------- Perfil ---------- */
function renderProfile() {
  const slots = ["ano", "trinca", "fogo", "dez"].map((id) => `<button class="slot" data-act="medal" data-id="${id}" aria-label="${ach(id).n}">${M(ach(id), 100)}</button>`).join("");
  $("#v-profile").innerHTML = `
    <div class="me"><div class="avwrap">${av("bruno", 96).replace('class="av"', 'class="av big"')}<span class="lvl">12</span></div>
      <div><h1 class="title t-l sh" style="color:var(--tx)">Bruno</h1><span class="tagx">Rei do Catan</span></div></div>
    <p class="muted" style="font-size:14px;margin:6px 2px 0">@brunodados</p>
    <div class="xp"><div class="bar"><i></i></div><small><span>2.840 de 3.500 XP</span><span>Nível 13 em 660 XP</span></small></div>
    <div class="stats"><div><b>84</b><span>partidas</span></div><div><b>31</b><span>vitórias</span></div><div><b>37<i class="pc">%</i></b><span>aproveitamento</span></div></div>
    <div class="sec-h"><h2>Vitrine</h2><button data-act="allach">Ver todas (${ACH.filter((a) => a.own).length} de 36)</button></div>
    <div class="slots">${slots}</div>
    <div class="sec-h"><h2>Jogo favorito</h2></div>
    <div class="fav card"><div class="cover">${GAMES[0].cv()}</div><div><b class="title" style="font-size:28px">Catan</b><span>22 partidas, 9 vitórias</span></div></div>
    ${`<div class="sec-h"><h2>Estilo</h2></div><div class="chips" id="estilos">${TEMAS.map(([k, l]) => `<button class="chip ${(document.documentElement.dataset.tema || "papel") === k ? "on" : ""}" data-act="tema" data-id="${k}" aria-pressed="${(document.documentElement.dataset.tema || "papel") === k}">${l}</button>`).join("")}</div>`}
    ${RETRO() ? `<div class="sec-h"><h2>Arte dos jogos e medalhas</h2></div><div class="chips" id="arte">${[["pixel", "Pixel"], ["orig", "Original"]].map(([k, l]) => `<button class="chip ${(PIXART() ? "pixel" : "orig") === k ? "on" : ""}" data-act="arte" data-id="${k}" aria-pressed="${(PIXART() ? "pixel" : "orig") === k}">${l}</button>`).join("")}</div>` : ""}
    ${`<div class="sec-h"><h2>Sons</h2></div><div class="chips" id="sons">${[["on", "Ligados"], ["off", "Desligados"]].map(([k, l]) => `<button class="chip ${(window.__sfx.ligado() ? "on" : "off") === k ? "on" : ""}" data-act="som" data-id="${k}" aria-pressed="${(window.__sfx.ligado() ? "on" : "off") === k}">${l}</button>`).join("")}</div>`}
    ${document.documentElement.dataset.tema ? "" : `<div class="sec-h"><h2>Cor do tema</h2></div><div class="chips" id="cores">${["noite", "feltro", "vinho"].map((k) => `<button class="chip ${document.documentElement.dataset.cor === k ? "on" : ""}" data-act="cor" data-id="${k}" aria-pressed="${document.documentElement.dataset.cor === k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div>`}
    <div class="sec-h"><h2>Nome do grupo</h2></div>
    <div class="card cfgcard"><label class="fld"><span>Aparece no início, ao lado da temporada</span><input id="gnome" type="text" maxlength="30" value="${gname().replace(/"/g, "&quot;")}" placeholder="${GN_PAD}" autocomplete="off"></label><button class="btn sec" data-act="gsave">Salvar nome</button><p class="note" style="margin:8px 0 0">No app real, só os admins editam.</p></div>
    ${(sessao() || CONTAS[0]).id === "bruno" ? convCard() : ""}
    <div class="sec-h"><h2>Conta</h2></div>
    <div class="card cfgcard"><div class="lg-conta static"><span class="lg-av">${(sessao() || CONTAS[0]).nome[0]}</span><span><b>${(sessao() || CONTAS[0]).nome}</b><small>${(sessao() || CONTAS[0]).email}</small></span></div><p class="note" style="margin:10px 0 12px">Conectado com Google. Você continua conectado neste aparelho até sair.</p><button class="btn sec" data-act="lgsair">Sair da conta</button></div>
    <p class="vers">Versão ${window.__VERSAO || "dev"} · estilo ${(TEMAS.find(([k]) => k === (document.documentElement.dataset.tema || "papel")) || [0, "Papel"])[1]}</p>
    <div style="margin-top:18px"><button class="btn sec" data-act="demo">Ver desbloqueio de conquista lendária</button></div>`;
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
    ${a.own ? (a.by.length ? `<div class="appr" style="display:flex;gap:10px;justify-content:center;align-items:center;margin-top:12px;font-size:13px"><span class="stack">${a.by.map((p) => av(p, 26)).join("")}</span><span class="muted">Aprovada por ${list(a.by.map((p) => PPL[p].n))}</span></div>` : `<p class="muted" style="text-align:center;font-size:13px;margin-top:8px">Concedida automaticamente pelo sistema.</p>`)
      : a.prog ? `<div class="xp" style="margin:14px 0 0"><div class="bar"><i style="width:${(a.prog[0] / a.prog[1]) * 100}%"></i></div><small><span>${a.prog[0]} de ${a.prog[1]}</span><span>Faltam ${a.prog[1] - a.prog[0]}</span></small></div>` : `<p class="muted" style="text-align:center;font-size:13px;margin-top:8px">Precisa da aprovação dos jogadores presentes.</p>`}
    <p class="hint" style="text-align:center">Arraste a medalha para girar. Toque duas vezes para voltar à frente.</p>`);
  stage3D($("#tl"), a, 230, !a.own);
}
let m3 = null;
function kill3D() { if (m3) { m3.dispose(); m3 = null; } }
const SHAPE = { common: "circle", rare: "shield", epic: "hex", legend: "burst" };
function stage3D(el, a, size, locked) {
  kill3D();
  const fallback = () => { el.className = "tilt"; el.style.height = ""; el.innerHTML = `<div class="in">${M(a, size, locked)}<div class="glare"></div></div>`; bindTilt(el); };
  if (locked || !window.Medal3D) return fallback();
  el.style.height = size + "px";
  const svg = sticker(a.ic, a.r, 1024, false, 0);
  m3 = window.Medal3D.mount(el, { svg, shape: SHAPE[a.r], rarity: a.r, style: "sticker", size, pixel: PIXART() ? 0.5 : 0 });
  if (!m3) fallback();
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
  const confetti = (() => {
    const c = ["#FFC72C", "#6EE0B0", "#fff", "#FF5238", "#FF8FB8", "#8FB4FF"]; let s0 = 11; const r = () => ((s0 = (s0 * 16807) % 2147483647) / 2147483647); let h = "";
    const shape = (z, col, t) => t === 0 ? `width:${z}px;height:${z * .5}px;background:${col};border-radius:2px` : t === 1 ? `width:${z * .8}px;height:${z * .8}px;background:${col};border-radius:50%` : `width:${z * .7}px;height:${z * .7}px;background:${col};clip-path:polygon(50% 0,100% 100%,0 100%)`;
    /* Antes: o raio do estouro (até 260px) valia igual em qualquer direção, então boa parte do confete descia até
       a altura do título. Depois: o estouro é mais comprido para os lados e para cima do que para baixo, para
       abrir ao redor da medalha sem cobrir o nome da conquista logo abaixo dela. */
    for (let i = 0; i < 28; i++) { const ang = (i / 28) * Math.PI * 2 + r() * .3, d = 90 + r() * 110, z = 9 + r() * 10, col = c[Math.floor(r() * c.length)];
      const sin = Math.sin(ang), stretch = sin > 0 ? .55 : 1;
      h += `<i class="bu" style="${shape(z, col, i % 3)};--bx:${Math.cos(ang) * d}px;--by:${sin * d * stretch - 30}px;--rot:${Math.round(r() * 720)}deg"></i>`; }
    for (let i = 0; i < 44; i++) { const z = 8 + r() * 10, col = c[Math.floor(r() * c.length)];
      h += `<i class="fa" style="${shape(z, col, i % 3)};left:${(r() * 100).toFixed(1)}%;--dx:${Math.round((r() - .5) * 90)}px;--rot:${Math.round(360 + r() * 700)}deg;animation-duration:${(3.4 + r() * 3).toFixed(2)}s;animation-delay:-${(r() * 6).toFixed(2)}s"></i>`; }
    return `<div class="conf" aria-hidden="true">${h}</div>`; })();
  const big = a.r === "legend" ? 250 : 210;
  const info = `<p class="small">Conquista desbloqueada</p><h2 class="title">${a.n}</h2><p>${a.d}</p>
    <div class="meta"><span class="gem"></span><span><b>${RARN[a.r]}.</b> ${a.pct}</span></div>
    <div class="appr">${a.by.length ? `<span class="stack">${a.by.map((p) => av(p, 26)).join("")}</span><span>Aprovada por ${list(a.by.map((p) => PPL[p].n))}</span>` : `<span>Concedida automaticamente pelo sistema.</span>`}</div>`;
  $("#unlock").innerHTML = `<div class="rays"></div>${confetti}
    <div class="scroll"><div id="ut" class="m3dwrap"></div>
    <div class="card">${info}</div><p class="hint">Arraste a medalha para girar.</p></div>
    <div class="foot"><button class="btn pri" data-act="uprof">Ver no perfil</button><button class="btn sec" data-act="ushare">Compartilhar</button></div>`;
  $("#toast").classList.remove("on"); layer("unlock", true); sfx("win"); stage3D($("#ut"), a, big, false); vib(a.r === "legend" ? [60, 40, 60, 40, 120] : [40, 30, 40]);
}

/* ---------- Folha e eventos ---------- */
function openSheet(html) { $("#toast").classList.remove("on"); $("#sheet").innerHTML = `<div class="grab"></div>${html}`; $("#scrim").classList.add("on"); $("#sheet").classList.add("on"); $("#sheet").scrollTop = 0; }
function closeSheet() { kill3D(); if (S.pv && shJ) { shJ.unpreview(); } S.pv = null; $("#scrim").classList.remove("on"); $("#sheet").classList.remove("on"); }
$("#scrim").addEventListener("click", () => { const f = $("#fdone"); closeSheet(); if (f) refreshPool(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { const f = $("#fdone"); closeSheet(); if (f) refreshPool(); } });
const rerender = () => { RENDER[S.tab](); };

app.addEventListener("input", (e) => {
  if (!e.target.closest("#v-config")) return;
  if (e.target.id === "cfPlace" && !hostTouched) { const h = suggestHost(e.target.value); if (h && $("#cfHost").value !== h) { $("#cfHost").value = h; const f = $("#cfHost").closest(".fld"); f.classList.remove("flash"); void f.offsetWidth; f.classList.add("flash"); } }
  if (e.target.id === "cfDl" || e.target.id === "cfDlT") dlTouched = true;
  if (e.target.id === "cfDate" && !S.ev && !dlTouched && e.target.value) { const d = pd(e.target.value); d.setDate(d.getDate() - 1); $("#cfDl").value = isoD(d); }
  updateCfg();
});
app.addEventListener("change", (e) => { if (e.target.id === "cfHost") hostTouched = true; if (e.target.closest("#v-config")) updateCfg(); });
app.addEventListener("click", (e) => {
  const t = e.target.closest("[data-go],[data-act]"); if (!t) return;
  if (t.dataset.go) { closeSheet(); layer("play", false); layer("summary", false); layer("unlock", false); return go(t.dataset.go); }
  const id = t.dataset.id, F = S.F;
  switch (t.dataset.act) {
    case "rsvp": { if (S.tab === "home") { const t = $("#tkH"); t && t.click(); break; } const st = S.m.bruno.st; if (st === "vai") setMine("pend"); else setMine("vai"); rerender(); break; }
    case "rsvpno": if (S.tab === "home") shakeNo(); else { setMine("nao"); rerender(); } break;
    case "undo": if (S.tab === "home") S.fx = "stubin"; setMine("pend"); rerender(); break;
    case "room": if (EV().cancelled) break; S.open = !S.open; if (!S.open) S.carry = null; rerender(); toast(S.open ? "Sala aberta" : "Sala fechada"); break;
    case "member": { const m = S.m[id]; openSheet(`<h3 class="title t-m" style="margin-bottom:6px">${PPL[id].n}</h3><p class="muted" style="font-size:14px;margin-bottom:12px">${stText(id)}. Como admin, você pode alterar a resposta dela.</p><div class="cmd1"><button class="btn pri" data-act="mset" data-id="${id}|vai">Marcar que vai</button><button class="btn sec" data-act="mset" data-id="${id}|nao">Marcar que não vai</button><button class="btn sec" data-act="mset" data-id="${id}|pend">Voltar para sem resposta</button></div>`); break; }
    case "mset": { const [pid, st] = id.split("|"); setStatus(pid, st); closeSheet(); rerender(); toast(`${PPL[pid].n}: ${{ vai: "vai", nao: "não vai", pend: "sem resposta" }[st]}`); break; }
    case "draw": runDraw(); break;
    case "drawpick": S.pick = []; openPick(); break;
    case "dpick": S.pick = S.pick.includes(id) ? S.pick.filter((x) => x !== id) : S.pick.length < S.game.max ? [...S.pick, id] : S.pick; openPick(); break;
    case "dpickgo": { const P = present(); closeSheet(); beginPlay(S.pick, P.filter((x) => !S.pick.includes(x))); break; }
    case "dgo": { const g = S.game; closeSheet(); beginPlay(S.draw.slice(0, g.max), S.draw.slice(g.max)); break; }
    case "carryok": { const o = carryOrder(); closeSheet(); beginPlay(o.players, o.queue); break; }
    case "vwg": S.vw.games = id; saveVw(); renderGames(); break;
    case "vws": S.vw.spin = id; saveVw(); renderSpin(); break;
    case "gpg": if (shJ) { shJ.setPage(shJ.page() + +id); shCtl(); } break;
    case "shin": { const g = GAMES.find((x) => x.id === id); shJ.addMesa(id, gShelf(g)); closeSheet(); break; }
    case "shout": shJ.removeMesa(id); closeSheet(); break;
    case "mesaclr": shJ.clearMesa(); S.mesaIds = []; shCtl(); break;
    case "mesaplay": { const ids = shJ.mesa(); if (ids.length === 1) startGame(ids[0]); else openSheet(`<h3 class="title t-m" style="margin-bottom:6px">Qual começa?</h3><p class="muted" style="font-size:14px;margin-bottom:12px">Os outros ficam na mesa para depois.</p><div class="list">${ids.map((x) => { const g = GAMES.find((y) => y.id === x); return `<button class="who-row" data-act="play" data-id="${x}"><span class="nm">${g.n}</span><span class="muted" style="font-size:13px">${g.dur} min</span></button>`; }).join("")}</div>`); break; }
    case "repprev": repeatPrev(); break;
    case "usePlace": { const x = S.places[+id], fl = (i, v) => { const el = $("#" + i); if (el && el.value !== String(v)) { el.value = v; const f = el.closest(".fld"); if (f) { f.classList.remove("flash"); void f.offsetWidth; f.classList.add("flash"); } } }; fl("cfPlace", x.name); fl("cfAddr", x.address); fl("cfMap", x.map); fl("cfHost", x.host); hostTouched = true; updateCfg(); toast(`${x.name}: o anfitrião é ${PPL[x.host].n}.`); break; }
    case "cfsave": saveCfg(); break;
    case "cancelask": cancelAsk(); break;
    case "endask": endAsk(); break;
    case "endok": endNight(); break;
    case "newnight": go("config"); break;
    case "another": S.prevEv = { ...S.ev, updated: "" }; S.ev = null; S.open = false; S.carry = null; MEMBERS.forEach((x) => { S.m[x] = x === "bruno" ? { st: "pend", admin: true } : { st: "pend" }; }); go("config"); break;
    case "cancelok": EV().cancelled = true; EV().updated = `hoje, ${hm()} por Bruno`; S.open = false; S.carry = null; closeSheet(); go("home"); vib([40, 40, 40]); break;
    case "reactivate": EV().cancelled = false; rerender(); toast("Noite reativada. O grupo foi avisado."); break;
    case "vaga": openVaga(); break;
    case "rev": S.rev = id; renderPlay(); break;
    case "auto": S.auto = !S.auto; renderPlay(); break;
    case "lvdraw": drawLeaver(); break;
    case "leaveok": leave(id); break;
    case "keep": closeSheet(); break;
    case "leave": leave(id); break;
    case "leaverand": leave(S.players[Math.floor(Math.random() * S.players.length)]); break;
    case "gf": S.gf = id; renderGames(); break;
    case "game": openGame(id); break;
    case "filters": openFilters(); break;
    case "fp": F.players = Math.min(10, Math.max(1, nPlayers() + +id)); refreshPool(); openFilters(); break;
    case "fd": F.dur = +id; refreshPool(); openFilters(); break;
    case "fl": F.diff = F.diff.includes(id) ? F.diff.filter((x) => x !== id) : [...F.diff, id]; refreshPool(); openFilters(); break;
    case "fc": F.cat = F.cat.includes(id) ? F.cat.filter((x) => x !== id) : [...F.cat, id]; refreshPool(); openFilters(); break;
    case "fo": F.owner = !F.owner; refreshPool(); openFilters(); break;
    case "fclear": S.F = { players: null, dur: 0, diff: [], cat: [], owner: false, queue: false }; refreshPool(); openFilters(); break;
    case "fq": F.queue = !F.queue; refreshPool(); openFilters(); break;
    case "fdone": closeSheet(); refreshPool(); break;
    case "spin": spin(); break;
    case "play": startGame(id); break;
    case "sel": S.sel = id; renderPlay(); break;
    case "reg": { const p = S.sel; S.wins[p] = (S.wins[p] || 0) + 1; S.hist.push(p); S.partida++; S.sel = null; renderPlay(); toast(`Partida ${S.hist.length} registrada: ${PPL[p].n} venceu`); vib(25); if (S.queue.length && S.auto) setTimeout(openVaga, 450); break; }
    case "exit": layer("play", false); break;
    case "end": if (!S.hist.length) return toast("Registre ao menos uma partida antes de encerrar"); renderSummary(); layer("summary", true); break;
    case "back": layer("summary", false); break;
    case "confirm": { S.carry = { players: [...S.players], queue: [...S.queue] }; const st = standings(); S.night.push({ n: S.game.n, np: S.hist.length, top: PPL[st[0].id].n, pts: String(st[0].pts).replace(".", ",") }); layer("summary", false); layer("play", false); go("night"); toast("Resultado confirmado"); setTimeout(() => showUnlock("revanche"), 500); break; }
    case "dice": openDice(); break;
    case "dside": D.sides = +id; $$("#dp .chip").forEach((c) => c.classList.toggle("on", +c.dataset.id === D.sides)); break;
    case "dq": D.qty = Math.min(6, Math.max(1, D.qty + +id)); $("#dqn").textContent = D.qty; break;
    case "droll": roll(); break;
    case "rk": S.rank = id; renderRank(); break;
    case "medal": openMedal(id); break;
    case "allach": allAch(); break;
    case "demo": showUnlock("ano"); break;
    case "lggoogle": lgContas(); break;
    case "lgconta": lgEntrar(CONTAS.find((c) => c.id === id)); break;
    case "lgoutra": renderLogin("entrada"); lgContas(); break;
    case "cvnovo": novoConvite(); renderProfile(); toast("Link novo gerado. O anterior deixou de valer."); break;
    case "cvdias": try { localStorage.setItem(CVDK, id); } catch (e) {} renderProfile(); toast(`Os próximos links valem por ${id} dias.`); break;
    case "cvcopy": copiarConvite(); break;
    case "lgsair": lgSair(); break;
    case "lgsairok": setSessao(null); closeSheet(); CONTAS.find((c) => c.id === "marina").convidado = false; renderLogin("entrada"); break;
    case "gsave": { const v = ($("#gnome").value || "").trim().slice(0, 30); try { if (v) localStorage.setItem(GNK, v); else localStorage.removeItem(GNK); } catch (e) {} renderProfile(); renderHome(); toast(v ? "Nome do grupo salvo" : "Voltou ao nome padrão"); break; }
    case "tema": { const d = document.documentElement; if (id === "papel") delete d.dataset.tema; else d.dataset.tema = id; try { localStorage.setItem("nj-tema", id); } catch (e) {} const mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.content = TEMA_COR[id] || TEMA_COR.papel; buildNav(); go(S.tab); window.__retroScan && window.__retroScan(); sfx("coin"); break; }
    case "arte": { if (id === "orig") document.documentElement.dataset.arte = "orig"; else delete document.documentElement.dataset.arte; try { localStorage.setItem("nj-arte", id); } catch (e) {} go(S.tab); window.__retroScan && window.__retroScan(); sfx("tap"); break; }
    case "som": { window.__sfx.set(id === "on"); renderProfile(); sfx("tap"); break; }
    case "cor": document.documentElement.dataset.cor = id; try { localStorage.setItem("nj-cor", id); } catch (e) {} renderProfile(); break;
    case "uprof": layer("unlock", false); go("profile"); break;
    case "ushare": toast("Imagem do resultado pronta para compartilhar"); break;
  }
});

buildNav();
window.__app = { S, PPL, MEMBERS, av, M, ach, RANK, WDS, MO, hT, go, toast, going, pending, evDate, EV, rankRow, sfx, renderHome, gname, openSheet, closeSheet };
window.__sh = { J: () => shJ, S: () => shS };

/* ---------- Login (simulado: não fala com o Google) ---------- */
const SESK = "nj-sessao";
const CONTAS = [
  { id: "bruno", nome: "Bruno", email: "bruno.dados@gmail.com", convidado: true },
  { id: "marina", nome: "Marina Souza", email: "marina.souza@gmail.com", convidado: false },
];
const sessao = () => { try { return JSON.parse(localStorage.getItem(SESK) || "null"); } catch (e) { return null; } };
const setSessao = (c) => { try { c ? localStorage.setItem(SESK, JSON.stringify({ id: c.id, email: c.email, nome: c.nome, desde: new Date().toISOString().slice(0, 10) })) : localStorage.removeItem(SESK); } catch (e) {} };
/* convite: link com código, vale 7 dias e serve para o grupo todo (simulação: o app real valida no servidor) */
const CVK = "nj-convite", CVDK = "nj-convite-dias", CVOPC = [3, 7, 30];
const cvDias = () => { try { const d = +localStorage.getItem(CVDK); return CVOPC.includes(d) ? d : 7; } catch (e) { return 7; } };
const CVFMT = /^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/;
const convBruto = () => { try { return JSON.parse(localStorage.getItem(CVK) || "null"); } catch (e) { return null; } };
const convAtual = () => { const c = convBruto(); return c && c.exp > Date.now() ? c : null; };
const convFalta = (c) => Math.max(1, Math.ceil((c.exp - Date.now()) / 864e5));
function novoConvite() {
  const al = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; let c = "";
  for (let i = 0; i < 8; i++) c += al[Math.floor(Math.random() * al.length)] + (i === 3 ? "-" : "");
  const v = { code: c, exp: Date.now() + cvDias() * 864e5 };
  try { localStorage.setItem(CVK, JSON.stringify(v)); } catch (e) {} return v;
}
const convUrl = (code) => `${location.href.split(/[?#]/)[0]}?convite=${code}`;
const convZap = (code) => `https://wa.me/?text=${encodeURIComponent(`Entre na ${gname()}, o nosso grupo de jogos: ${convUrl(code)}`)}`;
const convVence = (c) => { const d = new Date(c.exp); return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`; };
const CV_URL = (() => { try { return new URLSearchParams(location.search).get("convite"); } catch (e) { return null; } })();
const CV_OK = !!CV_URL && CVFMT.test(CV_URL.toUpperCase());
function convCard() {
  const velho = !convAtual() ? convBruto() : null;
  const c = convAtual() || novoConvite();
  const dias = `<div class="cvdias"><span>Vale por</span><div class="chips">${CVOPC.map((d) => `<button class="chip sm ${cvDias() === d ? "on" : ""}" data-act="cvdias" data-id="${d}" aria-pressed="${cvDias() === d}">${d} dias</button>`).join("")}</div></div>`;
  const f = convFalta(c);
  return `<div class="sec-h"><h2>Convidar para o grupo</h2></div>
    <div class="card cfgcard">${velho ? `<p class="lg-warn" id="cvrenovou" style="margin:0 0 12px">O link anterior venceu em ${convVence(velho)}. Já geramos um novo, pronto para copiar.</p>` : ""}
      <label class="fld"><span>Link de convite do grupo</span><input id="cvlink" type="text" readonly value="${convUrl(c.code)}"></label>
      <div class="cmd1"><button class="btn pri" data-act="cvcopy">Copiar link</button><a class="btn sec" id="cvzap" href="${convZap(c.code)}" target="_blank" rel="noopener">Enviar pelo WhatsApp</a></div>
      <p class="note" id="cvinfo" style="margin:10px 0 0">É um link só para o grupo todo. Vale até ${convVence(c)}, faltam ${f} ${f === 1 ? "dia" : "dias"}. Quando vencer, um novo é gerado sozinho na próxima vez que você abrir esta tela.</p>
      ${dias}<button class="linkbtn" data-act="cvnovo">Gerar outro agora (cancela este)</button></div>`;
}
const GLOGO = `<svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
let loginTo = 0;
function renderLogin(step = "entrada", conta = null) {
  const hero = `<div class="lg-hero" aria-hidden="true"><span style="--r:-9deg">${sticker("swords", "common", 96, false, 0)}</span><span style="--r:4deg">${sticker("d20", "epic", 132, false, 0)}</span><span style="--r:11deg">${sticker("crown", "rare", 96, false, 0)}</span></div>`;
  const nome = gname();
  let body;
  if (step === "negado") {
    body = `<div class="lg-body"><h1 class="title t-l sh">Esta conta ainda não está no grupo</h1>
      <p class="lg-p">${conta.email} não tem convite para ${nome.replace(/[<>&"]/g, "")}. Peça a um admin o link de convite no grupo do WhatsApp e abra o link neste aparelho.</p></div>
      <div class="lg-act"><button class="btn pri" data-act="lgoutra">Entrar com outra conta</button></div>`;
  } else if (step === "entrando") {
    body = `<div class="lg-body"><h1 class="title t-l sh">Entrando</h1><p class="lg-p">Conferindo o convite de ${conta.email}.</p><div class="lg-spin" aria-hidden="true"></div></div><div class="lg-act"></div>`;
  } else {
    const inv = CV_OK ? { e: "Você foi convidado", t: "Entre<br>para o<br>grupo", p: `Use sua conta Google para entrar em ${nome.replace(/[<>&"]/g, "")}. Depois do primeiro acesso você continua conectado neste aparelho.` }
      : { e: nome.replace(/[<>&"]/g, ""), t: "A mesa<br>está<br>armada", p: "Entre para confirmar presença, sortear o jogo da noite e acompanhar o placar do grupo." };
    const ruim = CV_URL && !CV_OK ? `<p class="lg-warn" role="alert">Este link de convite não vale mais. Peça um novo a um admin.</p>` : "";
    body = `<div class="lg-body"><p class="lg-eyebrow">${inv.e}</p><h1 class="title t-xl sh">${inv.t}</h1>
      <p class="lg-p">${inv.p}</p>${ruim}</div>
      <div class="lg-act"><button class="btn gbtn" data-act="lggoogle">${GLOGO}<span>Entrar com Google</span></button>
      <p class="lg-fine">${CV_OK ? "Ao entrar você aceita fazer parte deste grupo." : "Só entra quem foi convidado. Depois do primeiro acesso você continua conectado neste aparelho, sem pedir senha de novo."}</p></div>`;
  }
  $("#login").innerHTML = `<div class="scroll lg">${hero}${body}</div>`;
  layer("login", true);
}
function lgContas() {
  openSheet(`<h3 class="title t-m" style="margin-bottom:2px">Escolha uma conta</h3><p class="muted" style="font-size:14px;margin-bottom:12px">para continuar em Noite de Jogos</p>
    <div class="lg-contas">${CONTAS.map((c) => `<button class="lg-conta" data-act="lgconta" data-id="${c.id}"><span class="lg-av">${c.nome[0]}</span><span><b>${c.nome}</b><small>${c.email}</small></span></button>`).join("")}</div>
    <p class="hint" style="text-align:center">Simulação do seletor de contas do Google. No app real, essa janela é do próprio Google.</p>`);
}
function lgEntrar(c) {
  closeSheet(); renderLogin("entrando", c);
  clearTimeout(loginTo);
  loginTo = setTimeout(() => {
    let novo = false;
    if (!c.convidado && CV_OK) { c.convidado = true; novo = true; }
    if (!c.convidado) return renderLogin("negado", c);
    setSessao(c); layer("login", false); go(S.tab || "home");
    toast(novo ? `Você entrou no grupo, ${c.nome.split(" ")[0]}. Continua conectado neste aparelho.` : `Bem-vindo, ${c.nome.split(" ")[0]}. Você continua conectado neste aparelho.`); vib(30);
  }, reduce ? 150 : 900);
}
function copiarConvite() {
  const venceu = !convAtual(), c = convAtual() || novoConvite(); if (venceu) renderProfile();
  const ok = () => toast("Link copiado. Cole no grupo do WhatsApp.");
  const velho = () => { const i = $("#cvlink"); i.select(); i.setSelectionRange(0, 99999); try { document.execCommand("copy") ? ok() : toast("Segure o link para copiar."); } catch (e) { toast("Segure o link para copiar."); } };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(convUrl(c.code)).then(ok, velho); else velho();
}
function lgSair() {
  openSheet(`<h3 class="title t-m" style="margin-bottom:6px">Sair da conta?</h3><p class="muted" style="font-size:14px;margin-bottom:14px">Neste aparelho você precisará entrar com o Google de novo. Seus dados e conquistas continuam guardados no grupo.</p><div class="cmd1"><button class="btn danger" data-act="lgsairok">Sair</button><button class="btn sec" data-act="keep">Voltar</button></div>`);
}

const h0 = location.hash.slice(1);
go(VIEWS.includes(h0) ? h0 : "home");
if (!sessao()) renderLogin("entrada");
})();
