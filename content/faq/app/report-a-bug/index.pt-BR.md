---
title: "Como relato um erro ou envio registros?"
description: "Saiba o que incluir em um relatório de erro do Organic Maps, como enviar registros e quais comandos de pesquisa podem ajudar a resolver problemas."
updated: "2026-12-31"
taxonomies:
  faq: ["aplicativo"]
extra:
  order: 80
---

Abra **Configurações → Ajuda** no Android ou toque no primeiro botão da barra inferior no iOS. Escolha **Relatar um problema**. Você também pode enviar um e-mail para [support@organicmaps.app](mailto:support@organicmaps.app) ou pesquisar [os problemas registrados no GitHub](https://github.com/organicmaps/organicmaps/issues) e abrir um novo caso se ninguém tiver relatado o problema.

Informe o modelo do dispositivo, a versão do sistema operacional e a versão do app. Descreva o que você fez, o que esperava e o que aconteceu. Para problemas com mapas ou rotas, informe as coordenadas, a data dos dados do mapa, o meio de transporte e as configurações relevantes. Capturas de tela ou uma breve gravação da tela podem ajudar. Se um arquivo não for importado, anexe uma pequena amostra sem dados pessoais.

Se precisar enviar registros, ative o registro de diagnóstico nas configurações do Organic Maps no Android ou iOS e reproduza o problema. Revise o relatório antes de enviá-lo pelo app. Os arquivos de diagnóstico e as capturas de tela podem conter sua localização ou outros dados pessoais. Depois, desative o registro. Se o app fechar sozinho no iOS, procure o relatório de falha correspondente do Organic Maps nos ajustes de dados de análise do dispositivo.

## Há comandos de pesquisa especiais para resolver problemas? {#debug-commands}

Sim. Por exemplo, digite `?edits` para verificar o status das suas edições locais do OpenStreetMap. Alguns comandos mudam a apresentação do mapa ou a forma como o app registra informações de diagnóstico. Use-os apenas para resolver um problema específico. Algumas alterações podem persistir mesmo depois de reiniciar o app.

Consulte o comando na [lista atual de comandos de depuração](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) ou siga as instruções que recebeu para resolver o problema.

Para problemas comuns, comece pelos guias sobre [falhas no app](@/faq/app/crash/index.pt-BR.md), [problemas de GPS](@/faq/map/can-not-find-position/index.pt-BR.md), [downloads de mapas](@/faq/map/cant-download-maps/index.pt-BR.md) ou [rotas inesperadas](@/faq/navigation/routing-problems/index.pt-BR.md).
