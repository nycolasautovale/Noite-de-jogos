# 15. Sala da noite

**Status:** proposta demonstrada no protótipo da Direção C (aba "Noite"). Pontos em aberto no fim.

## Por que existe

Confirmar presença antes só mudava um botão. A sala da noite é o lugar onde se vê **quem vai, quem já chegou e quando cada um confirmou**, e de onde o grupo parte para escolher o jogo.

## Estados de cada pessoa

| Estado | Significado |
|---|---|
| Sem resposta | Ainda não confirmou |
| Vai | Confirmou presença (guarda dia e hora da confirmação) |
| Na mesa | Já chegou (guarda a hora da chegada) |
| Não vai | Avisou que não vai (guarda dia e hora do aviso) |

## O que a sala mostra

- Contadores: na mesa, vão, sem resposta, não vão.
- "Sua presença": responder (Vou, Não vou), marcar "Cheguei" ou desfazer.
- Lista de todos os membros com estado, horário e etiquetas (anfitrião, você).
- Quem confirmou pode ser marcado como "chegou" pela própria pessoa ou pelo anfitrião e pelos admins.
- Botões **Sortear jogo** e **Escolher na estante**. O sorteio precisa de pelo menos 2 pessoas na mesa.
- "Jogos desta noite": cada jogo encerrado e confirmado, com número de partidas e quem venceu.

## Regras

- Só quem está **na mesa** entra no sorteio, nas partidas e no ranking da noite.
- O número de pessoas no filtro da roleta começa igual ao número na mesa e pode ser ajustado (ver `14`).
- A tela de Início leva à sala com "Abrir sala da noite". "Estou dentro" continua disponível ali.

## Em aberto

1. Quem abre e fecha a sala da noite (o anfitrião, um admin, automático pelo horário).
2. Prazo para confirmar e se há lembrete (notificação push).
3. Se "Cheguei" pode ser feito de longe ou só quando todos estão juntos.
4. O que acontece com quem chega depois de um jogo já ter começado.
5. Se quem muda de ideia depois de confirmar precisa justificar ou avisa o grupo.
