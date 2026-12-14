#!/usr/bin/env python3
"""Monta os protótipos em arquivos HTML independentes (CSS, JS e fontes embutidos)."""
import base64, pathlib
root = pathlib.Path(__file__).parent
src = root / "src"

FONTS = {
    "A": [("Big Shoulders Display", 800, "big-shoulders-display-latin-800-normal.woff2"),
          ("Big Shoulders Display", 900, "big-shoulders-display-latin-900-normal.woff2"),
          ("Schibsted Grotesk", 400, "schibsted-grotesk-latin-400-normal.woff2"),
          ("Schibsted Grotesk", 500, "schibsted-grotesk-latin-500-normal.woff2"),
          ("Schibsted Grotesk", 700, "schibsted-grotesk-latin-700-normal.woff2")],
    "C": None,
    "B": [("Bowlby One", 400, "bowlby-one-latin-400-normal.woff2"),
          ("Figtree", 400, "figtree-latin-400-normal.woff2"),
          ("Figtree", 600, "figtree-latin-600-normal.woff2"),
          ("Figtree", 800, "figtree-latin-800-normal.woff2")],
}
FONTS["C"] = FONTS["B"]
TITLE = {"A": "Direção A: Biblioteca", "B": "Direção B: Caixa de jogo", "C": "Direção C: Caixa de jogo com carrossel"}
COLOR = {"A": "#11151C", "B": "#2A3FD6", "C": "#243059"}

def font_css(theme):
    out = []
    for fam, w, f in FONTS[theme]:
        b64 = base64.b64encode((src / "fonts" / f).read_bytes()).decode()
        out.append(f'@font-face{{font-family:"{fam}";font-weight:{w};font-display:block;src:url(data:font/woff2;base64,{b64}) format("woff2")}}')
    return "\n".join(out)

def build(theme):
    themes = {"A": ["theme-a.css"], "B": ["theme-b.css"], "C": ["theme-b.css", "theme-c.css"]}[theme]
    css = font_css(theme) + (src / "base.css").read_text() + "".join((src / t).read_text() for t in themes)
    art = (src / "art.js").read_text()
    m3d = (src / "medal3d.bundle.js").read_text() if theme != "B" else ""
    app = (src / "app.js").read_text()
    html = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="{COLOR[theme]}">
<title>{TITLE[theme]}</title>
<style>
{css}
</style>
</head>
<body>
<div class="app" id="app"></div>
<script>window.__THEME="{theme}";</script>
<script>
{art}
</script>
<script>
{m3d}
</script>
<script>
{app}
</script>
</body>
</html>
"""
    (root / f"direcao-{theme.lower()}.html").write_text(html, encoding="utf-8")

def build_estante():
    css = font_css("C") + "".join((src / f).read_text() for f in ("base.css", "theme-b.css", "theme-c.css", "estante.css"))
    art = (src / "art.js").read_text(); data = (src / "estante-data.js").read_text(); bundle = (src / "estante3d.bundle.js").read_text()
    chips = "".join(f'<button class="chip" data-f="{k}" aria-pressed="false">{l}</button>' for k, l in (("fit", "Cabem em 5"), ("short", "Até 45 min"), ("light", "Leves")))
    html = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#243059">
<title>Estante 3D (protótipo)</title>
<style>
{css}
</style>
</head>
<body>
<div class="app" id="app">
  <div class="stage" style="position:absolute;inset:0"><div id="gl"></div></div>
  <div class="est-top">
    <header class="hdr"><div><p class="hello">Estante</p><p class="sub"><a class="back" href="index.html">Voltar aos protótipos</a></p></div></header>
    <div id="chips">{chips}</div>
    <span id="count"></span>
  </div>
  <div id="dz">Solte aqui para colocar na mesa</div>
  <div class="est-bottom">
    <p id="mesaTxt"></p>
    <div class="row2"><button class="btn sec" id="btnSort">Sortear</button><button class="btn pri" id="btnJogar" disabled>Jogar com a mesa</button></div>
    <button class="back" id="clearMesa" style="text-align:center;color:#fff">Limpar a mesa</button>
  </div>
  <div id="scrim"></div>
  <div id="info" role="dialog" aria-label="Detalhes do jogo"></div>
  <div class="toast" id="toast" role="status"></div>
</div>
<script>
{art}
</script>
<script>
{data}
</script>
<script>
{bundle}
</script>
</body>
</html>
"""
    (root / "estante.html").write_text(html, encoding="utf-8")

for t in ("A", "B", "C"):
    build(t)
build_estante()
print("ok")
