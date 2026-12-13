# 08. Arquitetura e dados

## Stack proposta

| Camada | Escolha |
|---|---|
| Front-end | Next.js (React) + Tailwind |
| Animações | Framer Motion. Dados 3D com Three.js ou biblioteca com física |
| Back-end e banco | Supabase (login Google, Postgres, storage de imagens, tempo real) |
| Hospedagem | Vercel |
| PWA | Manifest e service worker (offline básico, push) |
| BGG | Chamada pelo servidor com token. Dados copiados para o banco |

A escolha da stack não é definitiva. A alternativa mais simples seria Vite + React sem back-end próprio, com limites para login e placar compartilhado.

## O que precisa ser criado pelo dono do projeto

- Conta no Supabase e na Vercel.
- Projeto no Google Cloud para o login com Google.
- Registro do app no BGG e o token (quando for ligar a busca).

## Modelo de dados (resumo)

- **usuário:** nick, foto, banner, bio, tema, XP, nível, papel.
- **jogo:** nome, tipo, jogadores mín. e máx., duração, complexidade, dono, capa, links, regras, tipo de pontuação, origem (manual ou BGG).
- **encontro:** data, local, anfitrião.
- **presença:** usuário, encontro, status (confirmado, presente, ausente).
- **jogo da noite:** encontro, jogo, participantes, status (aberto, encerrado, confirmado), colocação final.
- **partida:** jogo da noite, número, participantes daquela partida, resultado (vencedor ou posições e pontos), status (pendente, confirmada, em disputa).
- **conquista (definição):** nome, descrição, raridade, tipo, ícone, regra automática.
- **conquista do usuário.**
- **pedido de validação** e **voto**.
- **registro de auditoria.**
- **regra configurável:** chave, valor, versão, vigência (data de início e fim). Partidas e rankings referenciam a versão que valia na época.
- **proposta de mudança** e **voto da proposta:** autor, regra afetada, valor antigo e novo, justificativa, prazo, status.
- Papéis: o usuário pode ser admin ou membro, e pode haver mais de um admin.
- Fase 2: **voto de jogo ou data**, **desafio**.

## Notas técnicas

- O token do BGG fica só no servidor.
- Vibração e "sacudir para rolar" precisam de alternativa por botão.
- O uso offline exige guardar localmente as regras, os dados e as partidas em andamento, e sincronizar depois.
- Resultados confirmados que forem corrigidos devem disparar o recálculo das conquistas automáticas.
