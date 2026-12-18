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
         ("Nunito", 600, "nunito-latin-600-normal.woff2"),
         ("Nunito", 800, "nunito-latin-800-normal.woff2"),
         ("Fredoka", 600, "fredoka-latin-600-normal.woff2")]

def font_css():
    out = []
    for item in FONTS:
        fam, w, f = item[:3]; est = item[3] if len(item) > 3 else "normal"
        b64 = base64.b64encode((src / "fonts" / f).read_bytes()).decode()
        adj = "size-adjust:128%;" if fam == "Jersey 15" else ""
        out.append(f'@font-face{{font-family:"{fam}";font-weight:{w};font-style:{est};font-display:block;{adj}src:url(data:font/woff2;base64,{b64}) format("woff2")}}')
    return "\n".join(out)

css = font_css() + "".join((src / n).read_text() for n in ("base.css", "theme-b.css", "theme-c.css", "theme-papel.css", "theme-retro.css", "theme-opala.css"))
parts = {k: (src / f).read_text() for k, f in (("art", "art.js"), ("retro", "retro.js"), ("sons", "sons.js"), ("medal", "medal3d.bundle.js"), ("shelf", "shelf3d.bundle.js"), ("app", "app.js"))}
import hashlib

def montar(nome, titulo, css_extra="", js_extra="", pre_js="", fonts_extra=""):
    css_all = css + fonts_extra + css_extra
    todas = "".join(parts.values()) + js_extra
    versao = hashlib.sha1((css_all + todas).encode()).hexdigest()[:7]
    html = f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#243059">
<title>{titulo}</title>
<style>
{css_all}
</style>
</head>
<body>
<div class="app" id="app"></div>
<script>window.__VERSAO="{versao}";</script>
{pre_js}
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
{('<script>' + chr(10) + js_extra + chr(10) + '</script>') if js_extra else ''}
</body>
</html>
"""
    (root / nome).write_text(html, encoding="utf-8")
    return versao

v1 = montar("index.html", "Noite de Jogos")
# mockup à parte: novo Início (abre direto na demonstração, já logado)
pre = '<script>try{localStorage.setItem("nj-sessao",JSON.stringify({id:"bruno",email:"bruno.dados@gmail.com",nome:"Bruno"}));if(!/demo=/.test(location.search))history.replaceState(null,"","?demo=noite"+location.hash)}catch(e){}</script>'
v2 = montar("inicio-novo.html", "Noite de Jogos: novo Início (mockup)", (src / "inicio.css").read_text(), (src / "inicio.js").read_text(), pre)
# mockup à parte: comparação de estilos (atuais, com capricho, Arena, letras e Caderno)
lil = base64.b64encode((src / "fonts" / "lilita-one-latin-400-normal.woff2").read_bytes()).decode()
cav = base64.b64encode((src / "fonts" / "caveat-brush-latin-400-normal.woff2").read_bytes()).decode()
fonte_arena = (f'@font-face{{font-family:"Lilita One";font-weight:400;font-style:normal;font-display:block;src:url(data:font/woff2;base64,{lil}) format("woff2")}}'
               f'@font-face{{font-family:"Caveat Brush";font-weight:400;font-style:normal;font-display:block;src:url(data:font/woff2;base64,{cav}) format("woff2")}}')
extra = "".join((src / n).read_text() for n in ("inicio.css", "theme-arena.css", "theme-letras.css", "capricho.css", "theme-caderno.css"))
v3 = montar("estilos.html", "Noite de Jogos: comparação de estilos (mockup)", extra, (src / "inicio.js").read_text() + "\n" + (src / "capricho.js").read_text(), pre, fonte_arena)
print("ok", v1, v2, v3)
