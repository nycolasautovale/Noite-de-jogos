# Noite de Jogos: contexto do projeto

PWA para um grupo fixo de amigos que joga a cada ~15 dias. Fase atual: polir o protótipo (direção C em `mockups/`), sem app real.

- Responder em português, linguagem simples, sem emojis na interface nem no texto.
- Seguir `.kiro/steering/design.md`. Evitar cara genérica de IA.
- Contexto completo, decisões fechadas e pendências: `docs/17-continuar-em-nova-sessao.md`.
- Montar protótipos: `python3 mockups/build.py`. Ferramentas e testes: `mockups/dev/README.md`.
- Verificar no navegador antes de afirmar que algo está pronto.
- PR via `gh api`; o dono faz o merge.
- Repo: `nycolasautovale/Noite-de-jogos`, branch padrão `main`. Sempre branch nova a partir de `origin/main`; PR com `gh api repos/nycolasautovale/Noite-de-jogos/pulls` (nunca `gh pr create`). Detalhes em `docs/17`.
