# 07. APIs e integrações

## BoardGameGeek (BGG)

Usado para buscar dados de jogos de tabuleiro (nome, capa, jogadores, duração, complexidade).

**Os jogadores não precisam de conta no BGG.** Quem precisa de registro é o aplicativo, uma única vez, feito pelo dono do projeto. O servidor consulta o BGG com um token, e os jogadores nem sabem que ele existe. A página [Using the XML API](https://boardgamegeek.com/using_the_xml_api) descreve o registro, que vale para uso comercial e não comercial.

**Regras para o projeto:**
- Registrar o app como **não comercial** e guardar o token só no servidor (variável de ambiente), nunca no código que vai para o celular.
- Os [termos de uso](https://boardgamegeek.com/wiki/page/XML_API_Terms_of_Use) permitem apenas uso não comercial e proíbem usar os dados para treinar sistemas de IA. Se o projeto um dia cobrar ou tiver anúncios, será preciso licença comercial.
- Dar crédito ao BGG.
- Copiar os dados do jogo para o próprio banco no momento do cadastro, para o app continuar funcionando se o BGG mudar regras, limitar chamadas ou sair do ar.
- Cadastro manual vem primeiro. A busca no BGG é ligada por cima.
- A pessoa responsável precisa fazer o registro e fornecer o token. Isso não pode ser feito pelo agente.

**Importar coleção (opcional, fase 3):** a pessoa informa o apelido dela no BGG e o app puxa os jogos, sem login nem senha.

**Regras e manuais:** o BGG tem uma seção de arquivos com manuais em PDF enviados pela comunidade (inclusive traduções), mas a API não entrega esses arquivos. Por isso as regras são escritas no próprio app, com link opcional para o PDF ou vídeo.

## The Board Game Database (BGDB)

[Base aberta](https://theboardgamedb.com/) de jogos, com jogadores, tempo, idade, regras, prêmios e edições. Tem API em JSON, sem chave para leitura e gratuita dentro de limites. Os dados estão sob licença CC BY-NC 4.0 (uso não comercial, com crédito). É um projeto novo, então a estabilidade é desconhecida. Serve como fonte reserva, não principal.

## Descartado

- **Board Game Atlas:** serviço encerrado.

## APIs do navegador e serviços usados no projeto

| API ou serviço | Uso |
|---|---|
| Supabase | Login com Google, banco de dados, upload de imagens e tempo real |
| Web Push API | Notificações no PWA |
| Web Share API | Compartilhar o card do placar no WhatsApp e Instagram |
| Vibration API e DeviceMotion | Vibrar ao rolar o dado e detectar o celular sendo sacudido. Não funcionam em todos os iPhones, então precisam de alternativa por botão |
| YouTube oEmbed | Exibir vídeos de "como jogar" na página do jogo |
| Wake Lock API | Manter a tela ligada durante o jogo |
