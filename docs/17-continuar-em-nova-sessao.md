# 17. Continuar em uma nova sessão

Pacote de passagem de bastão para seguir polindo o protótipo (ainda sem app real).

## Resumo
"Noite de Jogos" (nome provisório) é um PWA para um grupo fixo de amigos que se encontra a cada cerca de 15 dias para jogos de tabuleiro, celular e festa. Existem três protótipos clicáveis e responsivos; **a direção C é a escolhida**. A e B ficam só como referência.

- Repositório: https://github.com/nycolasautovale/Noite-de-jogos
- Branch de trabalho: `feat/direcao-c` (PR #15 aberto; #1 a #14 já mergeados pelo dono)
- Protótipo: `mockups/direcao-c.html` (fonte em `mockups/src/`, montagem `python3 mockups/build.py`)

## Direção C
Visual do B (papel, contorno de tinta, sombras duras, adesivos; fontes Bowlby One e Figtree) + roleta em carrossel do A + sorteio ao vivo + medalha 3D + confete animado. Descartados: neon roxo/ciano e "escuro com acento ácido" (cara de IA). Regras visuais em `.kiro/steering/design.md`.

Tema padrão **noite** (#243059); alternativas feltro (#15523F) e vinho (#5A2040), escolhidas no perfil.

## Como abrir e testar
Parâmetros de URL: `?demo=noite` (noite de exemplo), `?cor=feltro|vinho|noite`, `?jogos=N` (jogos extras), `?sorteio=estante|carrossel`, `?jogos_ver=estante|grade`.
Âncoras: `#home #games #night #spin #rank #profile #config`.
O app começa **sem noite marcada**. Preferência de visualização fica por aparelho (localStorage `nj-vw`).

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

## Prompt para colar na nova sessão
> Continue o projeto Noite de Jogos. O repositório é nycolasautovale/Noite-de-jogos (clone via HTTPS, trabalhe na branch feat/direcao-c ou numa nova se ela já foi mergeada). Leia `docs/17-continuar-em-nova-sessao.md`, `.kiro/steering/design.md` e `.kiro/steering/projeto.md` antes de qualquer coisa. Responda em português, linguagem simples, sem emojis. A direção C é a escolhida; estamos polindo o protótipo, ainda sem construir o app real. Verifique no navegador antes de dizer que está pronto. Abra PR com `gh api`; eu faço o merge. Hoje quero polir: <escreva aqui>.
