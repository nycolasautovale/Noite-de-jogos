# 15. Sala da noite

**Status:** decidido e demonstrado no protótipo (aba "Noite").

## Ciclo de vida da noite

O app **começa sem nenhuma noite marcada**. O ciclo é:

1. **Sem noite:** o início mostra "Nenhuma noite marcada". **Qualquer membro** pode votar numa data sugerida ou usar **Marcar a noite**; quem marca vira o anfitrião daquela noite. Só pode haver uma noite futura marcada por vez. A sala da noite também fica vazia, e não dá para iniciar jogo nem sortear.
2. **Marcar a noite:** a tela de detalhes abre em modo de cadastro, com os campos vazios (horário sugerido: 20h). Ao escolher a data, o prazo para confirmar se preenche sozinho um dia antes (pode ser mudado). O botão **Repetir a última noite** só aparece quando já existe uma noite anterior. Ao criar, o grupo é avisado, todas as respostas começam como "sem resposta" e o ticket aparece no início.
3. **Antes da noite:** confirmações, edição dos detalhes e, se preciso, cancelamento.
4. **Durante a noite:** a **sala abre sozinha** quando o primeiro confirmado toca em "Entrar na sala", a qualquer hora, sem depender do horário marcado nem de permissão. Entrar na sala também confirma a presença de quem ainda não respondeu. Jogos e sorteios só funcionam com a sala aberta.
5. **Encerrar a noite:** qualquer confirmado pode encerrar, pelo botão na sala, com confirmação. Se ninguém encerrar, a sala fecha sozinha depois de cerca de 8 horas sem atividade (valor a validar). O anfitrião ou um admin pode reabrir se alguém encerrar por engano. A sala fecha, as respostas são zeradas, a noite vai para o arquivo e o app volta ao estado sem noite marcada. A noite arquivada alimenta o "Repetir a última noite".
6. **Noite cancelada:** o ticket mostra "CANCELADA" e oferece **Reativar noite** ou **Marcar outra noite**.

Nada fica preenchido de antemão: nem data, nem local, nem confirmações.

## Por que existe

Confirmar presença antes só mudava um botão. A sala da noite é onde se vê **quem vai, quem não vai, quem não respondeu e quando cada um respondeu**, e de onde o grupo parte para escolher o jogo.

## Estados de cada pessoa

| Estado | Significado |
|---|---|
| Sem resposta | Ainda não confirmou |
| Vai | Confirmou presença (guarda dia e hora da confirmação) |
| Não vai | Avisou que não vai (guarda dia e hora do aviso) |

**Não existe marcação de chegada.** Quem confirmou que vai já entra no sorteio e nas partidas. Se alguém confirmar e faltar, o anfitrião ou um admin muda a resposta dela para "não vai".

## Confirmar presença: o ticket que rasga

Na tela inicial, a próxima noite é um **ticket** com picote. É assim que a pessoa responde:

- **Vou:** arrastar a tesoura pelo picote. **Enquanto arrasta, o papel vai rasgando de verdade:** o canhoto continua sendo **uma folha só**: a parte já cortada pende para baixo em uma curva suave que nasce no ponto do corte, sem degrau, e o texto acompanha a curva. A borda serrilhada do ticket aparece atrás da tesoura, e a parte à frente do corte continua plana e presa. Soltar antes de cerca de 78% do caminho devolve a tesoura ao início e o papel se fecha. Ao rasgar por inteiro, o canhoto cai girando, a borda do ticket fica serrilhada, um carimbo "VOU" bate no ticket, saem pedaços de papel e o aparelho vibra. Tocar na tesoura rasga sozinho, para quem não quiser arrastar (também funciona por teclado).
- **Não vou:** o botão "Não vou" faz o ticket tremer e recebe um carimbo vermelho "NÃO VOU".
- **Desfazer:** o canhoto volta ao lugar com uma animação, e o ticket fica intacto de novo.
- **Mudar de ideia:** quem respondeu "não vou" vê o ticket esmaecido, com a tesoura "Mudar de ideia" para rasgar e confirmar.

O ticket respeita "reduzir movimento": a animação fica curta e sem pedaços de papel.

## Detalhes da noite (configuração)

O anfitrião da noite e os admins configuram cada noite na tela **Detalhes da noite**, aberta pelo botão "Editar detalhes da noite" no início e pelo cartão do local na sala. O que for salvo aparece na hora no ticket, na sala e nos lembretes. A tela tem uma pré-visualização que muda enquanto se digita.

| Grupo | Campos |
|---|---|
| **Quando** | Data e horário |
| **Onde** | Nome do local, endereço, link do mapa (gera o botão "Como chegar") e aviso para o grupo (exemplo: "Portão azul, levar bebida") |
| **Anfitrião** | O **dono da casa**, escolhido entre os membros. É obrigatório; começa em "Escolha quem recebe" |
| **Confirmação** | Prazo (dia e hora), lembrete para quem não respondeu (não lembrar, 1, 2 ou 3 dias antes, em um horário) e aviso no dia para quem vai (não avisar, 1, 2 ou 4 horas antes) |

**Locais já usados:** cada noite salva o local (nome, endereço, link do mapa) e o dono da casa em uma lista. No cadastro, esses locais aparecem como atalhos: tocar em "Casa da Ana" preenche nome, endereço, mapa e já escolhe a Ana como anfitriã. Para um local novo, o anfitrião precisa ser escolhido. Se o nome do local contiver o nome de um membro (por exemplo "Casa da Carla"), o app sugere esse membro como anfitrião, e a sugestão nunca sobrescreve uma escolha feita pela pessoa.

**Repetir a última noite:** um botão no topo da tela copia local, endereço, link do mapa, anfitrião, horário, aviso e lembretes da noite anterior. A pessoa só escolhe a data, e o prazo para confirmar se ajusta sozinho (mesma distância da noite anterior). Os campos copiados piscam por um instante, e o app diz o que foi preenchido. Nada é salvo até tocar em "Salvar e avisar o grupo". Não há repetição automática: cada noite é criada pelo anfitrião ou por um admin.

Regras:
- **Validações:** a data precisa ser hoje ou depois, o local precisa de nome, e o prazo precisa ser antes da noite.
- **Aviso ao grupo:** mudanças em data, horário, local, endereço ou anfitrião avisam o grupo (push, na fase 2). A tela mostra "Atualizado hoje, 16h12 por Bruno".
- **Os lembretes são calculados** a partir da data da noite e dos horários escolhidos (exemplo: noite no domingo e lembrete 3 dias antes cai na quinta).
- **Cancelar a noite:** pede confirmação e avisa o grupo. O ticket recebe o carimbo "CANCELADA", a sala fica bloqueada, e as confirmações ficam guardadas. **Reativar** volta tudo ao normal.
- **Permissão:** só o anfitrião e os admins editam (no protótipo, Bruno é admin).

## Abrir e fechar a sala

- A sala começa **fechada**. O **anfitrião ou um admin** abre quando a noite começar e fecha ao terminar.
- Com a sala fechada, o sorteio fica bloqueado.
- O anfitrião e os admins podem **alterar a resposta de qualquer pessoa** (vai, não vai, sem resposta).

## O que a sala mostra

- Estado da sala (aberta ou fechada) e botão para abrir ou fechar.
- Contadores: vão, sem resposta, não vão.
- "Sua presença": responder (Vou, Não vou) ou desfazer.
- Prazo para confirmar e os lembretes automáticos.
- Lista de todos os membros com resposta, horário e etiquetas (anfitrião, admin, você).
- **Sortear jogo** (precisa de sala aberta e pelo menos 2 pessoas que vão) e **Escolher manualmente**.
- "Jogos desta noite": cada jogo encerrado e confirmado, com número de partidas e quem venceu.

## Prazo e lembretes

- Ao criar a noite, o anfitrião define o **prazo para confirmar** (exemplo: sexta às 19h).
- **Lembrete a quem não respondeu:** por exemplo, quinta às 19h.
- **Aviso no dia a quem vai:** por exemplo, sábado às 18h.
- Passado o prazo, a sala continua aceitando respostas, marcadas como "depois do prazo", e o anfitrião é avisado de quem ficou sem responder.
- Todos os horários são regras editáveis pelos admins (ver `11`). Os avisos usam notificação push (fase 2).

## Regras

- Só quem **vai** entra no sorteio, nas partidas e no ranking da noite.
- O número de pessoas no filtro da roleta começa igual ao número de confirmados e pode ser ajustado (ver `14`).
- A tela de Início leva à sala com "Abrir sala da noite" (ou "Entrar na sala", se já estiver aberta).

## Em aberto

1. Se a sala abre sozinha no horário da noite ou só manualmente.
2. Se quem muda de "vai" para "não vai" perto da hora precisa avisar o grupo.
3. Quem pode alterar a resposta dos outros além do anfitrião e dos admins.
