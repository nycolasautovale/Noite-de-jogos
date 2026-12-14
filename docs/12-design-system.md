# 12. Design system e temas

**Status:** direção escolhida em dezembro de 2026, ver a seção "Decisão" no fim deste arquivo. O texto abaixo é a proposta original.

**Status anterior:** em revisão. O tema Neon descrito abaixo (roxo e ciano com brilho) foi considerado genérico e deve ser substituído. Duas novas direções estão em `mockups/` como protótipos clicáveis (A: Biblioteca, B: Caixa de jogo), aguardando escolha do dono do projeto. As seções de componentes, movimento, som e tecnologia continuam válidas. A diretriz de design está em `.kiro/steering/design.md`.

Meta: um app com acabamento de plataforma de jogos (inspiração em bibliotecas de jogos de PC e console, perfis com vitrines e conquistas, HUDs de jogos). Não é só trocar cores e fontes. Cada tema muda materiais, iluminação, movimento, som e a forma dos componentes.

Inspiração é só inspiração: sem reproduzir marcas, logotipos, artes ou nomes de plataformas ou franquias.

## 1. Princípios

1. **Profundidade em camadas.** Fundo, superfícies e elementos flutuantes têm sombras, brilhos internos e desfoque, para a tela parecer um espaço e não uma folha.
2. **Tudo reage.** Todo toque tem resposta visual, sonora e tátil. Nada é estático.
3. **Luz com sentido.** Existe uma fonte de luz. Cartas, badges e botões refletem o dedo ou a inclinação do celular.
4. **Hierarquia de recompensa.** Ações pequenas têm feedback pequeno. Uma conquista lendária tem cerimônia.
5. **Fora do caminho na mesa.** Durante a partida o app é sóbrio, com botões grandes e poucas distrações.
6. **Rápido.** Alvo de 60 quadros por segundo em celulares médios, com degradação automática em aparelhos fracos.

## 2. Fundamentos

### 2.1 Camadas visuais (elevação)

| Camada | Uso | Tratamento |
|---|---|---|
| 0, fundo | Pano de fundo do app | Gradiente profundo, ruído sutil (grain) e partículas lentas |
| 1, superfície | Cartões e painéis | Vidro fosco (desfoque + transparência), borda de 1 px com gradiente |
| 2, elevada | Modais, menus, destaques | Sombra longa suave, brilho na borda superior |
| 3, flutuante | Toasts, conquistas, roleta | Sombra colorida, glow, leve inclinação 3D |

### 2.2 Tipografia (sistema, não uma fonte só)

Três papéis por tema: **título** (personalidade), **texto** (legibilidade) e **números** (placar, relógio e dados, em algarismos tabulares para não "dançarem").

| Tema | Título | Texto | Números |
|---|---|---|---|
| Neon | Chakra Petch | Manrope | JetBrains Mono |
| Cartoon | Fredoka | Nunito | Fredoka (tabular) |

Fontes de licença livre (OFL, via Google Fonts). A licença é conferida antes do uso. Escala tipográfica fixa (12, 14, 16, 20, 24, 32, 48, 64) com títulos em caixa alta e espaçamento de letras no Neon.

### 2.3 Ícones

Conjunto próprio em SVG, com traço consistente por tema (fino e luminoso no Neon, grosso com contorno no Cartoon). Ícones animados nos estados (um dado que gira, uma taça que brilha).

### 2.4 Materiais e texturas

- **Neon:** vidro fosco, metal escovado nas molduras, brilho (bloom), linhas de grade em perspectiva ao fundo, scanlines muito discretas, partículas.
- **Cartoon:** papel levemente texturizado, tinta com contorno, sombra recortada (sem desfoque), pontilhado (halftone) nos fundos.

### 2.5 Iluminação interativa

Brilho que acompanha o dedo ou a inclinação do aparelho nas cartas de jogo, badges e cartão do jogador. Implementado com gradientes que se movem e com shaders leves.

## 3. Tema Neon (principal)

**Conceito:** HUD futurista de jogo, escuro, com vidro, luz e energia.

### Cores

| Papel | Valor |
|---|---|
| Fundo 0 | `#07070F` |
| Fundo 1 | `#0E0E22` |
| Superfície 1 (vidro) | `#14143A` a 70% |
| Superfície 2 | `#1C1C4D` |
| Borda sutil | `rgba(139, 92, 246, 0.25)` |
| Destaque primário | `#8B5CF6` |
| Destaque secundário | `#22D3EE` |
| Destaque terciário | `#F472B6` |
| Sucesso / Aviso / Perigo | `#34D399` / `#FBBF24` / `#FB7185` |
| Texto 1 / 2 / 3 | `#F1F5F9` / `#A7B0D6` / `#6B7299` |

Cores de raridade: Comum `#9CA3AF`, Rara `#38BDF8`, Épica `#A855F7`, Lendária gradiente `#FBBF24` a `#F97316`.

### Detalhes de assinatura
- Fundo com **horizonte em grade** em perspectiva, com parallax leve.
- Botões primários com **gradiente animado** e brilho que passa a cada poucos segundos.
- Bordas com **luz que percorre o contorno** nos elementos ativos.
- Números de placar com **efeito de contador** (rolam de um valor para outro).
- Títulos de seção com **corte angular** nos cantos, como painéis de jogo.

## 4. Tema Cartoon

**Conceito:** jogo de festa em formato de quadrinho, claro, alegre e tátil.

### Cores

| Papel | Valor |
|---|---|
| Fundo | `#FFF4D6` |
| Superfície | `#FFFFFF` |
| Contorno e texto | `#1B1B2F` |
| Azul | `#4F7CFF` |
| Laranja | `#FF8A3D` |
| Verde | `#2EC4A0` |
| Rosa | `#FF5FA2` |
| Amarelo | `#FFD23F` |

### Detalhes de assinatura
- Contorno de 3 px e **sombra deslocada sólida** (4 px) em todos os elementos.
- Botões que **afundam** ao toque (a sombra some e o botão desce).
- Animações com **esticar e amassar** (squash and stretch), balões de fala nas notificações.
- Confete colorido, estrelinhas e onomatopeias ("POW!") nas conquistas.
- Fundos com pontilhado e formas geométricas flutuando.

## 5. Telas e componentes de assinatura

### 5.1 Início (o "Lobby")
- **Cartão da próxima noite:** contagem regressiva, avatares empilhados de quem confirmou, local e anfitrião, botão grande "Sortear jogo".
- **Feed de atividade**, no estilo de atividade de amigos: "Ana desbloqueou *Em Alta*", "Bruno subiu para o nível 7".
- **Mini ranking** do mês e conquistas recentes.

### 5.2 Biblioteca de jogos
- Grade de capas, com **carta que inclina** e brilho holográfico ao toque.
- Filtros em chips (jogadores, duração, complexidade, tipo) e busca instantânea.
- Selos nos cantos: "dono ausente", "novo", "favorito do grupo".
- Visão alternativa em **estante**, com as caixas lado a lado.

### 5.3 Página do jogo
- **Banner com parallax** e a capa em destaque.
- **Ficha técnica visual:** medidores para duração e complexidade, ícones de jogadores.
- Abas: **Regras** (com resumo rápido e índice), **Estatísticas**, **Histórico**, **Ranking do jogo**.
- Botão "Iniciar jogo" fixo no rodapé.

### 5.4 Roleta (momento de suspense)
- Dois formatos, escolhidos por tema:
  - **Carrossel de cartas** (Neon): as capas passam em alta velocidade, desaceleram com estalos sonoros e vibração, e a vencedora ganha zoom, brilho e partículas.
  - **Roda** (Cartoon): gira com física, a seta balança nas divisões.
- Revelação do jogo com tela cheia curta, nome em destaque e botão "Jogar" ou "Sortear de novo".
- Os filtros da noite aparecem em chips acima, para todos verem o que entrou no sorteio.

### 5.5 Dados
- **Mesa 3D com física** (Three.js): arrastar e soltar para lançar, quicam e batem nas bordas.
- **Materiais por tema:** acrílico translúcido com brilho (Neon), dado de papel recortado (Cartoon). Futuros temas podem usar madeira, metal e outros.
- d4 a d100, vários ao mesmo tempo, soma automática e histórico das últimas rolagens.
- **Falhas e críticos** (1 e 20 no d20) têm efeito próprio: tela treme, flash e som.
- Sacudir o celular lança os dados, onde o aparelho permitir. Botão de lançar sempre disponível.

### 5.6 Modo partida
- **HUD enxuto**: nome do jogo, participantes e botão grande "Registrar partida".
- Ferramentas em **gaveta** que sobe de baixo: regras, dados, cronômetro, notas.
- Tela sempre ligada e brilho reduzido, para não incomodar na mesa.
- Ao registrar a vitória: animação de coroa passando para o vencedor e contador de vitórias atualizado.

### 5.7 Pódio (fim do jogo)
- **Cena cinemática curta:** holofote, plataformas de colocação subindo, nomes e avatares aparecendo, confete.
- Mostra os pontos do ranking, o XP ganho e as conquistas desbloqueadas na sequência.
- Botão "Compartilhar" gera uma **imagem do resultado**, com o visual do tema.

### 5.8 Perfil
- **Banner** e **avatar com moldura animada** (molduras desbloqueáveis).
- **Anel de XP** ao redor do nível, que enche com animação.
- **Vitrine** com 3 a 6 conquistas escolhidas, com efeito de inclinação.
- **Cartão do jogador:** formato de carta colecionável, com classe, título, estatísticas e brilho holográfico. Pode ser **compartilhado como imagem**.
- Abas: Visão geral, Conquistas, Estatísticas, Histórico.

### 5.9 Conquistas
- Grade com ícone, nome, raridade e **percentual do grupo que tem**.
- Barra de progresso nas que ainda não foram conquistadas.
- **Detalhe:** o badge grande em 3D, que inclina com o dedo, com a história da conquista, a data e quem a validou.
- **Desbloqueio com níveis de cerimônia:**
  - Comum: aviso rápido no topo (toast), som curto.
  - Rara e épica: painel que sobe, brilho e partículas.
  - Lendária: tela cheia, câmera lenta, raios de luz, som próprio e vibração em padrão.

### 5.10 Placar e rankings
- Tabela no estilo de **leaderboard de esports**: posição, avatar, nome, pontos, setas de variação e tendência.
- **Animação de reordenação** quando as posições mudam.
- Filtros noite, mês e ano, com o campeão em destaque no topo.

### 5.11 Painel do admin
Visual mais sóbrio e funcional (tabelas, formulários, pré-visualização), mas com os mesmos componentes e o tema do usuário.

## 6. Movimento

- **Física de mola** (springs) em vez de curvas fixas, para parecer natural.
- **Durações:** microinterações de 120 a 250 ms, transições de tela de 400 a 700 ms, cerimônias de conquista de 2 a 5 s.
- **Transições compartilhadas:** a capa do jogo "voa" da lista para a página do jogo.
- **Escalonamento:** itens de lista entram em sequência.
- **Impacto ("juice"):** pausa curta no impacto, tremor leve de tela, partículas e flash em eventos importantes.
- **Estados de carregamento** com *skeletons* animados, nunca tela vazia.
- **Movimento reduzido:** quem ativa essa opção no celular vê versões simples, sem tremor nem parallax.

## 7. Som e vibração

- **Sons por tema**, em cerca de 20 eventos: toque, confirmar, erro, estalo da roleta, revelação, dado batendo, subir de nível, conquista (3 níveis), pódio.
- **Desligados por padrão**, com um botão para ligar. Respeitam o modo silencioso.
- **Origem dos sons:** síntese em código (Web Audio) ou bancos de som livres (por exemplo, pacotes CC0). A licença é conferida antes.
- **Vibração** em padrões distintos (leve no toque, pulso duplo no acerto, longa na conquista lendária), onde o aparelho suportar.

## 8. Tecnologia

| Necessidade | Ferramenta proposta |
|---|---|
| Animação de interface | Framer Motion e View Transitions |
| 3D (dados, badges) | Three.js com React Three Fiber |
| Animações complexas e vetoriais | Rive ou Lottie |
| Brilhos e holográfico | Shaders (WebGL) leves e gradientes CSS |
| Partículas | Canvas ou WebGL, com limite de quantidade |
| Som | Web Audio / Howler |
| Vibração | Vibration API |
| Tela ligada | Wake Lock API |
| Imagem de compartilhamento | Geração em canvas |

### Desempenho e acessibilidade
- Três níveis de qualidade (alta, média, baixa). O app escolhe sozinho pelo aparelho e a pessoa pode mudar. A baixa desliga desfoque, 3D e partículas.
- Contraste de texto verificado (WCAG AA) em todos os temas.
- Áreas de toque de pelo menos 44 px.
- Respeito a movimento reduzido e a texto maior do sistema.

## 9. O que eu faço e o que depende de arte externa

**Eu faço em código:** interface, componentes, animações, shaders, 3D dos dados, badges em camadas, partículas, sons sintetizados, geração de imagens de compartilhamento e a lógica de temas.

**Depende de arte externa (opcional):** ilustrações de alto nível (mascote, personagens, capas), ícones de conquista desenhados à mão, trilha musical e sons gravados. Eu não gero essas artes. O sistema já nasce pronto para receber esses arquivos no lugar dos padrões em código.

## 10. Processo para chegar ao nível premium

1. **Protótipo visual** (vitrine de componentes) no tema Neon: carta de jogo, badge 3D, dado, roleta e pódio. Eu mostro por capturas de tela para você aprovar ou pedir ajustes.
2. Ajustar o que não agradou, antes de construir o app.
3. Repetir para o Cartoon.
4. Só depois ligar tudo às telas e à lógica do app.

## 11. Pontos em aberto

1. Mascote do app (um personagem para dar vida aos temas). Opcional.
2. Sons: sintetizados em código ou bancos livres.
3. Nome do projeto, que define o logotipo.
4. Se Arcade retrô e Madeira entram depois (ver `05`).

## Decisão (dezembro de 2026)

O dono do projeto escolheu uma combinação, hoje em `mockups/direcao-c.html`:

- **Roleta da Direção A** (carrossel de capas que desacelera), agora **ao vivo para todos** (ver `14`).
- **Visual da Direção B** (papel, contorno de tinta, sombras sólidas, adesivos, fonte pesada), sem a cor azul-cobalto, que foi considerada forte demais.
- **Cor de fundo: feltro verde** (a mesa de jogo), com **vinho** e **noite** (azul-marinho apagado) como alternativas escolhidas no perfil. Cada pessoa pode escolher.
- **Medalha em 3D** que gira com o dedo (dois tipos: adesivo de acrílico e medalha de metal).
- **Confete animado** na conquista desbloqueada.

Pontos ainda em aberto: confirmar a cor padrão (feltro, vinho ou noite) e decidir a estante 3D no lugar do carrossel (ver `13`).
