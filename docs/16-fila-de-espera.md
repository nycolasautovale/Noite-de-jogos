# 16. Fila de espera e sorteio de jogadores

**Status:** decidido pelo dono do projeto e demonstrado no protótipo da Direção C.

## Problema

Nem todo jogo comporta todo mundo que confirmou. Exemplo: um jogo para 4 e 5 pessoas confirmadas.

## Quem joga primeiro

1. Ao iniciar um jogo com mais confirmados do que a lotação, o app avisa: "Cabem 4, vocês são 5".
2. A pessoa escolhe:
   - **Sortear quem joga:** o app revela a ordem um por um, **ao vivo para todos**. Os primeiros ocupam as vagas e os demais formam a **fila de espera**, na ordem sorteada.
   - **Escolher na mão:** marca-se quem joga. Quem sobra entra na fila, na ordem de confirmação.
3. Durante o jogo, a tela mostra quem está jogando e a fila (com "próximo").

## Como alguém vai para a fila

A maioria dos jogos registra só o **campeão** de cada partida, sem melhor e pior. Por isso o revezamento não depende de ranking. O grupo escolhe um destes modos (e pode trocar durante a noite):

| Modo | Como funciona |
|---|---|
| **Quem quiser sai** | Abre uma vaga, e cada pessoa decide por si: quem não quer jogar a próxima partida toca no próprio nome. Se ninguém quiser sair, a mesa continua |
| **Sorteio** | O app sorteia, **ao vivo para todos**, quem perde a vez entre todos que estão jogando |
| **Sorteio sem o campeão** | Igual ao sorteio, mas poupa quem ganhou a última partida (o campeão fica) |

**Não há votação** para escolher quem sai.

Opção **Revezar a cada partida**: quando ligada, a cada partida registrada o app abre a vaga automaticamente, conforme o modo. Também há o botão **Abrir vaga** na fila, para abrir a qualquer momento.

## Quando a vaga abre

- **O primeiro da fila entra** no lugar de quem saiu.
- **Quem saiu vai para o fim da fila.**
- O app avisa a troca ("Ana perde a vez e Carla entra.") e pede confirmação no caso do sorteio ("Confirmar troca" ou "Manter todos").

## Ranking

O ranking do jogo considera **todos que jogaram pelo menos uma partida**. Quem só ficou na fila não conta.

## Roleta de jogos

No filtro **Lotação**, a opção "Incluir jogos que não cabem todo mundo" amplia o sorteio para jogos com menos vagas do que pessoas. Se sair um jogo assim, o resultado avisa que o resto entra na fila.

## Em aberto

1. Se a ordem da fila de uma noite vale para os próximos jogos ou é refeita a cada jogo.
2. Se cada jogo do catálogo define o modo padrão de revezamento.
3. Se, no modo "quem quiser sai", há limite de quantas vezes seguidas alguém pode recusar sair.
