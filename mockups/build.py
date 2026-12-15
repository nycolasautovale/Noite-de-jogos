#!/usr/bin/env python3
"""Monta o protótipo em um único arquivo HTML independente (CSS, JS e fontes embutidos): mockups/index.html."""
import base64, pathlib
root = pathlib.Path(__file__).parent
src = root / "src"

FONTS = [("Bowlby One", 400, "bowlby-one-latin-400-normal.woff2"),
         ("Figtree", 400, "figtree-latin-400-normal.woff2"),
         ("Figtree", 600, "figtree-latin-600-normal.woff2"),
         ("Figtree", 800, "figtree-latin-800-normal.woff2"),
         ("Silkscreen", 400, "silkscreen-latin-400-normal.woff2"),
         ("Silkscreen", 700, "silkscreen-latin-700-normal.woff2"),
         ("Jersey 15", 400, "jersey-15-latin-400-normal.woff2"),
         ("Fraunces", 700, "fraunces-latin-700-normal.woff2"),
         ("Fraunces", 600, "fraunces-latin-600-italic.woff2", "italic"),
         ("Nunito", 600, "nunito-latin-600-normal.woff2"),
         ("Nunito", 800, "nunito-latin-800-normal.woff2"),
         ("Cormorant Garamond", 600, "cormorant-garamond-latin-600-normal.woff2"),
         ("Cormorant Garamond", 700, "cormorant-garamond-latin-700-normal.woff2"),
         ("Cormorant Garamond", 600, "cormorant-garamond-latin-600-italic.woff2", "italic"),
         ("Quicksand", 600, "quicksand-latin-600-normal.woff2"),
         ("Quicksand", 700, "quicksand-latin-700-normal.woff2"),
         ("Fredoka", 600, "fredoka-latin-600-normal.woff2")]

def font_css():
    out = []
    for item in FONTS:
        fam, w, f = item[:3]; est = item[3] if len(item) > 3 else "normal"
        b64 = base64.b64encode((src / "fonts" / f).read_bytes()).decode()
        adj = "size-adjust:128%;" if fam == "Jersey 15" else ""
        out.append(f'@font-face{{font-family:"{fam}";font-weight:{w};font-style:{est};font-display:block;{adj}src:url(data:font/woff2;base64,{b64}) format("woff2")}}')
    return "\n".join(out)

css = font_css() + "".join((src / n).read_text() for n in ("base.css", "theme-b.css", "theme-c.css", "theme-papel.css", "theme-retro.css", "theme-fofo.css"))
parts = {k: (src / f).read_text() for k, f in (("art", "art.js"), ("retro", "retro.js"), ("sons", "sons.js"), ("medal", "medal3d.bundle.js"), ("shelf", "shelf3d.bundle.js"), ("app", "app.js"))}
import hashlib
VERSAO = hashlib.sha1((css + "".join(parts.values())).encode()).hexdigest()[:7]
html = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#243059">
<title>Noite de Jogos</title>
<style>
{css}
</style>
</head>
<body>
<div class="app" id="app"></div>
<script>window.__VERSAO="{VERSAO}";</script>
<script>
{parts['art']}
</script>
<script>
{parts['retro']}
</script>
<script>
{parts['sons']}
</script>
<script>
{parts['medal']}
</script>
<script>
{parts['shelf']}
</script>
<script>
{parts['app']}
</script>
</body>
</html>
"""
(root / "index.html").write_text(html, encoding="utf-8")
print("ok", VERSAO)
