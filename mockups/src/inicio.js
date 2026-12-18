/* Mockup do novo "Início" (inicio-novo.html). Reorganiza a tela inicial depois do render original, com dados de exemplo.
   Estados: sem noite marcada, noite marcada, sala aberta. Versões: A (enxuta), B (completa) e C (organizada). Não faz parte do app normal. */
(() => {
const R = { estado: "marcada", papel: "membro", versao: "B", recapAberto: false, demo: "exemplo", datas: [], feito: new Set(), ev: null, bruno: null };
const HOJE = new Date(2026, 11, 14);
const MES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"], DIA = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"], DIAL = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const dt = (id) => { const [y, m, d] = id.split("-").map(Number); return new Date(y, m - 1, d); };
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const MAXD = 3;
/* A lista de datas começa zerada no app real. Nos exemplos do mockup ela vem com 3 datas e votos de teste. */
const base = () => (R.demo === "exemplo" ? [{ id: "2026-12-19", t: "20:00", v: 3, meu: false, por: "ana" }, { id: "2026-12-26", t: "20:00", v: 2, meu: false, por: "carla" }, { id: "2026-12-27", t: "20:00", v: 0, meu: false, por: "diego" }] : []);
R.datas = base();
/* datas que já passaram saem da lista sozinhas */
const ordenadas = () => R.datas.filter((o) => dt(o.id) >= HOJE).map((o) => ({ ...o, tot: o.v + (o.meu ? 1 : 0), d: dt(o.id) })).sort((a, b) => b.tot - a.tot || a.id.localeCompare(b.id));
const $ = (s, r = document) => r.querySelector(s);
let A = null;

const plural = (n, u, p) => `${n} ${n === 1 ? u : p}`;
const diasAte = (d) => Math.round((d - HOJE) / 864e5);

/* ---------- peças ---------- */
function sino() {
  const n = itensPend().length;
  return `<button class="x-bell" data-x="sino" aria-label="Pendências${n ? `, ${n}` : ", nenhuma"}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17V11a6 6 0 0 1 12 0v6l1.6 2H4.4L6 17Z"/><path d="M10 21.5a2.2 2.2 0 0 0 4 0"/></svg>${n ? `<i class="x-bell-n">${n}</i>` : ""}</button>`;
}
function cabecalho(kick, titulo, sub) {
  return `<header class="hdr x-hdr"><div><p class="x-kick">${kick}</p><p class="hello">${titulo}</p>${sub ? `<p class="sub">${sub}</p>` : ""}</div><div class="x-hr">${R.versao === "C" ? sino() : ""}<button data-go="profile" aria-label="Meu perfil">${A.av("bruno", 48)}</button></div></header>`;
}
function pessoas(modo) {
  const S = A.S, ids = A.MEMBERS, g = A.going();
  let texto;
  if (modo === "grupo") texto = `<b>7 no grupo</b><span>Ana, Carla e mais 4 jogaram na última noite</span>`;
  else if (modo === "sala") texto = `<b>${g.length} na sala agora</b><span>${A.S.ev ? A.S.ev.place : ""}</span>`;
  else { const p = A.pending().map((id) => (id === "bruno" ? "você" : A.PPL[id].n)); texto = `<b>${g.length} de 7 confirmados</b><span>${p.length === 0 ? "todo mundo respondeu" : p.length > 3 ? "faltam " + plural(p.length, "pessoa", "pessoas") : "faltam " + p.join(", ").replace(/, ([^,]*)$/, " e $1")}</span>`; }
  const stack = ids.map((id) => { const st = modo === "grupo" ? "" : (S.m[id] || {}).st; return `<span class="x-p ${st === "vai" ? "vai" : st === "nao" ? "nao" : st === "pend" ? "pend" : ""}">${A.av(id, 34)}</span>`; }).join("");
  return `<div class="x-people"><div class="x-stack">${stack}</div><div class="x-ptx">${texto}</div></div>`;
}
function recap() {
  return `<section class="card x-recap"><div class="x-recap-top"><span class="x-tag">Última noite</span><span class="x-dt">5 de dezembro, Casa da Ana</span></div>
    <div class="x-champ"><div class="x-champ-av">${A.av("diego", 64)}<span class="x-crown">${A.M(A.ach("ano"), 36)}</span></div><div><b>Diego</b><span>campeão da noite, 24 pontos</span></div></div>
    <div class="x-mini"><div><i style="--w:100%"></i><span>Diego</span><b>24</b></div><div><i style="--w:79%"></i><span>Carla</span><b>19</b></div><div><i style="--w:62%"></i><span>Ana</span><b>15</b></div></div>
    <div class="x-chips"><span>4 jogos</span><span>6 pessoas</span><span>4h10 de mesa</span></div>
    <div class="x-recap-foot"><span class="x-got">${A.M(A.ach("emalta"), 30)}${A.M(A.ach("dez"), 30)}<em>2 conquistas liberadas</em></span><button class="chip sm" data-go="rank">Resultados</button></div></section>`;
}
function proxima() {
  const todas = ordenadas(), melhor = todas[0], cheia = todas.length >= MAXD;
  const pode = (o) => o.por === "bruno" || R.papel === "admin";
  const ops = todas.map((o) => `<div class="x-dw"><span class="x-by" title="Proposta por ${A.PPL[o.por].n}">${A.av(o.por, 24)}</span><button class="x-date ${o.meu ? "on" : ""}" data-x="voto" data-id="${o.id}" aria-pressed="${o.meu}" aria-label="${DIAL[o.d.getDay()]}, ${o.d.getDate()} de ${MES[o.d.getMonth()]}, ${o.tot ? plural(o.tot, "voto", "votos") : "sem votos"}, proposta por ${A.PPL[o.por].n}"><small>${DIA[o.d.getDay()]}</small><b>${o.d.getDate()}</b><span>${MES[o.d.getMonth()]}</span><em>${o.tot ? plural(o.tot, "voto", "votos") : "sem votos"}</em></button>${pode(o) ? `<button class="x-rm" data-x="remover" data-id="${o.id}" aria-label="Remover ${o.d.getDate()} de ${MES[o.d.getMonth()]}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>` : ""}</div>`).join("");
  const lista = todas.length ? `<div class="x-dates">${ops}</div>` : `<div class="x-vz"><b>Ninguém propôs uma data ainda</b><span>Proponha uma para o grupo votar, ou marque a noite direto.</span></div>`;
  return `<section class="card x-sug"><h3>Quando vai ser a próxima?</h3><p>${todas.length ? "Toque nas datas em que você pode. Dá para votar em várias." : "O grupo ainda não escolheu uma data."} São até ${MAXD} datas na votação.</p>${lista}
    <button class="btn sec x-prop" data-x="propor-abrir" ${cheia ? "disabled" : ""}>${cheia ? "Já há 3 datas" : "Propor outra data"}</button>
    ${cheia ? `<small class="x-hint x-full">Vote numa delas ou remova uma que não serve. Se nenhuma serve, use Marcar a noite.</small>` : ""}
    <button class="btn pri x-mark" data-act="newnight">Marcar a noite</button>
    <small class="x-hint">${todas.some(pode) ? "Quem propôs uma data, ou um admin, pode removê-la no X. " : ""}${melhor && melhor.tot ? `Já vem com a data mais votada: ${DIAL[melhor.d.getDay()]}, ${melhor.d.getDate()} ${MES[melhor.d.getMonth()]}. Dá para trocar.` : "Qualquer pessoa do grupo pode marcar."}</small></section>`;
}
function aoVivo() {
  const g = A.going();
  return `<section class="card x-live"><div class="x-live-top"><span class="x-dot"></span><b>Sala aberta</b><span>${A.S.ev.place}</span></div>
    <div class="x-live-who">${g.map((id) => `<span><i class="x-lv">${A.av(id, 40)}</i><em>${A.PPL[id].n}</em></span>`).join("")}</div>
    <div class="x-live-now"><div class="x-live-cv">${A.M(A.ach("trinca"), 40)}</div><div><small>Agora na mesa</small><b>Azul, partida 2</b><span>Diego está na frente</span></div></div>
    <div class="row2"><button class="btn pri" data-go="night">Entrar na sala</button><button class="btn sec" data-go="spin">Sortear jogo</button></div><button class="x-link x-end" data-act="endask">Encerrar a noite</button></section>`;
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
  const L = A.RANK.mes, [a, b, c] = L, h = [92, 116, 90], o = [b, a, c], col = ["var(--mint)", "var(--sun)", "var(--tomato)"], n = ["2", "1", "3"];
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
function abrirSino() {
  const ab = itensPend();
  const rows = ab.map((i) => `<div class="x-pr"><span class="x-todo-ic">${A.M(A.ach(i.ic) || A.ach("emalta"), 38)}</span><div><b>${i.t}</b><span>${i.m}</span></div>${i.act ? `<button class="btn pri sm" data-act="${i.act}">${i.b}</button>` : `<button class="btn pri sm" data-x="feito" data-id="${i.id}">${i.b}</button>`}</div>`).join("");
  A.openSheet(`<h3 class="title t-m" style="margin-bottom:6px">Pra você</h3><p class="muted" style="font-size:14px;margin-bottom:10px">${ab.length ? "O grupo conta com você nestes itens." : "Tudo em dia. Nada esperando por você agora."}</p><div class="x-sheet-l">${rows}</div>`);
}
function recapMini() {
  if (R.recapAberto) return `<div class="x-recapw">${recap()}<button class="x-link x-recap-x" data-x="recap">Recolher</button></div>`;
  return `<button class="card x-recapm" data-x="recap" aria-expanded="false"><span class="x-champ-av">${A.av("diego", 44)}<span class="x-crown x-crown-s">${A.M(A.ach("ano"), 24)}</span></span><span class="x-rm-t"><small>Última noite, 5 de dezembro</small><b>Diego foi o campeão</b><em>24 pontos na Casa da Ana</em></span><i class="x-chev" aria-hidden="true"></i></button>`;
}
function momentoC() {
  return `<section class="card x-mom"><div class="x-mom-h"><h3>Seu momento</h3><button class="chip sm" data-go="rank">Ranking</button></div>
    <div class="x-mom-g"><div class="x-ms"><small>No mês</small><div class="x-big"><b>3º</b><em class="dn">caiu 1</em></div><span>faltam 2 pontos para o 2º</span></div>
    <div class="x-ms"><small>Sequência</small><div class="x-big"><b>4</b><span class="x-fl">${A.M(A.ach("fogo"), 34)}</span></div><span>noites seguidas</span></div></div>
    <div class="x-mom-c"><span class="x-t3-ic">${A.M(A.ach("maratona"), 40, true)}</span><div><small>Próxima conquista</small><b>Maratona <em>6 de 10 partidas</em></b><div class="x-bar"><i style="width:60%"></i></div></div></div></section>`;
}
function atividadeC() {
  const r = (ic, t, s, id) => `<button class="x-fr" ${id ? `data-act="medal" data-id="${id}"` : ""}><span>${ic}</span><div><b>${t}</b><em>${s}</em></div></button>`;
  return `<div class="sec-h"><h2>Agora há pouco</h2></div><div class="card x-feed1">${r(A.M(A.ach("emalta"), 34), "Ana desbloqueou Em Alta", "há 12 minutos, 3 vitórias seguidas no UNO", "emalta")}${r(A.av("carla", 34), "Carla sugeriu sábado, 19", "há 2 horas", "")}${r(A.av("diego", 34), "Diego foi campeão da noite", "5 de dezembro, 24 pontos", "")}</div>`;
}
/* faixas de seção: invisíveis nos estilos atuais (display:contents), usadas pela Arena para cortes diagonais de cor */
const band = (n, s) => `<div class="x-band b${n}">${s}</div>`;
function cauda() {
  if (R.versao === "C") return band(2, momentoC()) + band(3, podio() + atividadeC());
  const B = R.versao === "B";
  return (B ? paraVoce() : "") + retrato() + (B ? podio() : lista()) + atividade();
}

/* ---------- montagem ---------- */
function montar(a) {
  A = a; const v = $("#v-home"); if (!v) return;
  const S = A.S;
  if (S.ev) R.datas = base(); /* noite marcada: a votação cumpriu a função e é descartada */
  const tk = $("#tkt", v), tka = $(".tka", v), tkn = $(".tkn", v), edit = $(".editrow", v);
  let html = "", topo = "", mover = [];
  if (!S.ev) {
    const d = diasAte(new Date(2026, 11, 5));
    const dd = Math.abs(d);
    topo = cabecalho(`Última noite há ${dd} dias`, "Hora de<br>marcar", "Qualquer pessoa do grupo pode marcar a próxima") + pessoas("grupo") + proxima();
    html += R.versao === "C" ? band(1, topo) + band(2, recapMini() + momentoC()) + band(3, podio() + atividadeC()) : topo + recap() + cauda();
  } else if (S.open) {
    topo = cabecalho(`${S.ev.place} · agora`, "A noite<br>começou", `${A.WDS[A.evDate().getDay()]}, ${A.hT(S.ev.time)}`) + pessoas("sala") + aoVivo();
    html += (R.versao === "C" ? band(1, topo) : topo) + cauda();
  } else {
    const ed = A.evDate(), dias = diasAte(ed);
    topo = cabecalho(`${A.WDS[ed.getDay()]}, ${ed.getDate()} de ${A.MO[ed.getMonth()]} · ${A.hT(S.ev.time)}`, S.ev.cancelled ? "Noite<br>cancelada" : dias <= 0 ? "É hoje" : dias === 1 ? "Falta<br>1 dia" : `Faltam<br>${dias} dias`, S.ev.place) + pessoas("presenca") + `<div id="x-tk"></div>`;
    html += (R.versao === "C" ? band(1, topo) : topo) + cauda();
    mover = [tk, tkn, tka, edit].filter(Boolean);
  }
  v.innerHTML = html;
  const alvo = $("#x-tk", v); if (alvo) { mover.forEach((el) => alvo.appendChild(el)); alvo.replaceWith(...alvo.childNodes); }
  v.querySelectorAll('.tka [data-go="night"]').forEach((b) => { if (!A.S.open) b.textContent = "Entrar na sala"; });
}

/* ---------- interações ---------- */
function retirarData(id, msg) { R.datas = R.datas.filter((x) => x.id !== id); if (document.querySelector("#sheet.on")) A.closeSheet(); A.sfx("tap"); A.renderHome(); A.toast(msg); }
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-x]"); if (!t || !A) return;
  const k = t.dataset.x, id = t.dataset.id;
  if (k === "voto") { const o = R.datas.find((x) => x.id === id); if (o) { o.meu = !o.meu; A.sfx(o.meu ? "ok" : "tap"); } A.renderHome(); }
  else if (k === "remover") {
    const o = ordenadas().find((x) => x.id === id); if (!o) return;
    if (o.v === 0) { retirarData(id, "Data removida"); return; }
    const por = o.por === "bruno" ? "Você propôs esta data" : `${A.PPL[o.por].n} propôs esta data`, adm = o.por !== "bruno" ? " Você pode remover porque é admin." : "";
    A.openSheet(`<h3 class="title t-m" style="margin-bottom:6px">Remover ${DIAL[o.d.getDay()]}, ${o.d.getDate()} ${MES[o.d.getMonth()]}?</h3><p class="muted" style="font-size:14px;margin-bottom:14px">${por}. ${plural(o.tot, "pessoa já votou", "pessoas já votaram")} nela e os votos serão perdidos.${adm} O grupo será avisado.</p><div class="cmd1"><button class="btn pri x-danger" data-x="retirar" data-id="${id}">Remover data</button><button class="btn sec" data-act="keep">Voltar</button></div>`);
  }
  else if (k === "retirar") { retirarData(id, "Data removida. O grupo foi avisado"); }
  else if (k === "propor-abrir") {
    const amanha = new Date(HOJE); amanha.setDate(amanha.getDate() + 1);
    A.openSheet(`<h3 class="title t-m" style="margin-bottom:6px">Propor outra data</h3><p class="muted" style="font-size:14px;margin-bottom:12px">A data entra na lista com o seu voto, e o grupo vota nela.</p>
      <div class="two"><label class="fld"><span>Data</span><input id="xpD" type="date" min="${iso(amanha)}"></label><label class="fld"><span>Horário</span><input id="xpH" type="time" value="20:00"></label></div>
      <p class="x-err" id="xpErr" role="alert"></p><div class="cmd1"><button class="btn pri" data-x="propor-ok">Propor esta data</button><button class="btn sec" data-act="keep">Cancelar</button></div>`);
  }
  else if (k === "propor-ok") {
    const v = ($("#xpD") || {}).value, h = ($("#xpH") || {}).value || "20:00", err = $("#xpErr");
    if (!v) { err.textContent = "Escolha uma data."; return; }
    if (dt(v) <= HOJE) { err.textContent = "Escolha uma data a partir de amanhã."; return; }
    const ex = R.datas.find((x) => x.id === v); let msg;
    if (!ex && ordenadas().length >= MAXD) { err.textContent = "Já há 3 datas na votação. Vote numa delas ou remova uma."; return; }
    if (ex) { msg = ex.meu ? "Essa data já está na lista, e você já votou nela" : "Essa data já estava na lista. Seu voto foi somado"; ex.meu = true; }
    else { R.datas.push({ id: v, t: h, v: 0, meu: true, por: "bruno" }); msg = "Data proposta. O grupo foi avisado"; }
    A.closeSheet(); A.sfx("ok"); A.renderHome(); A.toast(msg);
  }
  else if (k === "recap") { R.recapAberto = !R.recapAberto; A.renderHome(); }
  else if (k === "sino") abrirSino();
  else if (k === "feito") { R.feito.add(id); A.sfx("coin"); A.toast("Registrado. Valeu por ajudar o grupo"); const naFolha = t.closest("#sheet"); if (naFolha) A.closeSheet(); A.renderHome(); if (naFolha && itensPend().length) setTimeout(abrirSino, 250); }
});

/* "Marcar a noite" abre o cadastro já com a data mais votada */
document.addEventListener("click", (e) => {
  if (!e.target.closest('.x-sug [data-act="newnight"]') || !A) return;
  const m = ordenadas()[0]; if (!m || !m.tot) return;
  setTimeout(() => { const d = $("#cfDate"); if (!d || d.value) return; d.value = m.id; d.dispatchEvent(new Event("input", { bubbles: true })); d.dispatchEvent(new Event("change", { bubbles: true })); const h = $("#cfTime"); if (h && !h.value) h.value = m.t; }, 80);
}, true);

/* a sala abre sozinha quando o primeiro confirmado entra, a qualquer hora */
document.addEventListener("click", (e) => {
  const b = e.target.closest('.tka [data-go="night"]'); if (!b || !A || !A.S.ev || A.S.open) return;
  if (A.S.m.bruno.st !== "vai") A.S.m.bruno.st = "vai";
  A.S.open = true; A.sfx("ok"); A.toast("Sala aberta. Você foi o primeiro a entrar");
}, true);

/* ---------- painel de revisão ---------- */
const CHECK = [["Topo que muda com o momento", 1, 1, 1], ["Votação com até 3 datas: votar, propor, remover (autor ou admin)", 1, 1, 1], ["Sala abre sozinha, qualquer confirmado encerra", 1, 1, 1], ["Seu momento: posição, sequência e próxima conquista", 1, 1, 1], ["Última noite em cartão grande", 1, 1, 0], ["Última noite compacta (toque abre)", 0, 0, 1], ["Pra você em cartões na home", 0, 1, 0], ["Pra você no sino (folha por cima)", 0, 0, 1], ["Pódio grande do placar", 0, 1, 1]];
function painel() {
  const cx = (k, v, l) => `<button data-r="${k}:${v}" class="${R[k] === v ? "on" : ""}">${l}</button>`;
  const el = $("#rev") || document.body.appendChild(Object.assign(document.createElement("aside"), { id: "rev", className: "rev" }));
  el.innerHTML = `<h4>Revisão do novo Início</h4>
    <p>Estado da tela</p><div class="seg3">${cx("estado", "semNoite", "Sem noite")}${cx("estado", "marcada", "Noite marcada")}${cx("estado", "aberta", "Sala aberta")}</div>
    <p>Datas da votação</p><div class="seg2">${cx("demo", "exemplo", "Com exemplos")}${cx("demo", "zerada", "Zerada")}</div>
    <p>Seu papel</p><div class="seg2">${cx("papel", "membro", "Membro")}${cx("papel", "admin", "Admin")}</div>
    <p>Versão</p><div class="seg3">${cx("versao", "A", "A enxuta")}${cx("versao", "B", "B completa")}${cx("versao", "C", "C organizada")}</div>
    <ul>${CHECK.map(([t, a, b, c]) => `<li class="${({ A: a, B: b, C: c })[R.versao] ? "ok" : "no"}">${t}</li>`).join("")}</ul>
    <small>Dados de exemplo. Hoje = 14/12/2026. Toque nos itens da tela para testar. Qualquer membro marca a noite. A sala abre sozinha quando o primeiro confirmado entra.</small>`;
  const btn = $("#revBtn") || document.body.appendChild(Object.assign(document.createElement("button"), { id: "revBtn", className: "rev-btn", textContent: "Revisão" }));
  btn.onclick = () => el.classList.toggle("on");
  el.onclick = (e) => {
    const b = e.target.closest("[data-r]"); if (!b) return;
    const [k, v] = b.dataset.r.split(":"); R[k] = v; if (k === "demo") R.datas = base(); aplicar(); painel();
  };
}
function aplicar() {
  const S = A ? A.S : window.__app.S;
  const a = window.__app;
  if (R.estado === "semNoite") { if (S.ev) R.ev = S.ev; S.ev = null; S.open = false; }
  else { if (!S.ev && R.ev) S.ev = R.ev; if (S.ev) { if (R.estado === "aberta") { if (R.bruno === null) R.bruno = S.m.bruno.st; S.m.bruno.st = "vai"; S.open = true; } else { if (R.bruno !== null) { S.m.bruno.st = R.bruno; R.bruno = null; } S.open = false; } } }
  a.go("home");
}
window.__homeNovo = montar; window.__inicioR = R;
window.addEventListener("load", () => { painel(); if (window.__app) A = window.__app; });
})();
