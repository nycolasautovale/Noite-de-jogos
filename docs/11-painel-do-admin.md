# 11. Painel do admin

Princípio: **os admins mudam as regras, mas não decidem os resultados.** Partidas, votos e conquistas continuam passando pelos jogadores.

## Admins

- Pode haver **mais de um admin**.
- Promover ou remover um admin é uma mudança importante e passa pela aprovação do grupo (ver abaixo).
- Em disputas, **qualquer admin que não esteja envolvido** pode desempatar. Um admin nunca desempata um caso em que é parte.

## O que dá para configurar

| Área | O que dá para editar |
|---|---|
| Conquistas | Criar, editar, desativar e excluir. Nome, descrição, raridade, ícone, tipo (automática, validação, secreta) e condições (por exemplo "5 noites seguidas" vira "7") |
| Validação | Quórum, prazo e se a prova é obrigatória, por conquista ou como padrão |
| Pontuação do ranking | Pontos por colocação, regra de empate, uso de média por presença |
| XP e níveis | XP por ação, nomes e limites dos níveis |
| Jogos | Tipos de pontuação, categorias, escala de complexidade e as 8 categorias da Liga |
| Perfil | Títulos e molduras disponíveis e o que desbloqueia cada um |
| Temas | Quais ficam ativos e qual é o padrão |
| Grupo | Convites, papéis e remoção de membros |

### Conquistas automáticas personalizadas

O admin monta a condição em um formulário simples, sem programar:
1. Escolhe uma **métrica** (vitórias, presença, jogos diferentes, sequência).
2. Define um **valor**.
3. Opcionalmente, aplica um **filtro** (jogo, tipo, período).

Conquistas por validação criadas pelo admin também passam pelos jogadores, como as demais.

## Mudanças que precisam de aprovação do grupo

**Importantes (exigem aprovação):**
- Pontos por colocação e regra de empate.
- Quórum e prazo da validação.
- Criar ou alterar a condição de uma conquista automática.
- XP e níveis.
- Promover ou remover um admin.
- Remover um membro.

**Simples (sem aprovação):**
- Nome, descrição e ícone de conquistas.
- Temas, títulos e molduras.
- Categorias e tipos de jogo.
- Convites.

### Como funciona a aprovação

1. O admin cria uma **proposta de mudança** com a justificativa.
2. Os membros votam em até **7 dias** (padrão).
3. É aprovada por **maioria dos membros que votarem**. Se o prazo vencer sem maioria a favor, a proposta é recusada.
4. A mudança só vale depois de aprovada. Todo o processo fica no registro de auditoria.

O quórum e o prazo da aprovação do grupo também são regras importantes, e só mudam com aprovação.

## Salvaguardas

1. **Histórico de alterações:** toda mudança fica no registro de auditoria, com autor, data, valor antigo e valor novo, visível a todos.
2. **Versões de regras:** cada partida e cada ranking guardam a regra que valia na época. Mudar uma regra não altera o passado sozinho.
3. **Reaplicação ao passado:** permitida. O app mostra uma **prévia** do que muda (ranking, conquistas ganhas ou perdidas) e pede confirmação. A reaplicação também passa pela aprovação do grupo quando afeta regras importantes.
4. **Aviso ao grupo:** os membros são notificados de toda mudança importante aprovada.
5. **Sem atalhos:** nenhum admin concede conquistas nem altera resultados de partidas. Em disputas, só desempata.

## Fases

- **Fase 1 (básico):** pontos por colocação, convites, tipos e categorias de jogo.
- **Fase 2 (completo):** conquistas, validação, XP e níveis, perfil, propostas de mudança com votação do grupo, prévia e registro de auditoria.
