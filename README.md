# Noite de Jogos (nome provisório)

Plataforma PWA para um grupo fixo de amigos que se reúne a cada ~15 dias para jogar: jogos de tabuleiro, de celular, trends de TikTok/Instagram e brincadeiras de festa.

**Status:** planejamento. Ainda não há código. Toda a especificação está em [`docs/`](docs/).

## O que a plataforma faz

- Login com Google e perfil personalizável (nick, foto, banner, títulos, molduras, vitrine).
- Catálogo de jogos do grupo, com regras escritas no app.
- Presença por noite e roleta que sorteia o jogo entre os compatíveis com quem está lá.
- Dados interativos e outras ferramentas de mesa.
- Placar da noite, mensal e anual, com confirmação dos participantes.
- Conquistas, XP e níveis com validação pelos jogadores.
- Temas visuais escolhidos por cada usuário.
- PWA instalável e com uso offline básico.

## Documentação

| Arquivo | Conteúdo |
|---|---|
| [01-visao-e-decisoes.md](docs/01-visao-e-decisoes.md) | Objetivo, escopo e todas as decisões tomadas |
| [02-funcionalidades-e-fases.md](docs/02-funcionalidades-e-fases.md) | O que entra em cada fase |
| [03-modo-partida-e-placar.md](docs/03-modo-partida-e-placar.md) | Como funciona jogar, repetir partidas, confirmar e pontuar |
| [04-conquistas.md](docs/04-conquistas.md) | Tipos, raridades, validação e visual das conquistas |
| [05-perfil-e-temas.md](docs/05-perfil-e-temas.md) | Perfil personalizável e temas |
| [06-pesquisa-e-referencias.md](docs/06-pesquisa-e-referencias.md) | Apps parecidos e o que aproveitar |
| [07-apis-e-integracoes.md](docs/07-apis-e-integracoes.md) | BoardGameGeek e outras APIs, com ressalvas |
| [08-arquitetura-e-dados.md](docs/08-arquitetura-e-dados.md) | Stack proposta e modelo de dados |
| [09-pendencias-e-proximos-passos.md](docs/09-pendencias-e-proximos-passos.md) | O que falta decidir e o que vem a seguir |
| [10-lista-de-conquistas.md](docs/10-lista-de-conquistas.md) | Lista inicial de 36 conquistas (proposta) |
| [11-painel-do-admin.md](docs/11-painel-do-admin.md) | Regras configuráveis, admins e aprovação de mudanças |
| [12-design-system.md](docs/12-design-system.md) | Sistema de design, telas, movimento e som (direção visual escolhida: C) |
| [13-estante-3d.md](docs/13-estante-3d.md) | Estante 3D como segunda forma de ver os jogos e o sorteio (escolha por pessoa) |
| [14-roleta-ao-vivo.md](docs/14-roleta-ao-vivo.md) | Roleta vista ao vivo por todos os presentes, com filtros |
| [15-sala-da-noite.md](docs/15-sala-da-noite.md) | Sala da noite: confirmação, abrir e fechar, prazo e lembretes |
| [16-fila-de-espera.md](docs/16-fila-de-espera.md) | Sorteio de quem joga e fila de espera quando o jogo não comporta todos |
| [17-continuar-em-nova-sessao.md](docs/17-continuar-em-nova-sessao.md) | Resumo, decisões, pendências e prompt para continuar em outra sessão |
| [18-login-e-sessao.md](docs/18-login-e-sessao.md) | Login com Google por convite e sessão que continua conectada |
| [19-tema-opala.md](docs/19-tema-opala.md) | Tema Opala (delicado, madrepérola e céu ao entardecer), escolhido entre três opções |
| [mockups/](mockups/) | Protótipo clicável (`mockups/index.html`, arquivo único, responsivo). Abre **sem noite marcada**; `index.html?demo=noite` carrega uma noite de exemplo. Código-fonte em `mockups/src/`, montagem com `python3 mockups/build.py`. Ferramentas e testes em `mockups/dev/` |

## Ordem de leitura sugerida

1. `01-visao-e-decisoes.md`
2. `02-funcionalidades-e-fases.md`
3. `03` e `04`, que são as regras mais detalhadas
4. `09-pendencias-e-proximos-passos.md`
