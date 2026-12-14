# 18. Login com Google e sessão permanente

## Objetivo
Entrar uma vez com a conta Google e continuar conectado nesse aparelho, sem pedir senha de novo, até a pessoa sair.

## Telas do protótipo (simuladas, sem Google de verdade)
1. **Entrada.** Nome do grupo, chamada "A mesa está armada", botão "Entrar com Google" e aviso de que só entra quem foi convidado.
2. **Seletor de contas** (no app real é a janela do próprio Google). No protótipo há duas contas: Bruno (convidado) e Marina (sem convite).
3. **Entrando.** Confere o convite.
4. **Sem convite.** "Esta conta ainda não está no grupo", com "Tenho um link de convite" e "Entrar com outra conta".
5. **Perfil > Conta.** Mostra a conta conectada e o botão "Sair da conta", com confirmação. Ao sair, volta à tela de entrada.

Prova no protótipo: a sessão fica em `localStorage` (`nj-sessao`); ao reabrir, o login não aparece mais.

## Regras
- Só entra quem tem convite. Um admin gera um link de convite; abrir o link e entrar com Google adiciona a pessoa ao grupo e a conta passa a ser reconhecida.
- Conta sem convite não vê nenhum dado do grupo.
- A sessão dura até a pessoa sair. Sair só afeta aquele aparelho.
- Nome e foto vêm do Google; o apelido do app é editável no perfil.
- Admin pode remover um membro; a sessão dele deixa de valer na próxima abertura.

## No app real
- Supabase Auth com provedor Google (OAuth). O token de renovação fica no aparelho e renova a sessão sozinho; por isso não pede login de novo.
- Tela de consentimento no Google Cloud com os escopos mínimos: e-mail e perfil básico.
- Convite: link com código de uso único ou com validade; o servidor liga o e-mail ao grupo. Sem convite válido, a conta autenticada não ganha acesso (regra no banco, não só na tela).
- Instalar na tela inicial (PWA) deixa a sessão mais estável que a aba do navegador. Vale sugerir a instalação depois do primeiro login. Testar em iPhone real.
- O botão segue as regras de marca do Google (logo "G" colorido, texto "Entrar com Google").

## Pendências
- Como o convite é entregue (link por WhatsApp é o mais provável).
- Validade do convite e se um link serve para várias pessoas.
- Primeiro acesso: pedir apelido e escolher avatar antes de entrar na tela inicial.
- Testar sessão em iPhone/Safari e Android reais.
