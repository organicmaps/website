---
title: "Por que minha localização não aparece ou está imprecisa no Organic Maps?"
description: "Saiba o que verificar se o Organic Maps não encontrar sua posição de GPS ou mostrar uma posição imprecisa e entenda o significado do círculo e da seta no mapa."
updated: "2026-12-31"
slug: "o-aplicativo-não-pode-determinar-minha-localização"
aliases:
  - "/pt-BR/faq/map/can-not-find-position/"
taxonomies:
  faq: ["localização-e-bússola"]
extra:
  order: 10
---

Ative os serviços de localização no dispositivo e permita que o Organic Maps use sua localização exata. Vá para um lugar ao ar livre com uma visão desobstruída do céu e aguarde até o dispositivo captar um sinal de satélite. Prédios e o relevo podem bloquear o sinal. Uma conexão com a internet pode ajudar o dispositivo a determinar sua posição mais rapidamente, mas o GPS funciona sem dados móveis.

Veja se outro app de mapas no dispositivo apresenta o mesmo problema. Alguns tablets não têm receptor de satélite, então confira as especificações do seu modelo. Entenda [o que significam o círculo e a seta em torno da sua posição](@/faq/map/can-not-find-position/index.pt-BR.md#accuracy-circle).

## Configurações de localização do Android {#android-location-settings}

Nas permissões do app no dispositivo, permita que o Organic Maps use sua localização e ative a **Localização exata**, se disponível. No Android 12 ou posterior, as opções de precisão geralmente ficam em **Configurações → Localização → Serviços de localização → Precisão de local**. No Android 9–11, procure em **Localização → Avançado → Precisão de local**. Em versões mais antigas, procure **Alta precisão** em **Modo de localização**. Os nomes dos menus variam conforme o fabricante.

Se a localização parar de ser atualizada, primeiro atualize o Organic Maps. A versão de dezembro de 2026 melhorou a recuperação do GPS quando o serviço de localização do Google para de responder. Se o problema persistir, abra **Configurações → Privacidade** no app. Se a opção **Serviços de localização do Google Play** estiver ativada, tente desativá-la. Ative-a de novo se a precisão piorar. Na versão do F-Droid, essa opção fica desativada por padrão e pode aparecer mesmo que o dispositivo não tenha um serviço compatível.

Se o problema só ocorrer com a tela apagada, confira [a gravação em segundo plano e as restrições de localização](@/faq/bookmarks/android-track-recording/index.pt-BR.md). Se também ocorrer com o app aberto, [relate o problema](@/faq/app/report-a-bug/index.pt-BR.md) e inclua o modelo do dispositivo, as configurações e o que você observou.

## Ajustes de localização do iPhone e iPad {#iphone-and-ipad-location-settings}

Abra **Ajustes → Privacidade e Segurança → Serviços de Localização → Organic Maps**. Ative o acesso à localização e a **Localização Precisa**. Apenas os modelos de iPad com Wi-Fi + Cellular têm GPS integrado.

## O que significa o círculo em torno da minha posição? Por que vejo um ponto em vez de uma seta? {#accuracy-circle}

O círculo mostra com que precisão o dispositivo consegue estimar sua posição. Um círculo maior indica menor precisão. Sua posição real ainda pode ficar fora do círculo.

Um ponto sem seta pode indicar que o dispositivo sabe onde está, mas não consegue determinar para que lado está apontando. O ponto por si só não significa que a posição esteja imprecisa. Alguns dispositivos, inclusive certos tablets, não têm bússola.

Se a posição estiver correta, mas a seta apontar para o lado errado, veja [como resolver problemas com a bússola](@/faq/location/compass-and-orientation/index.pt-BR.md).
