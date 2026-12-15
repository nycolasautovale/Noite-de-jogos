# 02. Funcionalidades e fases

## Fase 1: MVP

1. **Conta e perfil básico:** login Google, nick, foto, escolha de tema.
2. **Convite ao grupo e papéis:** admin e membro.
3. **Catálogo de jogos:** nome, tipo (tabuleiro, celular, trend, cartas, festa), mínimo e máximo de jogadores, duração, complexidade, dono, capa, link. Cadastro manual.
4. **Regras por jogo:** texto em Markdown, resumo rápido e links (PDF, vídeo).
5. **Encontros e sala da noite:** o app começa sem noite marcada; qualquer membro marca a noite (e vira o anfitrião dela), a sala abre sozinha quando o primeiro confirmado entra e qualquer confirmado encerra no fim; dá para repetir a anterior. Criar a noite (data, local, anfitrião, prazo para confirmar), confirmar presença com data e hora, entrar na sala (ela abre sozinha) e encerrar a noite, editar os detalhes da noite (data, local, anfitrião, prazo, lembretes, repetição, cancelamento), ver quem vai (ver `15`).
6. **Roleta de jogos:** sorteio animado, visto ao vivo por todos que vão. Filtros por número de pessoas, tempo, dificuldade, tipo e dono presente (ver `14`). Exclui jogos já jogados na noite.
7. **Dados interativos:** d4, d6, d8, d10, d12, d20 e d100, vários ao mesmo tempo, com animação. Vibração e "sacudir para rolar" onde o aparelho permitir.
8. **Jogo da noite e partidas:** iniciar um jogo, registrar cada partida, jogar de novo, encerrar, confirmação dos participantes e ranking da noite, mensal e anual. Detalhes em `03`.
9. **Modo offline básico:** ler regras e rolar dados sem internet.
10. **Painel do admin (básico):** pontos por colocação, convites, tipos e categorias de jogo (ver `11`).

## Fase 2

- **Conquistas, XP e níveis** (ver `04` e `10`).
- **Painel do admin completo:** regras configuráveis, propostas de mudança com votação do grupo, prévia de reaplicação e registro de auditoria (ver `11`).
- **Perfil completo:** banner, molduras, títulos, vitrine, classe de jogador e estatísticas (ver `05`).
- **Votação** de data e de jogos antes da noite, com peso na roleta.
- **Ferramentas de mesa:** sorteio de quem começa, gerador de times, cronômetro e ampulheta, cara ou coroa.
- **Desafios e prendas** aleatórios. Qualquer pessoa adiciona desafios, e um botão sorteia um.
- **Importação do BoardGameGeek:** busca por nome; copia os dados para o banco (ver `07`).
- **Compartilhar** o placar da noite como imagem (WhatsApp e Instagram).
- **Notificações push:** lembrete da noite, aviso a quem não respondeu e pedidos de aprovação.
- **Fila de espera:** sorteio de quem joga quando o jogo não comporta todos, e revezamento por vagas (ver `16`).

## Fase 3 (ideias)

- Ranking por habilidade (ELO), rivalidades e confronto direto.
- Pokédex de jogos: silhuetas até a pessoa jogar pela primeira vez.
- Histórico de noites com fotos.
- Prêmios automáticos do mês e do ano.
- Importar a coleção do BGG pelo apelido da pessoa.
- Arte própria para conquistas especiais.
