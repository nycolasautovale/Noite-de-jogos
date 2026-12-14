# 15. Sala da noite

**Status:** decidido e demonstrado no protótipo da Direção C (aba "Noite").

## Por que existe

Confirmar presença antes só mudava um botão. A sala da noite é onde se vê **quem vai, quem não vai, quem não respondeu e quando cada um respondeu**, e de onde o grupo parte para escolher o jogo.

## Estados de cada pessoa

| Estado | Significado |
|---|---|
| Sem resposta | Ainda não confirmou |
| Vai | Confirmou presença (guarda dia e hora da confirmação) |
| Não vai | Avisou que não vai (guarda dia e hora do aviso) |

**Não existe marcação de chegada.** Quem confirmou que vai já entra no sorteio e nas partidas. Se alguém confirmar e faltar, o anfitrião ou um admin muda a resposta dela para "não vai".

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
