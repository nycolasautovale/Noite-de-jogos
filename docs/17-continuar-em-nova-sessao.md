# 17. Continuar em uma nova sessão

Pacote de passagem de bastão para seguir polindo o protótipo (ainda sem app real).

## Resumo
"Noite de Jogos" (nome provisório) é um PWA para um grupo fixo de amigos que se encontra a cada cerca de 15 dias para jogos de tabuleiro, celular e festa. Existe um protótipo clicável e responsivo (`mockups/index.html`, a antiga direção C). As direções A e B foram removidas.

- Repositório: https://github.com/nycolasautovale/Noite-de-jogos
- Branch padrão: `main`. Os PRs abertos até aqui já foram mergeados pelo dono. Cada tarefa nova usa branch nova a partir de `origin/main`.
- Protótipo: `mockups/index.html` (fonte em `mockups/src/`, montagem `python3 mockups/build.py`)

## Visual (direção C, a única que sobrou)
Papel, contorno de tinta, sombras duras e adesivos (fontes Bowlby One e Figtree) + roleta em carrossel + sorteio ao vivo + medalha 3D + confete animado. As direções A e B foram removidas do repositório (ficam no histórico do git). Descartados: neon roxo/ciano e "escuro com acento ácido" (cara de IA). Regras visuais em `.kiro/steering/design.md`.

Estilos: **Papel** (padrão), **Retrô** (`?tema=retro`) e **Opala** (`?tema=opala`, doc 19). Detalhes no doc 05. Cor do tema padrão **noite** (#243059); alternativas feltro (#15523F) e vinho (#5A2040), escolhidas no perfil.

## Como abrir e testar
Parâmetros de URL: `?demo=noite` (noite de exemplo), `?cor=feltro|vinho|noite`, `?jogos=N` (jogos extras), `?sorteio=estante|carrossel`, `?jogos_ver=estante|grade`.
Âncoras: `#home #games #night #spin #rank #profile #config`.
O app começa **sem noite marcada** e, no primeiro acesso, mostra o **login simulado** (doc 18). Os testes antigos usam `mockups/dev/_base.mjs`, que já abre logado; `login.mjs` testa o login. Preferência de visualização fica por aparelho (localStorage `nj-vw`).

Ferramentas e testes: `mockups/dev/README.md`.

## Decisões fechadas
- Grupo único; admins editam todas as regras; mudanças importantes precisam de aprovação do grupo; conquistas validadas por maioria dos presentes (7 dias), admin só desempata.
- Pontuação: colocação final do jogo da noite dá pontos de ranking (10, 7, 5, 3, 2, 1; empate divide); estatísticas e conquistas contam cada partida.
- Tempo real só no sorteio (roleta, quem joga, vaga): o servidor decide, faz um broadcast e cada aparelho anima.
- Presença: apenas pendente / vai / não vai. Sala fechada por padrão; anfitrião ou admin abre e fecha. Iniciar jogo ou sorteio exige noite ativa e sala aberta.
- Fila de espera persiste entre jogos ("A fila da noite continua": manter, sortear de novo, escolher). Modos: "Quem quiser sai", "Sorteio", "Sorteio sem o campeão"; opção "Revezar a cada partida". Sem votação.
- Faixa da roleta fixa em 30 capas; a estante sorteia entre uma amostra de até 9.
- Noite: começa vazia; cadastro na tela de configuração (prazo automático = data − 1 dia); "Repetir a última noite" só se houver anterior; "Encerrar noite" arquiva; noite cancelada oferece Reativar ou Marcar outra. Sem recorrência.
- Anfitrião = dono da casa; locais salvos lembram o dono; a sugestão por nome ("Casa da Carla") nunca sobrescreve escolha manual.
- Ingresso: tira em 18 faixas com inclinação contínua; soltar abaixo de ~78% volta; toque na tesoura rasga sozinho; "Não vou" treme com carimbo vermelho.

## Pendências em aberto
- Nome do projeto.
- Lista de conquistas, XP e categorias da Liga (admins configuram depois).
- Modo de revezamento padrão por jogo (hoje só sugestão).
- Quem pode girar a roleta.
- Capa com foto ou caixa genérica.
- Acabamento e peso da estante (arquivo ~1,3 MB, three.js duplicado).
- Abertura automática da sala por horário.
- Não testado em iPhone/Safari/Android reais. Vibração não funciona no iOS; campos de hora seguem o idioma do aparelho.

## Ideias de polimento
Sala como porta que abre; pódio com barras subindo; medalha saindo de uma caixa; dados 3D reais; sons.

## Pré-requisitos do app real
Supabase, Vercel, OAuth Google (Google Cloud), token do BGG como app não comercial.
- Fase 1 (MVP): login, convite, catálogo com regras, sala da noite, sorteio ao vivo, partidas e placar.
- Fase 2: conquistas, perfil completo, painel admin, push, BGG.

## Lições
- Classe CSS `.grab` colidiu (gaveta x alça do ingresso); virou `.holding`.
- Layouts absolutos de tamanho fixo quebram; usar fluxo responsivo.
- Dois carimbos ao mesmo tempo: marcar o antigo como `.out` antes.
- `scrollIntoView` rolava o `.app`; usar `overflow:clip` + `scrollTo`.
- Toast sobrepõe sheets: `openSheet` esconde o toast.
- 20/12/2026 é domingo; a data de exemplo é sáb 19/12.

## Fluxo de PR
Agente abre o PR com `gh api` (nunca `gh pr create`); quem confirma e mergeia é o dono. Depois do merge, novos commits pedem novo PR. A integração não consegue criar repositório nem ativar GitHub Pages (ativar em Settings: branch main, /root).

## Operação: repositório, PR e ambiente

### Dados do repositório
- Dono/repo: `nycolasautovale/Noite-de-jogos` (público). Branch padrão: `main`. Não há CONTRIBUTING.md nem CI.
- Clone local usado: `/projects/sandbox/noite-de-jogos`. Se não existir: `git clone https://github.com/nycolasautovale/Noite-de-jogos.git` (HTTPS; o sandbox não tem chave SSH). No sandbox o `git push` já vem autenticado.
- Nunca commitar direto na `main`. Cada rodada de trabalho usa uma branch nova a partir de `origin/main` (ex.: `feat/<assunto>` ou `docs/<assunto>`), porque a anterior já foi mergeada.

### Fluxo de PR (igual ao que vinha sendo feito)
1. `git fetch origin && git checkout -b feat/<assunto> origin/main`
2. Fazer a mudança, remontar (`python3 mockups/build.py`) e testar no navegador.
3. Commitar com mensagem curta em português (`feat:`, `fix:`, `docs:`), `git push -u origin <branch>`.
4. Antes de abrir, checar PRs existentes: `gh api "repos/nycolasautovale/Noite-de-jogos/pulls?state=all&per_page=10"`.
5. Abrir o PR só com REST: `gh api repos/nycolasautovale/Noite-de-jogos/pulls -f title="..." -f body="..." -f head="<branch>" -f base="main"`. Nunca `gh pr create`, nem outros `gh pr`/`gh issue` (usam GraphQL e falham aqui).
6. Responder com o link do PR (`html_url`). **Quem confirma e faz o merge é sempre o usuário.** O agente não mergeia.
7. Depois do merge, novos commits exigem nova branch e novo PR.

### Limitações da integração
HTTP 403 para criar repositório, renomear e ativar GitHub Pages. Se o usuário quiser publicar o protótipo, ele ativa em Settings > Pages (branch main, pasta /root).

### Ambiente de teste (não vem pronto, é reinstalado a cada sessão)
- `cd mockups/dev && npm install && npm run chromium` (Chromium vai para `mockups/dev/pw`, ignorado pelo git).
- Rodar: `PLAYWRIGHT_BROWSERS_PATH=./pw node vazio.mjs`. Testes de referência: vazio, cfg, locais, tkt, rasgo, bug3, carry, flow4, shelf, many (passavam na última rodada). `rt.mjs` exige servidor http e contexto de navegador compartilhado.
- Para WebGL sem GPU, o Chromium precisa de `--no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist`.
- A ferramenta Playwright embutida do Kiro não abre `file://` nem localhost; use o Playwright próprio por script.
- Capturas de tela vão em `/projects/sandbox/.kiro/artifacts/screenshots` (aba Artifacts). O usuário não tem acesso ao terminal, então mostre resultados no chat ou por PR.
- Recompilar 3D: `npm run bundles` em `mockups/dev` (esbuild; `--format=iife --global-name=Medal3D|Shelf3D --target=es2019`).

### Mapa do código
- `mockups/src/`: `app.js` (estado em `S`: `S.ev` noite atual, `S.prevEv` anterior, `S.places` locais, `S.m` partida), `art.js`, `base.css`, `theme-b.css`, `theme-c.css`, `medal3d.js`, `shelf3d.js` e seus `.bundle.js`, `fonts/`.
- `mockups/build.py` gera só `mockups/index.html`, autônomo (fontes em base64) = base.css + theme-b.css + theme-c.css + bundles 3D (~1,3 MB).
- Funções principais em `app.js`: renderHome/renderHomeEmpty, bindTicket/tearTicket/shakeNo, renderNight, renderConfig/saveCfg/repeatPrev/rememberPlace/suggestHost, endNight, startGame/openDraw/showDraw/openCarry, openVaga/drawLeaver/showLeaver, runSpin/runSpinShelf/seqFor/shelfSample, stage3D, fillShelf.
- Sempre editar `src/` e remontar; nunca editar os HTMLs gerados.

### Como o usuário trabalha
- Fala português, quer respostas simples, diretas, sem emojis em texto ou interface.
- Pede muito "polir" antes de construir o app real; costuma testar e apontar bugs visuais (ex.: rasgo do ingresso, rótulos invisíveis). Quer comportamento verificado, não só código.
- Rejeita visual genérico de IA: sem neon roxo/ciano, sem escuro com acento ácido. Ver `.kiro/steering/design.md`.
- Regra de ouro: não declarar pronto sem abrir no navegador, exercitar o fluxo e conferir.

## Prompt para colar na nova sessão
> Continue o projeto Noite de Jogos. O repositório é nycolasautovale/Noite-de-jogos (clone via HTTPS, crie uma branch nova a partir de origin/main). Leia `docs/17-continuar-em-nova-sessao.md`, `.kiro/steering/design.md` e `.kiro/steering/projeto.md` antes de qualquer coisa. Responda em português, linguagem simples, sem emojis. A direção C é a escolhida; estamos polindo o protótipo, ainda sem construir o app real. Verifique no navegador antes de dizer que está pronto. Abra PR com `gh api`; eu faço o merge. Hoje quero polir: <escreva aqui>.
