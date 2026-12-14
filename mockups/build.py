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
    shelf = (src / "shelf3d.bundle.js").read_text() if theme == "C" else ""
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
{shelf}
</script>
<script>
{app}
</script>
</body>
</html>
"""
    (root / f"direcao-{theme.lower()}.html").write_text(html, encoding="utf-8")

for t in ("A", "B", "C"):
    build(t)
print("ok")
