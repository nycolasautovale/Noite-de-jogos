# 14. Roleta ao vivo

**Status:** decidido pelo dono do projeto. Demonstrado no protótipo da Direção C.

## O que muda em relação ao "sem tempo real"

A decisão anterior continua valendo para o resto do app: não há controle de turnos nem placar ao vivo durante a partida. A **exceção é o sorteio do jogo**. Quando alguém gira a roleta, todos os presentes veem o giro acontecer ao mesmo tempo no próprio celular.

## Como funciona

1. A pessoa toca em **Girar**.
2. O **servidor** escolhe o jogo sorteado entre os que cabem naquela noite. Quem gira não decide o resultado, o que evita trapaça.
3. O servidor envia **um único aviso** a todos os aparelhos conectados: lista de jogos do sorteio, jogo sorteado, uma semente numérica e o horário de início.
4. Cada aparelho monta a mesma fita de capas a partir da semente e anima o giro a partir do horário de início. Como a animação é calculada, ninguém precisa receber quadros nem ficar atualizando.
5. Quem abre o app no meio do giro entra na posição certa (a animação pula para o ponto em que o giro está). Quem está em outra tela é levado à roleta.
6. No fim, todos veem o mesmo resultado. Quem girou (ou o admin) toca em **Jogar este**.

## Proposta técnica

- **Supabase Realtime (canal de broadcast)** para o aviso único, com a escolha do jogo feita em uma função no servidor.
- Se um aparelho estiver sem conexão, ele vê só o resultado quando voltar, sem o giro.
- O giro dura cerca de 4,6 segundos, com desaceleração e estalos de vibração onde o aparelho permitir.

## No protótipo

A Direção C usa um canal entre abas do navegador para simular isso: abra a página em duas abas e gire em uma delas. Nos testes, as duas abas mostraram a fita na mesma posição (diferença de 0 px) e o mesmo jogo sorteado. No protótipo, quem gira escolhe o resultado. No app real, a escolha fica no servidor.

## Em aberto

1. Quem pode girar: qualquer presente, ou só o anfitrião e os admins.
2. Se o resultado do sorteio pode ser recusado (por exemplo, "ninguém quer esse"), e quantas vezes.
3. Se a roleta entra no histórico da noite (quem girou, o que saiu).
