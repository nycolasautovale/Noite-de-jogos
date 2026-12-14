# 04. Conquistas

## Tipos

- **Automáticas:** concedidas pelo sistema a partir de dados confirmados. Exemplo: "10 noites seguidas".
- **Por validação:** eventos da mesa que o sistema não vê. Exemplo: "Tirou 20 no d20 três vezes". Passam por aprovação dos jogadores.
- **Secretas:** só aparecem depois de desbloqueadas.
- **Personalizadas:** criadas pelos admins (exemplo: "Quem derrubou o tabuleiro"). Também passam por validação. Tudo o que é regra de conquista é configurável (ver `11`). A lista inicial está em `10`.

Exemplos de conquistas: "Primeira vitória", "10 noites seguidas", "Venceu sem nunca ter jogado antes", "Rolou 20 no d20 três vezes", "Último colocado e feliz", "Trouxe um jogo que ninguém conhecia".

## Raridade

Comum, Rara, Épica e Lendária. Cada conquista mostra o percentual do grupo que a possui.

## Progressão

- **XP e níveis:** cada presença, partida e vitória dá XP. A subida de nível tem animação. Níveis temáticos: Novato, Aventureiro, Veterano, Lenda.
- **Liga de 8 insígnias:** uma por categoria de jogo (tabuleiro estratégico, cartas, jogo de festa, jogo de celular, cooperativo e outras). Completar as 8 dá o título "Campeão da Liga". Inspiração em jogos de monstros de bolso, com **nomes e artes originais**.
- **Classes de jogador**, calculadas pelo jeito de jogar:
  - Estrategista: vence mais jogos pesados.
  - Sortudo: vence mais jogos de dados.
  - Anfitrião: traz mais jogos e recebe mais noites.
  - Caçador de trends: propõe mais brincadeiras de TikTok e Instagram.
- **Prêmios do mês e do ano:** "MVP do mês", "Mais presente", "Maior virada".

## Validação

Vale para conquistas por validação e personalizadas.

1. A pessoa solicita a conquista, informando a noite em que aconteceu. **Prova (foto ou comentário) é opcional.**
2. Os jogadores presentes naquela noite recebem um pedido para aprovar ou rejeitar ("você viu isso acontecer?").
3. É concedida por **maioria simples dos presentes**, sem contar quem pediu. Vale para todas as raridades. Com apenas 2 presentes, a outra pessoa precisa aprovar.
4. Quem pede não vota em si mesmo. Só quem estava presente naquela noite vota.
5. Se não houver votos suficientes em **7 dias**, o pedido expira e pode ser refeito.
6. O **admin não concede conquistas diretamente.** Ele só **desempata** disputas, e isso aparece no histórico ("desempate do admin"). Com mais de um admin, qualquer um que não esteja envolvido na disputa pode desempatar.
7. **Registro de auditoria**, visível a todos: quem pediu, quem votou, a decisão e a intervenção do admin.
8. Se um resultado de partida for corrigido, as conquistas automáticas que dependiam dele são recalculadas e podem ser retiradas.

## Visual

- **Camadas em SVG:** forma da base (escudo, hexágono, estrela, medalhão), moldura por raridade (bronze, prata, roxo brilhante, dourado com partículas), ícone central e efeitos de brilho.
- **Interatividade:** a insígnia é um **objeto 3D com espessura** (WebGL), que a pessoa gira com o dedo e que reflete a luz. A rotação é livre em todas as direções, continua pela inércia e para onde o dedo deixou, sem voltar sozinha para a frente. O verso mostra a mesma arte. Dois toques voltam a medalha para a frente. Em aparelhos sem WebGL, cai para uma inclinação simples em 2D.
- **Confete animado** na tela de desbloqueio: uma explosão a partir da medalha e uma chuva contínua.
- **Desbloqueio:** animação de "Conquista desbloqueada", com queda, brilho, confete e som opcional.
- **Bloqueadas:** aparecem em silhueta.
- **Ícones:** biblioteca de ícones temáticos de jogos (como a game-icons.net). A licença e o crédito exigido serão conferidos antes do uso.
- **Aprovação:** cada imagem é mostrada ao dono do projeto antes de entrar.
- **Direitos autorais:** sem reproduzir artes ou nomes oficiais de franquias. Só inspiração.
- **Arte própria (opcional, depois):** imagens geradas em ferramentas externas podem substituir o ícone padrão. O sistema aceita uma imagem no lugar do ícone.
