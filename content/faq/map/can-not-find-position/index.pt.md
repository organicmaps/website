---
title: "Porque é que a minha localização não aparece ou está errada no Organic Maps?"
description: "Descobre o que deves verificar se Organic Maps não conseguir localizar a tua posição GPS ou se a apresentar de forma imprecisa, e o que significam o círculo e a seta no mapa."
updated: "2026-12-31"
slug: "a-aplicação-não-consegue-determinar-a-minha-localização"
aliases:
  - "/pt/faq/map/can-not-find-position/"
taxonomies:
  faq: ["localização-e-bússola"]
extra:
  order: 10
---

Ativa os serviços de localização no teu dispositivo e permite que Organic Maps utilize a tua localização exata. Vai para o exterior, para um local onde tenhas uma visão desobstruída do céu, e espera que o teu dispositivo capte um sinal de satélite. Os edifícios e o relevo podem bloquear o sinal. Uma ligação à Internet pode ajudar o teu dispositivo a determinar a sua posição mais rapidamente, mas o GPS funciona sem dados móveis.

Verifica se outra aplicação de mapas no teu dispositivo tem o mesmo problema. Alguns tablets não têm recetor de satélite, por isso verifica as especificações do teu modelo. Descobre [o que significam o círculo e a seta à volta da tua posição](@/faq/map/can-not-find-position/index.pt.md#accuracy-circle).

## Definições de localização do Android {#android-location-settings}

Nas permissões da aplicação do teu dispositivo, permite que o Organic Maps utilize a tua localização e ativa **a Localização precisa**, se estiver disponível. No Android 12 ou versões posteriores, normalmente encontras as definições de precisão do dispositivo em **Definições → Localização → Serviços de localização → Precisão da localização**. No Android 9–11, procura em **Localização → Avançado → Precisão de localização**. Em versões mais antigas, procura por **Alta precisão** em **Modo de localização**. Os nomes dos menus variam consoante o fabricante.

Se a tua localização deixar de ser atualizada, começa por atualizar o Organic Maps. A versão de dezembro de 2026 melhorou a recuperação do GPS quando o serviço de localização do Google deixa de responder. Se o problema persistir, abre **Configurações → Privacidade** na aplicação. Se **Serviços de localização do Google Play** estiverem ativados, tenta desativá-los. Reativa-o se a precisão piorar. Na versão do F-Droid, esta opção está desativada por predefinição e pode aparecer mesmo que o teu dispositivo não tenha nenhum serviço compatível.

Se o problema só acontecer quando o ecrã estiver desligado, verifica se há [gravação em segundo plano e restrições de localização](@/faq/bookmarks/android-track-recording/index.pt.md). Se também acontecer com a aplicação aberta, [comunica o problema](@/faq/app/report-a-bug/index.pt.md) e inclui o modelo do teu dispositivo, as definições e o que observaste.

## Definições de localização do iPhone e do iPad {#iphone-and-ipad-location-settings}

Abre **Definições → Privacidade e Segurança → Serviços de localização → Organic Maps**. Ativa o acesso à localização e **a Localização precisa**. Só os modelos de iPad com Wi-Fi + rede móvel têm GPS integrado.

## O que significa o círculo à volta da minha posição? Porque é que vejo um ponto em vez de uma seta? {#accuracy-circle}

O círculo mostra com que precisão o teu dispositivo consegue estimar a tua posição. Um círculo maior significa menos precisão. A tua posição real pode ainda assim ficar fora do círculo.

Um ponto sem seta pode significar que o teu dispositivo sabe onde está, mas não consegue identificar para que lado está virado. O ponto por si só não significa que a posição seja imprecisa. Alguns dispositivos, incluindo alguns tablets, não têm bússola.

Se a tua posição estiver correta, mas a seta apontar na direção errada, consulta a secção de [resolução de problemas da bússola](@/faq/location/compass-and-orientation/index.pt.md).
