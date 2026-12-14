# Ferramentas de desenvolvimento dos protótipos

Não fazem parte do app final. Servem para recompilar o 3D e rodar os testes no navegador.

## Instalar
    cd mockups/dev
    npm install
    npm run chromium      # baixa o Chromium para ./pw

## Recompilar
    npm run bundles       # recompila medalha e estante 3D e remonta o HTML
    npm run build         # só remonta o HTML (python3 ../build.py)

## Testes
Cada `.mjs` é um roteiro Playwright (tema, login, convite, convite2, grupo, vazio, cfg, locais, tkt, rasgo, bug3, flow4, carry, shelf, many, rt, 3d2, cores).

    PLAYWRIGHT_BROWSERS_PATH=./pw node vazio.mjs

Alguns scripts têm caminhos absolutos `/projects/sandbox/...`; ajuste se o repositório estiver em outro lugar.
O WebGL no ambiente sem GPU precisa dos flags `--no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`.
O teste `rt.mjs` (tempo real) precisa de servidor http e contexto compartilhado (BroadcastChannel).

## Revisão visual do estilo Retrô
`node tour.mjs retro` percorre as telas e salva capturas em `/projects/sandbox/.work/tour-retro`; `node folhas.mjs retro 4` monta folhas de contato com 4 telas cada. `troca.mjs` testa a troca Papel/Retrô.
