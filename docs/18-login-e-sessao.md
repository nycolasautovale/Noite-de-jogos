# 18. Login com Google e sessão permanente

## Objetivo
Entrar uma vez com a conta Google e continuar conectado nesse aparelho, sem pedir senha de novo, até a pessoa sair.

## Telas do protótipo (simuladas, sem Google de verdade)
1. **Entrada.** Nome do grupo, chamada "A mesa está armada", botão "Entrar com Google" e aviso de que só entra quem foi convidado.
2. **Seletor de contas** (no app real é a janela do próprio Google). No protótipo há duas contas: Bruno (convidado) e Marina (sem convite).
3. **Entrando.** Confere o convite.
4. **Sem convite.** "Esta conta ainda não está no grupo", pedindo o link a um admin, com "Entrar com outra conta".
5. **Perfil > Conta.** Mostra a conta conectada e o botão "Sair da conta", com confirmação. Ao sair, volta à tela de entrada.

Prova no protótipo: a sessão fica em `localStorage` (`nj-sessao`); ao reabrir, o login não aparece mais.

## Link de convite (admin)
Em Perfil > Convidar para o grupo (só admin):
- "Gerar link de convite" cria um link com código, por exemplo `...?convite=KN9P-CMRM`.
- "Copiar link" copia para a área de transferência; "Enviar pelo WhatsApp" abre o WhatsApp com a mensagem pronta e o link.
- É **um link só para o grupo todo**, e ele expira. O admin escolhe a validade (3, 7 ou 30 dias; padrão 7). O cartão mostra a data e quantos dias faltam.
- **Renovação ao abrir:** quando o admin abre Perfil > Convidar e o link venceu (ou ainda não existe), o app gera um novo na hora, já pronto para copiar, e avisa "O link anterior venceu em ... Já geramos um novo". Link ainda válido não é trocado. Nada roda em segundo plano. "Gerar outro agora" cancela o link atual antes do prazo.

Quem abre o link vê "Você foi convidado / Entre para o grupo", entra com o Google e já cai dentro, mesmo sem estar cadastrado antes. Link inválido ou vencido avisa "Este link de convite não vale mais" e não dá acesso.
No protótipo, qualquer código no formato XXXX-XXXX conta como válido (o servidor é que confere de verdade no app real). Teste: `mockups/dev/convite.mjs`.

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
- Decidido: link único do grupo, com validade. Alternativa descartada por ora: um link por pessoa, de uso único.
- Se admins podem ver quem entrou por qual link.
- Primeiro acesso: pedir apelido e escolher avatar antes de entrar na tela inicial.
- Testar sessão em iPhone/Safari e Android reais.
