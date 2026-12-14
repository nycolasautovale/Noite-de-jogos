# 13. Estante 3D e mesa

**Status:** decidido e integrado ao protótipo da Direção C. A estante é **uma segunda forma de ver**, e cada pessoa escolhe a sua.

## Decisão

Existem dois modos, e a escolha é **por pessoa e por aparelho** (fica salva):

| Onde | Modo 1 | Modo 2 |
|---|---|---|
| **Jogos do grupo** (o acervo) | Grade de capas | Estante 3D |
| **Sorteio** | Carrossel de capas | Estante 3D |

A alternância fica no topo de cada tela (Grade | Estante e Carrossel | Estante). O padrão é grade e carrossel, que escalam melhor com muitos jogos.

## Estante nos Jogos do grupo

- Armário com três prateleiras e nove caixas por prateleira, com **paginação** quando há mais jogos ("Prateleira 1 de 4", Anterior e Próxima). Busca e filtros valem para a estante.
- **Tocar** em uma caixa: ela vem para a frente, gira com o dedo, e uma folha mostra jogadores, duração, dificuldade e as ações **Iniciar jogo**, **Pôr na mesa** e **Ver regras**.
- **Arrastar** uma caixa até a mesa (uma faixa tracejada aparece): ela pousa na mesa. Soltar fora devolve à prateleira.
- A mesa **continua ao trocar de prateleira**. **Jogar com a mesa** inicia o jogo (com mais de um, pergunta qual começa; os outros ficam na mesa). **Limpar mesa** devolve tudo.

## Estante no sorteio

- A estante mostra **até 9 caixas** do conjunto sorteado, incluindo a vencedora. Com mais de 9 jogos no sorteio, é uma amostra ao acaso; o sorteio continua valendo para todos os jogos do conjunto, com a mesma chance para cada um.
- O destaque percorre as caixas, cada vez mais devagar, e a sorteada **vai para a mesa**. Depois aparece o cartão do resultado.
- Os **filtros** (pessoas, tempo, dificuldade, tipo, dono, lotação) valem como no carrossel.

## Cada aparelho mostra do seu jeito

O sorteio é o mesmo para todos (ver `14`): servidor escolhe, avisa uma vez, e cada aparelho anima no mesmo horário. **Cada pessoa vê a animação no modo que escolheu.** No teste com dois aparelhos, um no carrossel e outro na estante sortearam o mesmo jogo ao mesmo tempo.

## Cuidados e limites

- **Capas:** as caixas usam as capas ilustradas do protótipo. No app real, o dono do jogo envia a foto da frente (e, se quiser, da lateral e do verso), com recorte.
- **Muitos jogos:** a paginação resolve a lista. No sorteio, a estante mostra uma amostra de 9.
- **Desempenho:** 9 caixas por vez são leves. Aparelho sem WebGL cai para grade e carrossel.
- **Acessibilidade:** o gesto de arrastar tem alternativa por botão ("Pôr na mesa").
- **Peso do arquivo:** o protótipo carrega o 3D duas vezes (medalha e estante), cerca de 1,3 MB. No app real o código é compartilhado.
- **Acabamento:** o armário é simples. Madeira, luz e sombras de contato podem melhorar.

## Em aberto

1. Modo padrão para quem nunca escolheu: grade e carrossel (decidido).
2. Se o botão "Escolher manualmente" da sala da noite deve abrir sempre a visualização que a pessoa escolheu (decidido: sim).
3. Caixa por foto enviada pelo dono ou capa padrão em caixa genérica.
