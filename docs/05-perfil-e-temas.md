# 05. Perfil e temas

## Perfil personalizável

- **Nick**, foto (upload livre) e banner.
- Bio curta e frase de status.
- **Moldura de avatar:** desbloqueada por conquistas, no estilo Steam.
- **Título** sob o nome, escolhido entre os desbloqueados ("Mestre dos Dados", "Rei do Catan").
- **Vitrine:** a pessoa escolhe de 3 a 6 conquistas para exibir no topo do perfil.
- **Cor de destaque** e tema próprios.
- **Jogo favorito** e **classe de jogador** (ver `04`).
- **Estatísticas pessoais:** partidas, vitórias, taxa de vitória, jogo mais jogado, sequência de presenças e rivais.

## Temas

Cada pessoa escolhe o seu tema em Perfil, e a escolha fica salva (no protótipo, no aparelho; no app real, na conta). São duas coisas separadas:

- **Estilo:** muda a forma de tudo (fonte dos títulos, quinas, contornos, sombras, fundo). Hoje há três no protótipo: **Papel** (padrão), **Retrô** (fliperama de bolso) e **Opala** (delicado, céu ao entardecer).
- **Sons** (nos dois estilos, em Perfil > Sons): toques de papel no Papel e 8 bits no Retrô.
- **Cor** (só no estilo Papel): Noite (padrão), Feltro e Vinho.

| Estilo | Visual | Situação |
|---|---|---|
| Papel | Papel e tinta com acabamento premium: papel com grão, relevo nos botões e painéis, títulos com extrusão de tinta, meio-tom no fundo, capas com brilho de caixa e trama impressa, ingresso com fita, serrilhado e código de barras, telas que entram em sequência e sons macios de papel. Fontes Bowlby One e Figtree | Pronto, é o padrão |
| Retrô | Console de bolso em pixel de verdade: quinas em degrau, relevo interno nos painéis, títulos em Silkscreen e texto em Jersey 15 (ambas OFL), capas e medalhas convertidas para pixel art (grade fina, paleta de até 28 cores tirada da própria imagem, para manter as cores fiéis), ícones desenhados em pixel, medalha e estante 3D em baixa resolução, linhas de tela e vinheta, confete quadrado e sons de 8 bits (liga e desliga em Perfil > Sons) | Pronto no protótipo (`?tema=retro` ou Perfil > Estilo) |
| Opala | Delicado: índigo e lavanda com estrelas, painéis de madrepérola com borda iridescente, botões de opala, navegação de vidro, fontes Fredoka e Nunito (ver `19`) | Pronto no protótipo (`?tema=opala` ou Perfil > Estilo) |
| Madeira / tabuleiro clássico | Tons quentes, estilo mesa de jogo | Ideia, não feito |

Descartado: Neon (roxo e ciano), por parecer genérico.

No Retrô, Perfil > "Arte dos jogos e medalhas" deixa escolher **Pixel** (padrão) ou **Original** (capas e medalhas como no estilo Papel, só com a moldura do menu em pixel). A escolha fica salva (`?arte=orig` também funciona).

Como é feito: o estilo é um arquivo de variáveis e regras (`mockups/src/theme-retro.css`) aplicado por `html[data-tema]`. A parte que CSS sozinho não resolve fica em `mockups/src/retro.js`: converte as capas e medalhas em pixel art (reduz a resolução, limita a paleta, pequeno pontilhado), troca os ícones por versões de pixel e toca os sons (WebAudio, onda quadrada, volume baixo). No estilo Papel esse arquivo não faz nada. Um estilo novo completo custa isso: CSS, fonte, uma conversão de arte e ícones próprios.

Inspiração: referências a jogos e apps são só inspiração (paleta, época, tipo de formas), nunca cópia de logotipo, personagem, nome, arte ou som. Isso vale mesmo sendo uso pessoal e sem fins comerciais.

## Efeitos e animações

- Dados 3D com física, que rolam e quicam na tela.
- Roleta com confete e som.
- Pódio animado no fim do jogo, com os nomes subindo.
- Efeitos de subida de nível e de conquista desbloqueada.
- Vibração no celular, onde houver suporte.
