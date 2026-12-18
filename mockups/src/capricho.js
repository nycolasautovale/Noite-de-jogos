/* Mockup de comparação de estilos (estilos.html). Painel para trocar o estilo (Papel, Retrô, Opala, Caderno),
   a cor de cada um e pular para as telas que mostram as diferenças. Injeta o selo de raridade e os raios do
   carrossel. Não faz parte do app normal.
   Antes: a Arena era um quinto estilo, que só existia para "nascer com o capricho ligado" por padrão — ela não
   tinha cor própria nem fazia parte da proposta de temas do app (doc 05). Removida: o capricho (raios, selo de
   raridade grande, carrossel ampliado) agora vale sempre, para qualquer estilo, sem precisar de alternância. */
(() => {
const html = document.documentElement, $ = (s, r = document) => r.querySelector(s);
const E = { tema: "papel", rar: "legend", cor: { papel: "noite", retro: "carvao", opala: "entardecer", caderno: "escolar" } };
const TEMAS = [["papel", "Papel"], ["retro", "Retrô"], ["opala", "Opala"], ["caderno", "Caderno"]];
/* Cores por estilo: mesma ideia do Papel (muda o fundo e os tons de apoio, sem tocar nos materiais,
   na tipografia nem no acento funcional de cada tema). Primeira de cada lista é o padrão do tema. */
const CORES = {
  papel: [["noite", "Noite"], ["feltro", "Feltro"], ["vinho", "Vinho"]],
  retro: [["carvao", "Carvão"], ["fosforo", "Verde-fósforo"], ["noturno", "Azul-noturno"]],
  opala: [["entardecer", "Entardecer"], ["aurora", "Aurora"], ["estrelada", "Noite estrelada"]],
  caderno: [["escolar", "Escolar"], ["quadriculado", "Quadriculado"], ["kraft", "Kraft"]],
};
/* Antes: a Rara apontava para "emalta" ("Em Alta"), que é um exemplo bloqueado e em progresso (2 de 3) nos
   dados de app.js. Ao comparar as quatro raridades lado a lado, a Rara saía clara e com cadeado, parecendo
   "quebrada" perto das outras três, que são exemplos desbloqueados. Depois: aponta para "fogo" ("Sequência
   de Fogo"), uma rara já desbloqueada, para as quatro raridades mostrarem o mesmo estado (concedida). */
const RAR = [["common", "Comum", "critico"], ["rare", "Rara", "fogo"], ["epic", "Épica", "trinca"], ["legend", "Lendária", "ano"]];
const RAR_N = { Comum: "common", Rara: "rare", "Épica": "epic", "Lendária": "legend" };
const clicar = (attrs) => { const b = document.createElement("button"); Object.entries(attrs).forEach(([k, v]) => b.setAttribute(k, v)); b.hidden = true; ($("#app") || document.body).appendChild(b); b.click(); b.remove(); };
const rev = (k, v) => { const b = $(`#rev [data-r="${k}:${v}"]`); if (b) b.click(); };
const limpar = () => {
  const u = $("#unlock"); if (u && u.classList.contains("on")) { const b = u.querySelector('[data-act="uprof"]'); if (b) b.click(); }
  const sh = $("#sheet"); if (sh && sh.classList.contains("on")) $("#scrim").click();
};

/* data-cor só existe no CSS para as variações (ex. data-tema="retro" data-cor="fosforo"); a cor padrão de cada
   tema (carvao, entardecer, escolar, e a Noite do Papel) não tem regra própria, então o atributo é removido. */
function aplicarCor(tema, cor) {
  E.cor[tema] = cor;
  const padrao = CORES[tema][0][0];
  if (cor === padrao) delete html.dataset.cor; else html.dataset.cor = cor;
  try { localStorage.setItem("nj-cor-" + tema, cor); } catch (e) {}
}
function aplicarTema(id) { E.tema = id; clicar({ "data-act": "tema", "data-id": id }); aplicarCor(id, E.cor[id]); }

function ir(dest) {
  limpar();
  const A = window.__app, R = window.__inicioR;
  if (dest === "inicio") { rev("versao", "C"); rev("estado", "semNoite"); R.recapAberto = true; A.renderHome(); A.go("home"); const v = $("#v-home"); if (v) v.scrollTop = 0; }
  else if (dest === "conquista") { const r = RAR.find((x) => x[0] === E.rar); setTimeout(() => clicar({ "data-act": "medal", "data-id": r[2] }), 60); }
  else if (dest === "desbloqueio") setTimeout(() => clicar({ "data-act": "demo" }), 60);
  else if (dest === "sorteio") { rev("estado", "marcada"); setTimeout(() => A.go("spin"), 60); }
}

function painel() {
  const b = (k, v, l, extra = "") => `<button data-e="${k}:${v}" class="${(k === "tema" ? E.tema === v : k === "rar" ? E.rar === v : k === "cor" ? E.cor[E.tema] === v : false) ? "on" : ""}" ${extra}>${l}</button>`;
  const el = $("#est") || document.body.appendChild(Object.assign(document.createElement("aside"), { id: "est", className: "rev" }));
  el.innerHTML = `<h4>Comparação de estilos</h4>
    <p>Estilo</p><div class="seg2">${TEMAS.map(([k, l]) => b("tema", k, l)).join("")}</div>
    <p>Cor</p><div class="seg2">${CORES[E.tema].map(([k, l]) => b("cor", k, l)).join("")}</div>
    <p>Ir para a tela</p><div class="seg2"><button data-e="ir:inicio">Início</button><button data-e="ir:conquista">Conquista</button><button data-e="ir:desbloqueio">Desbloqueio</button><button data-e="ir:sorteio">Sorteio</button></div>
    <p>Raridade na tela Conquista</p><div class="seg4">${RAR.map(([k, l]) => b("rar", k, l)).join("")}</div>
    <ul><li class="ok">Raios girando atrás da medalha</li><li class="ok">Selo de raridade grande</li><li class="ok">Sorteio: jogo central ampliado, vizinhos recuados</li></ul>
    <small>O estilo e a cor escolhidos valem para todas as telas.</small>`;
  const btn = $("#estBtn") || document.body.appendChild(Object.assign(document.createElement("button"), { id: "estBtn", className: "rev-btn", textContent: "Estilos" }));
  btn.onclick = () => el.classList.toggle("on");
  el.onclick = (e) => {
    const t = e.target.closest("[data-e]"); if (!t || t.disabled) return;
    const [k, v] = t.dataset.e.split(":");
    if (k === "tema") aplicarTema(v);
    else if (k === "cor") aplicarCor(E.tema, v);
    else if (k === "rar") E.rar = v;
    else if (k === "ir") { ir(v); if (matchMedia("(max-width:939px)").matches) el.classList.remove("on"); }
    painel();
  };
}

/* selo de raridade e raios do carrossel entram no DOM quando a tela aparece */
function injetar() {
  for (const root of [$("#sheet"), $("#unlock")]) {
    if (!root) continue;
    const w = root.querySelector(".m3dwrap"); if (!w || root.querySelector(".x-seal")) continue;
    const b = [...root.querySelectorAll("b")].find((x) => /^(Comum|Rara|Épica|Lendária)\./.test(x.textContent.trim())); if (!b) continue;
    const nome = b.textContent.replace(".", "").trim(), r = RAR_N[nome], s = document.createElement("div");
    s.className = "x-seal"; s.dataset.r = r; s.innerHTML = `<i></i>${nome.toUpperCase()}`;
    w.insertAdjacentElement("afterend", s);
    /* Antes: os raios atrás da medalha (.m3dwrap::before) usavam só a cor do tema, a mesma intensidade para
       qualquer raridade — uma conquista comum tinha o raio tão vistoso quanto uma lendária. Depois: o wrapper
       recebe a raridade (data-r), e o CSS escala a opacidade e o alcance dos raios por ela. */
    w.dataset.r = r;
  }
  document.querySelectorAll(".carousel").forEach((c) => { if (!c.querySelector(".x-cray")) c.insertAdjacentHTML("afterbegin", '<i class="x-cray" aria-hidden="true"></i>'); });
}
new MutationObserver(injetar).observe(document.body, { childList: true, subtree: true });

window.addEventListener("load", () => setTimeout(() => {
  const q = new URLSearchParams(location.search);
  rev("versao", "C"); rev("estado", "semNoite");
  if (window.__inicioR) { window.__inicioR.recapAberto = true; window.__app.renderHome(); }
  html.setAttribute("data-capricho", "");
  const t = q.get("estilo"); if (t && TEMAS.some(([k]) => k === t)) E.tema = t;
  for (const [tema, cores] of Object.entries(CORES)) {
    let salva = null; try { salva = localStorage.getItem("nj-cor-" + tema); } catch (e) {}
    if (salva && cores.some(([k]) => k === salva)) E.cor[tema] = salva;
  }
  aplicarTema(E.tema);
  painel(); injetar();
}, 450));
})();
