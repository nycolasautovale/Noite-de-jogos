# 13. Estante 3D e mesa (ideia em maturação)

**Status:** ideia do dono do projeto, ainda sem decisão. Registrada para não se perder.

## Ideia

A tela de escolher jogo vira um **armário** com as **caixas dos jogos** dentro, em modelo 3D interativo.

- **Sorteio:** a seleção passa por todos os jogos da estante (destaque ou câmera que percorre as caixas), desacelera e para em um. A caixa sorteada sai da estante e vai para a mesa. Substitui a roleta.
- **Escolha manual:** a pessoa pega as caixas da estante e **arrasta para uma mesa**, marcando os jogos selecionados.
- **Interação:** girar a caixa, ver a lateral e o verso, abrir para ver o resumo das regras e quem é o dono.

## Como poderia funcionar

- **Caixa em 3D:** um paralelepípedo (Three.js) com a imagem da frente na face principal. O dono do jogo envia uma **foto da frente** (e, opcionalmente, da lateral e do verso) ao cadastrar. Sem foto, o app gera uma capa simples.
- **Estante:** prateleiras com as caixas deitadas ou em pé, agrupadas (por tipo, dono ou ordem alfabética). Rolagem na vertical.
- **Mesa:** área onde as caixas escolhidas pousam, com física simples.
- **Sorteio:** respeita os filtros da noite (presentes, duração, tipo). Os jogos que não cabem aparecem esmaecidos na estante.

## Cuidados técnicos

- Com 30 ou mais caixas, usar instanciamento e texturas pequenas para manter 60 quadros por segundo em celulares médios.
- Nível de qualidade baixo: estante 2D com capas, mesma lógica de sorteio e seleção.
- Arrastar com o dedo precisa conviver com a rolagem da página. Definir gesto (segurar para pegar).
- Fotos de caixas reais são fotos feitas pelos usuários, então variam em qualidade. Prever recorte e ajuste.

## Em aberto

1. A estante é só do sorteio e da seleção, ou também a "biblioteca" onde se cadastram e se consultam os jogos?
2. Caixa real por foto (enviada pelo dono) ou caixa genérica com a capa?
3. Visual da estante em cada direção de design (ver `12`): metal escuro (A) ou madeira cartoon (B), por exemplo.
4. Quantos jogos cabem na estante antes de virar rolagem longa.
