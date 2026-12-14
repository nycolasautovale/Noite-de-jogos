# 16. Fila de espera e sorteio de jogadores

**Status:** ideia do dono do projeto, demonstrada no protótipo da Direção C.

## Problema

Nem todo jogo comporta todo mundo que confirmou. Exemplo: um jogo para 4 e 5 pessoas confirmadas.

## Como funciona

1. Ao iniciar um jogo com mais confirmados do que a lotação, o app avisa: "Cabem 4, vocês são 5".
2. A pessoa escolhe como definir quem joga primeiro:
   - **Sortear quem joga:** o app revela a ordem um por um, em uma animação. Os primeiros ocupam as vagas, e os demais formam a **fila de espera**, na ordem sorteada.
   - **Escolher na mão:** marca-se quem joga. Quem sobra entra na fila, na ordem de confirmação.
3. Durante o jogo, a tela mostra **quem está jogando** e a **fila de espera** (com "próximo").
4. Quando alguém quer sair ou o grupo quer revezar, toca em **Abrir vaga**:
   - Escolhe quem sai, ou usa **Sortear quem sai**.
   - O **primeiro da fila entra** no lugar, e quem saiu vai para o **fim da fila**.
   - O app avisa a mudança (por exemplo, "Bruno entra no lugar de Diego. Diego é o 1º da fila.").
5. No fim, o ranking do jogo considera **todos que jogaram pelo menos uma partida**. Quem só ficou na fila não conta.

## Roleta de jogos

No filtro **Lotação**, a opção "Incluir jogos que não cabem todo mundo" amplia o sorteio para jogos com menos vagas do que pessoas. Quando sai um jogo assim, o resultado avisa que o resto entra na fila.

## Em aberto

1. Se quem perde a partida sai automaticamente (modo "o vencedor fica"), como opção do jogo.
2. Se a ordem da fila de uma noite vale para os próximos jogos ou é refeita a cada jogo.
3. Se o sorteio dos jogadores também aparece ao vivo para todos, como a roleta de jogos.
