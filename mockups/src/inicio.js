/* Mockup do novo "Início" (inicio-novo.html). Reorganiza a tela inicial depois do render original, com dados de exemplo.
   Estados: sem noite marcada, noite marcada, sala aberta. Versões: A (enxuta), B (completa) e C (organizada). Não faz parte do app normal. */
(() => {
const R = { estado: "marcada", papel: "membro", versao: "B", pendAberto: false, recapAberto: false, sel: null, enviada: null, feito: new Set(), dado: 1, rot: [0, 0], ev: null, bruno: null };
const HOJE = new Date(2026, 11, 14);
const OPCOES = [{ id: "d19", d: "SÁB", n: "19", v: 3 }, { id: "d26", d: "SÁB", n: "26", v: 2 }, { id: "d27", d: "DOM", n: "27", v: 0 }];
const $ = (s, r = document) => r.querySelector(s);
let A = null;

const plural = (n, u, p) => `${n} ${n === 1 ? u : p}`;
const diasAte = (d) => Math.round((d - HOJE) / 864e5);

/* ---------- peças ---------- */
function cabecalho(kick, titulo, sub) {
  return `<header class="hdr x-hdr"><div><p class="x-kick">${kick}</p><p class="hello">${titulo}</p>${sub ? `<p class="sub">${sub}</p>` : ""}</div><button data-go="profile" aria-label="Meu perfil">${A.av("bruno", 48)}</button></header>`;
}
function dado() {
  const n = R.dado, rx = { 1: 0, 6: 0, 3: 0, 4: 0, 5: -90, 2: 90 }[n], ry = { 1: 0, 6: 180, 3: -90, 4: 90, 5: 0, 2: 0 }[n];
  return `<button class="x-die" data-x="dado" aria-label="Rolar o dado"><span class="x-cube" style="transform:rotateX(${rx + R.rot[0]}deg) rotateY(${ry + R.rot[1]}deg)">${[1, 6, 3, 4, 5, 2].map((f, i) => `<i class="f f${f}" data-f="${f}"></i>`).join("")}</span></button>`;
}
function pessoas(modo) {
  const S = A.S, ids = A.MEMBERS, g = A.going();
  let texto;
  if (modo === "grupo") texto = `<b>7 no grupo</b><span>Ana, Carla e mais 4 jogaram na última noite</span>`;
  else if (modo === "sala") texto = `<b>${g.length} na sala agora</b><span>${A.S.ev ? A.S.ev.place : ""}</span>`;
  else { const p = A.pending().map((id) => (id === "bruno" ? "você" : A.PPL[id].n)); texto = `<b>${g.length} de 7 confirmados</b><span>${p.length === 0 ? "todo mundo respondeu" : p.length > 3 ? "faltam " + plural(p.length, "pessoa", "pessoas") : "faltam " + p.join(", ").replace(/, ([^,]*)$/, " e $1")}</span>`; }
  const stack = ids.map((id) => { const st = modo === "grupo" ? "" : (S.m[id] || {}).st; return `<span class="x-p ${st === "vai" ? "vai" : st === "nao" ? "nao" : st === "pend" ? "pend" : ""}">${A.av(id, 34)}</span>`; }).join("");
  return `<div class="x-people"><div class="x-stack">${stack}</div><div class="x-ptx">${texto}</div>${R.versao !== "A" ? dado() : ""}</div>`;
}
function recap() {
  return `<section class="card x-recap"><div class="x-recap-top"><span class="x-tag">Última noite</span><span class="x-dt">5 de dezembro, Casa da Ana</span></div>
    <div class="x-champ"><div class="x-champ-av">${A.av("diego", 64)}<span class="x-crown">${A.M(A.ach("ano"), 36)}</span></div><div><b>Diego</b><span>campeão da noite, 24 pontos</span></div></div>
    <div class="x-mini"><div><i style="--w:100%"></i><span>Diego</span><b>24</b></div><div><i style="--w:79%"></i><span>Carla</span><b>19</b></div><div><i style="--w:62%"></i><span>Ana</span><b>15</b></div></div>
    <div class="x-chips"><span>4 jogos</span><span>6 pessoas</span><span>4h10 de mesa</span></div>
    <div class="x-recap-foot"><span class="x-got">${A.M(A.ach("emalta"), 30)}${A.M(A.ach("dez"), 30)}<em>2 conquistas liberadas</em></span><button class="chip sm" data-go="rank">Resultados</button></div></section>`;
}
function sugerir() {
  const ops = OPCOES.map((o) => { const v = o.v + (R.enviada === o.id ? 1 : 0); return `<button class="x-date ${R.sel === o.id ? "on" : ""} ${R.enviada === o.id ? "sent" : ""}" data-x="data" data-id="${o.id}" aria-pressed="${R.sel === o.id}"><small>${o.d}</small><b>${o.n}</b><span>dez</span><em>${v ? plural(v, "voto", "votos") : "sem votos"}</em></button>`; }).join("");
  const enviada = R.enviada && R.sel === R.enviada;
  return `<section class="card x-sug"><h3>Quando vai ser a próxima?</h3><p>Sugira uma data ao anfitrião. Ele vê o que o grupo prefere antes de marcar.</p><div class="x-dates">${ops}</div>
    ${enviada ? `<div class="x-ok"><b>Sugestão enviada</b><span>O anfitrião foi avisado.</span><button class="x-link" data-x="desfazer">Mudar</button></div>` : `<button class="btn pri" data-x="enviar" ${R.sel ? "" : "disabled"}>${R.sel ? "Sugerir esta data" : "Escolha uma data"}</button>`}</section>`;
}
function anfitriao() {
  const lin = OPCOES.filter((o) => o.v).map((o) => `<div class="x-sg"><span class="x-sgd"><small>${o.d}</small><b>${o.n}</b></span><div><b>${o.d === "SÁB" ? "Sábado" : "Domingo"}, ${o.n} de dezembro</b><span>${plural(o.v, "pessoa prefere", "pessoas preferem")}</span></div><button class="chip sm" data-act="newnight">Usar</button></div>`).join("");
  return `<section class="card x-host"><h3>Marcar a próxima noite</h3><p>O grupo já sugeriu datas.</p><div class="x-sgs">${lin}</div><button class="btn pri" data-act="newnight">Marcar uma noite</button></section>`;
}
function aoVivo() {
  const g = A.going();
  return `<section class="card x-live"><div class="x-live-top"><span class="x-dot"></span><b>Sala aberta</b><span>${A.S.ev.place}</span></div>
    <div class="x-live-who">${g.map((id) => `<span><i class="x-lv">${A.av(id, 40)}</i><em>${A.PPL[id].n}</em></span>`).join("")}</div>
    <div class="x-live-now"><div class="x-live-cv">${A.M(A.ach("trinca"), 40)}</div><div><small>Agora na mesa</small><b>Azul, partida 2</b><span>Diego está na frente</span></div></div>
    <div class="row2"><button class="btn pri" data-go="night">Entrar na sala</button><button class="btn sec" data-go="spin">Sortear jogo</button></div></section>`;
}
function itensPend() {
  const S = A.S, itens = [];
  if (R.estado === "marcada" && S.m.bruno.st === "pend") itens.push({ id: "pres", ic: "maratona", t: "Confirmar presença", m: "até sexta, 19h", b: "Confirmar", act: "rsvp" });
  itens.push({ id: "v1", ic: "emalta", t: "Validar conquista da Ana", m: "Em Alta, 2 de 3 aprovaram", b: "Validar" });
  itens.push({ id: "v2", ic: "dez", t: "Validar conquista da Carla", m: "Dez na Conta, 1 de 3", b: "Validar" });
  itens.push({ id: "r1", ic: "trinca", t: "Aprovar mudança de regra", m: "Pontos do ranking, proposta da Ana", b: "Ver" });
  return itens.filter((i) => !R.feito.has(i.id));
}
function paraVoce() {
  const abertos = itensPend();
  const cards = abertos.map((i) => `<article class="card x-todo"><span class="x-todo-ic">${A.M(A.ach(i.ic) || A.ach("emalta"), 42)}</span><div><b>${i.t}</b><span>${i.m}</span></div>${i.act ? `<button class="btn pri sm" data-act="${i.act}">${i.b}</button>` : `<button class="btn pri sm" data-x="feito" data-id="${i.id}">${i.b}</button>`}</article>`).join("");
  return `<div class="sec-h"><h2>Pra você <span class="x-count ${abertos.length ? "" : "zero"}">${abertos.length}</span></h2></div>${abertos.length ? `<div class="x-strip">${cards}</div>` : `<div class="card x-vazio"><b>Tudo em dia</b><span>Nada esperando por você agora.</span></div>`}`;
}
function retrato() {
  const S = A.S;
  return `<div class="sec-h"><h2>Seu momento</h2></div><div class="x-bento">
    <article class="card x-t x-t1"><small>No mês</small><div class="x-big"><b>3º</b><em class="dn">caiu 1</em></div><div class="x-bar"><i style="width:92%"></i></div><span>faltam 2 pontos para o 2º lugar</span></article>
    <article class="card x-t x-t2"><small>Sequência</small><div class="x-big"><b>4</b><span class="x-fl">${A.M(A.ach("fogo"), 40)}</span></div><span>noites seguidas</span></article>
    <article class="card x-t x-t3"><span class="x-t3-ic">${A.M(A.ach("maratona"), 52, true)}</span><div><small>Sua próxima conquista</small><b>Maratona</b><div class="x-bar"><i style="width:60%"></i></div><span>6 de 10 partidas</span></div></article></div>`;
}
function podio() {
  const L = A.RANK.mes, [a, b, c] = L, h = [88, 112, 80], o = [b, a, c], col = ["var(--mint)", "var(--sun)", "var(--tomato)"], n = ["2", "1", "3"];
  return `<div class="sec-h"><h2>Placar de dezembro</h2><button data-go="rank">Ver tudo</button></div><div class="podium x-pod">${o.map(([id, pt], i) => `<div class="c">${A.av(id, i === 1 ? 52 : 44)}<div class="bar" style="background:${col[i]};height:${h[i]}px;${i === 2 ? "color:#fff" : ""}">${n[i]}<small>${pt} pts</small></div><span class="nmx">${A.PPL[id].n}</span></div>`).join("")}</div>`;
}
function lista() {
  return `<div class="sec-h"><h2>Placar de dezembro</h2><button data-go="rank">Ver tudo</button></div><div class="list">${A.RANK.mes.slice(0, 3).map(([id, pt, d], i) => A.rankRow(id, pt, d, i)).join("")}</div>`;
}
function atividade() {
  const f = (ic, t, s, id) => `<button class="feed card" ${id ? `data-act="medal" data-id="${id}"` : ""}><span style="flex:none;display:flex">${ic}</span><div><b>${t}</b><span class="s">${s}</span></div></button>`;
  const base = f(A.M(A.ach("emalta"), 44), "Ana desbloqueou Em Alta", "há 12 minutos, 3 vitórias seguidas no UNO", "emalta");
  if (R.versao !== "B") return `<div class="sec-h"><h2>Agora há pouco</h2></div>${base}`;
  return `<div class="sec-h"><h2>Agora há pouco</h2></div><div class="x-feed">${base}${f(A.av("diego", 44), "Diego foi campeão da noite", "5 de dezembro, 24 pontos na Casa da Ana", "")}${f(A.av("carla", 44), "Carla sugeriu sábado, 19", "há 2 horas", "")}</div>`;
}

/* ---------- versão C: organizada (prioridade primeiro, resto compacto) ---------- */
function pendFaixa() {
  const ab = itensPend(); if (!ab.length) return "";
  const aberto = R.pendAberto;
  const rows = ab.map((i) => `<div class="x-pr"><span class="x-todo-ic">${A.M(A.ach(i.ic) || A.ach("emalta"), 34)}</span><div><b>${i.t}</b><span>${i.m}</span></div>${i.act ? `<button class="btn pri sm" data-act="${i.act}">${i.b}</button>` : `<button class="btn pri sm" data-x="feito" data-id="${i.id}">${i.b}</button>`}</div>`).join("");
  return `<section class="card x-pend ${aberto ? "open" : ""}"><button class="x-pend-h" data-x="pend" aria-expanded="${aberto}"><span class="x-count">${ab.length}</span><span class="x-pend-t"><b>${ab.length === 1 ? "1 coisa espera você" : ab.length + " coisas esperam você"}</b><em>${aberto ? "Toque para recolher" : "Validações e avisos do grupo"}</em></span><i class="x-chev" aria-hidden="true"></i></button>${aberto ? `<div class="x-pend-l">${rows}</div>` : ""}</section>`;
}
function recapMini() {
  if (R.recapAberto) return `<div class="x-recapw">${recap()}<button class="x-link x-recap-x" data-x="recap">Recolher</button></div>`;
  return `<button class="card x-recapm" data-x="recap" aria-expanded="false"><span class="x-champ-av">${A.av("diego", 44)}<span class="x-crown x-crown-s">${A.M(A.ach("ano"), 24)}</span></span><span class="x-rm-t"><small>Última noite, 5 de dezembro</small><b>Diego foi o campeão</b><em>24 pontos na Casa da Ana</em></span><i class="x-chev" aria-hidden="true"></i></button>`;
}
function momentoC() {
  const top = A.RANK.mes.slice(0, 3).map(([id, pt], i) => `<div class="x-tp">${A.av(id, 32)}<span><b>${i + 1}</b>${A.PPL[id].n}</span><em>${pt} pts</em></div>`).join("");
  return `<section class="card x-mom"><div class="x-mom-h"><h3>Seu momento</h3><button class="chip sm" data-go="rank">Ranking</button></div>
    <div class="x-mom-g"><div class="x-ms"><small>No mês</small><div class="x-big"><b>3º</b><em class="dn">caiu 1</em></div><span>faltam 2 pontos para o 2º</span></div>
    <div class="x-ms"><small>Sequência</small><div class="x-big"><b>4</b><span class="x-fl">${A.M(A.ach("fogo"), 34)}</span></div><span>noites seguidas</span></div></div>
    <div class="x-mom-c"><span class="x-t3-ic">${A.M(A.ach("maratona"), 40, true)}</span><div><small>Próxima conquista</small><b>Maratona <em>6 de 10 partidas</em></b><div class="x-bar"><i style="width:60%"></i></div></div></div>
    <div class="x-top3">${top}</div></section>`;
}
function atividadeC() {
  const r = (ic, t, s, id) => `<button class="x-fr" ${id ? `data-act="medal" data-id="${id}"` : ""}><span>${ic}</span><div><b>${t}</b><em>${s}</em></div></button>`;
  return `<div class="sec-h"><h2>Agora há pouco</h2></div><div class="card x-feed1">${r(A.M(A.ach("emalta"), 34), "Ana desbloqueou Em Alta", "há 12 minutos, 3 vitórias seguidas no UNO", "emalta")}${r(A.av("carla", 34), "Carla sugeriu sábado, 19", "há 2 horas", "")}${r(A.av("diego", 34), "Diego foi campeão da noite", "5 de dezembro, 24 pontos", "")}</div>`;
}
function cauda() {
  if (R.versao === "C") return pendFaixa() + momentoC() + atividadeC();
  const B = R.versao === "B";
  return (B ? paraVoce() : "") + retrato() + (B ? podio() : lista()) + atividade();
}

/* ---------- montagem ---------- */
function montar(a) {
  A = a; const v = $("#v-home"); if (!v) return;
  const S = A.S;
  const tk = $("#tkt", v), tka = $(".tka", v), tkn = $(".tkn", v), edit = $(".editrow", v);
  let html = "", mover = [];
  if (!S.ev) {
    const d = diasAte(new Date(2026, 11, 5));
    const dd = Math.abs(d);
    html += cabecalho(`Última noite há ${dd} dias`, R.papel === "anfitriao" ? "Hora de<br>marcar" : "Sem noite<br>marcada", R.papel === "anfitriao" ? "O grupo está esperando uma data" : "Esperando o anfitrião marcar");
    html += pessoas("grupo");
    html += R.papel === "anfitriao" ? anfitriao() : sugerir();
    if (R.versao === "C") html += pendFaixa() + recapMini() + momentoC() + atividadeC();
    else html += recap() + cauda();
  } else if (S.open) {
    html += cabecalho(`${S.ev.place} · agora`, "A noite<br>começou", `${A.WDS[A.evDate().getDay()]}, ${A.hT(S.ev.time)}`);
    html += pessoas("sala");
    html += aoVivo();
    html += cauda();
  } else {
    const ed = A.evDate(), dias = diasAte(ed);
    html += cabecalho(`${A.WDS[ed.getDay()]}, ${ed.getDate()} de ${A.MO[ed.getMonth()]} · ${A.hT(S.ev.time)}`, S.ev.cancelled ? "Noite<br>cancelada" : dias <= 0 ? "É hoje" : dias === 1 ? "Falta<br>1 dia" : `Faltam<br>${dias} dias`, S.ev.place);
    html += pessoas("presenca");
    html += `<div id="x-tk"></div>`;
    html += cauda();
    mover = [tk, tkn, tka, edit].filter(Boolean);
  }
  v.innerHTML = html;
  const alvo = $("#x-tk", v); if (alvo) { mover.forEach((el) => alvo.appendChild(el)); alvo.replaceWith(...alvo.childNodes); }
}

/* ---------- interações ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-x]"); if (!t || !A) return;
  const k = t.dataset.x, id = t.dataset.id;
  if (k === "data") { R.sel = R.sel === id ? null : id; if (R.enviada && R.enviada !== R.sel) R.enviada = null; A.renderHome(); }
  else if (k === "enviar") { R.enviada = R.sel; A.sfx("ok"); A.toast("Sugestão enviada ao anfitrião"); A.renderHome(); }
  else if (k === "pend") { R.pendAberto = !R.pendAberto; A.renderHome(); }
  else if (k === "recap") { R.recapAberto = !R.recapAberto; A.renderHome(); }
  else if (k === "desfazer") { R.enviada = null; A.renderHome(); }
  else if (k === "feito") { R.feito.add(id); A.sfx("coin"); A.toast("Registrado. Valeu por ajudar o grupo"); A.renderHome(); }
  else if (k === "dado") {
    const n = 1 + Math.floor(Math.random() * 6); R.dado = n; R.rot = [R.rot[0] + 720, R.rot[1] + 720]; A.sfx("tap");
    const cube = $(".x-cube"); if (cube) { const rx = { 1: 0, 6: 0, 3: 0, 4: 0, 5: -90, 2: 90 }[n], ry = { 1: 0, 6: 180, 3: -90, 4: 90, 5: 0, 2: 0 }[n]; cube.style.transform = `rotateX(${rx + R.rot[0]}deg) rotateY(${ry + R.rot[1]}deg)`; }
    setTimeout(() => A.toast(`Rolou ${n}`), 900);
  }
});

/* ---------- painel de revisão ---------- */
const CHECK = [["Topo que muda com o momento", 1, 1, 1], ["Sugestão de data e sala aberta ao vivo", 1, 1, 1], ["Seu momento: posição, sequência e próxima conquista", 1, 1, 1], ["Última noite em cartão grande", 1, 1, 0], ["Última noite compacta (toque abre)", 0, 0, 1], ["Pra você em cartões", 0, 1, 0], ["Pra você em faixa única (só se houver)", 0, 0, 1], ["Pódio grande do placar", 0, 1, 0], ["Top 3 dentro do Seu momento", 0, 0, 1], ["Dado que rola", 0, 1, 1]];
function painel() {
  const cx = (k, v, l) => `<button data-r="${k}:${v}" class="${R[k] === v ? "on" : ""}">${l}</button>`;
  const el = $("#rev") || document.body.appendChild(Object.assign(document.createElement("aside"), { id: "rev", className: "rev" }));
  el.innerHTML = `<h4>Revisão do novo Início</h4>
    <p>Estado da tela</p><div class="seg3">${cx("estado", "semNoite", "Sem noite")}${cx("estado", "marcada", "Noite marcada")}${cx("estado", "aberta", "Sala aberta")}</div>
    <p>Você é</p><div class="seg2">${cx("papel", "membro", "Membro")}${cx("papel", "anfitriao", "Anfitrião")}</div>
    <p>Versão</p><div class="seg3">${cx("versao", "A", "A enxuta")}${cx("versao", "B", "B completa")}${cx("versao", "C", "C organizada")}</div>
    <ul>${CHECK.map(([t, a, b, c]) => `<li class="${({ A: a, B: b, C: c })[R.versao] ? "ok" : "no"}">${t}</li>`).join("")}</ul>
    <small>Dados de exemplo. Hoje = 14/12/2026. Toque nos itens da tela para testar. "Você é" muda só o estado sem noite.</small>`;
  const btn = $("#revBtn") || document.body.appendChild(Object.assign(document.createElement("button"), { id: "revBtn", className: "rev-btn", textContent: "Revisão" }));
  btn.onclick = () => el.classList.toggle("on");
  el.onclick = (e) => {
    const b = e.target.closest("[data-r]"); if (!b) return;
    const [k, v] = b.dataset.r.split(":"); R[k] = v; aplicar(); painel();
  };
}
function aplicar() {
  const S = A ? A.S : window.__app.S;
  const a = window.__app;
  if (R.estado === "semNoite") { if (S.ev) R.ev = S.ev; S.ev = null; S.open = false; }
  else { if (!S.ev && R.ev) S.ev = R.ev; if (S.ev) { if (R.estado === "aberta") { if (R.bruno === null) R.bruno = S.m.bruno.st; S.m.bruno.st = "vai"; S.open = true; } else { if (R.bruno !== null) { S.m.bruno.st = R.bruno; R.bruno = null; } S.open = false; } } }
  a.go("home");
}
window.__homeNovo = montar;
window.addEventListener("load", () => { painel(); if (window.__app) A = window.__app; });
})();
