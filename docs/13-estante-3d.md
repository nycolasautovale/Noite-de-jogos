# 13. Estante 3D e mesa

**Status:** experimento construído em `mockups/estante.html`. O dono do projeto quer ver funcionando para decidir se fica.

## Ideia

A tela de escolher jogo vira um **armário** com as **caixas dos jogos** em 3D.

- **Sorteio:** um destaque percorre as caixas, desacelera e para em uma. A caixa sorteada sai da prateleira e vem para a frente.
- **Escolha manual:** a pessoa **arrasta as caixas** da estante para uma **mesa**, marcando os jogos escolhidos.
- **Interação:** tocar em uma caixa a traz para a frente, onde dá para girá-la com o dedo e ver o resumo.

## O que o experimento mostra

- Armário com três prateleiras e nove caixas (uma por jogo do protótipo), mesa com feltro na parte de baixo.
- **Tocar** em uma caixa: ela vem para a frente, gira com o dedo e mostra um cartão com jogadores, duração e dificuldade.
- **Arrastar** uma caixa até a mesa: uma faixa tracejada aparece ("Solte aqui para colocar na mesa"). Soltar fora da mesa devolve a caixa à prateleira. Tocar de novo em uma caixa da mesa também a devolve.
- **Sortear:** o destaque percorre as caixas que passam nos filtros, cada vez mais devagar, e a sorteada vem para a frente.
- **Filtros** (cabem em 5, até 45 min, leves): as caixas que não passam escurecem e saem do sorteio.
- A câmera se desloca um pouco conforme o dedo, para dar sensação de profundidade.

Testado em navegador de celular (WebGL), sem erros: tocar, arrastar duas caixas à mesa e sortear.

## Cuidados e limites

- **Capas:** as caixas usam as capas ilustradas do protótipo. No app real, o dono do jogo envia a foto da frente (e, se quiser, da lateral e do verso). Fotos variam em qualidade e precisam de recorte.
- **Muitos jogos:** com 9 jogos tudo cabe na tela. Com 40, a estante precisa rolar na vertical, e isso conflita com arrastar. A solução proposta é **segurar para pegar** a caixa, e arrastar só depois.
- **Desempenho:** 9 caixas são leves. Com dezenas, usar instanciamento e texturas pequenas. Em aparelho sem WebGL, cair para uma grade 2D de capas, com a mesma lógica de sorteio e seleção.
- **Acessibilidade:** o gesto de arrastar precisa de alternativa por botão ("Colocar na mesa") e de leitura por leitor de tela. A prévia já tem o botão.
- **Estética:** o armário atual é simples. Um acabamento melhor (madeira, luz, sombras de contato) exige mais trabalho.

## Onde a estante se encaixa

Proposta: a estante entra como **modo de sorteio e seleção**, e a lista/grade de jogos continua existindo para cadastrar, buscar e ler regras.

## Em aberto

1. O dono do projeto avalia se o experimento fica legal e se substitui o carrossel da roleta.
2. Se a estante também é a tela de "Jogos do grupo" ou só a do sorteio.
3. Caixa por foto enviada pelo dono ou capa padrão em caixa genérica.
4. Se o sorteio da estante também é visto ao vivo por todos (ver `14`).
