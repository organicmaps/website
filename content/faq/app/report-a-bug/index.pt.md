---
title: "Como posso comunicar um erro ou enviar registos?"
description: "Descobre o que deves incluir num relatório de erro do Organic Maps, como enviar registos e quais os comandos de pesquisa que te podem ajudar a resolver problemas."
updated: "2026-12-31"
taxonomies:
  faq: ["aplicação"]
extra:
  order: 80
---

Abre **Configurações → Ajuda** no Android ou toca no primeiro botão da barra de ferramentas inferior no iOS. Escolhe **Reportar um problema**. Também podes enviar um e-mail para [support@organicmaps.app](mailto:support@organicmaps.app) ou pesquisar [os issues no GitHub](https://github.com/organicmaps/organicmaps/issues) e abrir um novo issue, se ainda ninguém tiver relatado o problema.

Indica o modelo do teu dispositivo, a versão do sistema operativo e a versão da aplicação. Descreve o que fizeste, o que esperavas e o que aconteceu. Em caso de problemas com mapas ou rotas, indica as coordenadas, a data dos teus dados de mapas, o teu meio de transporte e quaisquer definições relevantes. Capturas de ecrã ou uma breve gravação do ecrã podem ajudar. Se um ficheiro não for importado, inclui uma pequena amostra sem dados pessoais.

Se precisares de enviar registos, ativa a funcionalidade de registo nas definições do Organic Maps no Android ou no iOS e reproduz o problema. Analisa o relatório antes de o enviar a partir da aplicação. Os ficheiros de diagnóstico e as capturas de ecrã podem conter a tua localização ou outros dados pessoais. Desativa o registo depois. Se a aplicação falhar no iOS, procura um relatório de falha do Organic Maps correspondente nas definições de «Dados de análise» do dispositivo.

## Existem comandos de pesquisa especiais para resolver problemas? {#debug-commands}

Sim. Por exemplo, digita `?edits` para verificares o estado das tuas edições locais no OpenStreetMap. Alguns comandos alteram a forma como o mapa é apresentado ou a forma como a aplicação regista informações de diagnóstico. Usa-os apenas quando estiveres a resolver um problema específico. Algumas alterações podem persistir depois de reiniciares a aplicação.

Procura o comando na [lista atual de comandos de depuração](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) ou segue as instruções que recebeste para resolver o teu problema.

Para problemas comuns, começa por consultar os guias sobre [falhas na aplicação](@/faq/app/crash/index.pt.md), [problemas com o GPS](@/faq/map/can-not-find-position/index.pt.md), [downloads de mapas](@/faq/map/cant-download-maps/index.pt.md) ou [rotas inesperadas](@/faq/navigation/routing-problems/index.pt.md).
