# 01. Visão e decisões

## Visão

Plataforma para um **grupo único** de amigos que se reúne a cada cerca de 15 dias para jogar. O app organiza a noite (presença, escolha do jogo, regras à mão), registra resultados com credibilidade (placar mensal e anual) e dá identidade ao grupo (perfil, conquistas, temas, animações), com visual jovem e geek.

Nem todos vão a todas as noites. Por isso a presença é registrada por encontro, e a roleta e o placar consideram só quem está lá.

## Fora de escopo

- Vários grupos independentes.
- Venda, anúncios ou qualquer uso comercial.
- Versão dos jogos para jogar dentro do app (o app apoia o jogo na mesa, não o substitui).
- Placar ao vivo e controle de turnos em tempo real nos celulares.

## Decisões tomadas

| Tema | Decisão |
|---|---|
| Grupo | Único. Entrada por convite (link ou código). Pode haver mais de um admin |
| Regras configuráveis | Os admins editam, acrescentam e customizam qualquer regra pelo painel (ver `11`) |
| Mudanças de regra | Mudanças importantes (pontos, quórum, XP, condições de conquista, admins) precisam de aprovação do grupo. Reaplicação ao passado é permitida, com prévia. Tudo fica no registro de auditoria |
| Login | Google |
| Idioma | Somente português |
| Plataforma | PWA instalável no celular |
| Visual | Jovem, animado e interativo. Temas escolhidos por cada usuário |
| Presença | Lista de presença por encontro |
| Pontuação do ranking | O jogo da noite inteiro vale uma colocação (1º = 10, 2º = 7, 3º = 5, 4º = 3, 5º = 2, 6º = 1, editável). Ver `03` |
| Estatísticas e conquistas | Contam cada partida individualmente |
| Repetição de jogos | Sem rodadas fixas. O grupo joga de novo quantas vezes quiser e encerra quando decidir |
| Cor padrão do app | Noite (azul-marinho apagado). Feltro e vinho como opções do perfil |
| Fila de espera | Quando o jogo não comporta todos: sorteio ao vivo de quem joga e fila. Revezamento por "quem quiser sai", sorteio ou sorteio sem o campeão. Sem votação (ver `16`) |
| Tempo real | Não há durante a partida. Uma pessoa opera o placar; os demais confirmam no fim. **Exceção:** o giro da roleta e os sorteios de jogadores e de vaga são vistos ao vivo por todos (ver `14`) |
| Votação de data e jogos | Fase 2 |
| BoardGameGeek | Cadastro manual primeiro. Busca no BGG entra por cima, depois |
| Jogos de celular e trends | Cadastro com link e regras. Desafios aleatórios na fase 2 |
| Regras dos jogos | Texto escrito no app (Markdown), com links opcionais para PDF ou vídeo |
| Fotos | Upload livre (perfil e banner) |
| Imagens das conquistas | Arte em código (SVG e animações) com ícones de biblioteca. O dono do projeto aprova cada imagem. Arte própria é opcional e vem depois |
| Validação de conquistas | Maioria dos presentes aprova, prazo de 7 dias, prova opcional. Admins só desempatam, e nunca em casos em que são parte |
| Referências geek | Inspiração em jogos e plataformas conhecidas, com nomes e artes originais (sem usar material oficial de franquias) |

## Princípios

- **Divertido primeiro.** O app não pode atrapalhar a mesa. Mexer no celular durante o jogo deve ser opcional.
- **Confiável.** Resultados e conquistas passam por confirmação dos jogadores, e o admin não concede nada sozinho.
- **Simples de operar.** Uma pessoa registra, os outros confirmam uma vez.
- **Funciona offline na mesa.** Regras, dados e placar não dependem de internet.
