---
title: "Por que non aparece a miña localización ou é imprecisa en Organic Maps?"
description: "Descubre que comprobar se Organic Maps non atopa a túa posición GPS ou a amosa de xeito impreciso e que significan o círculo e a frecha no mapa."
updated: "2026-12-31"
slug: "a-aplicación-non-pode-atopar-a-miña-posición-no-mapa"
aliases:
  - "/gl/faq/map/can-not-find-position/"
taxonomies:
  faq: ["localización-e-compás"]
extra:
  order: 10
---

Activa os servizos de localización do dispositivo e permite que Organic Maps use a túa localización precisa. Sae ao aire libre a un lugar cunha vista despexada do ceo e agarda a que o dispositivo capte un sinal de satélite. Os edificios e o relevo poden bloquear o sinal. Unha conexión a internet pode axudar o dispositivo a determinar a súa posición máis axiña, pero o GPS funciona sen datos móbiles.

Comproba se outra aplicación de mapas do dispositivo ten o mesmo problema. Algunhas tabletas non teñen receptor de satélite, así que consulta as especificacións do teu modelo. Descubre [que significan o círculo e a frecha arredor da túa posición](@/faq/map/can-not-find-position/index.gl.md#accuracy-circle).

## Axustes de localización de Android {#android-location-settings}

Nos permisos da aplicación no dispositivo, permite que Organic Maps use a túa localización e activa a **Localización precisa**, se está dispoñible. En Android 12 ou posterior, adoitarás atopar os axustes de precisión en **Axustes → Localización → Servizos de localización → Precisión da localización**. En Android 9–11, busca en **Localización → Avanzado → Precisión da localización**. Nas versións anteriores, busca **Alta precisión** en **Modo de localización**. Os nomes dos menús varían segundo o fabricante.

Se a túa posición deixa de actualizarse, actualiza primeiro Organic Maps. A versión de decembro de 2026 mellorou a recuperación do GPS cando o servizo de localización de Google deixa de responder. Se o problema persiste, abre **Configuración → Privacidade** na aplicación. Se tes activados os **Servizos de localización de Google Play**, proba a desactivalos. Volve activalos se empeora a precisión. Na versión de F-Droid, esta opción está desactivada de forma predeterminada e pode aparecer aínda que o dispositivo non teña ningún servizo compatible.

Se o problema só ocorre coa pantalla apagada, comproba [a gravación en segundo plano e as restricións de localización](@/faq/bookmarks/android-track-recording/index.gl.md). Se tamén ocorre coa aplicación aberta, [informa do problema](@/faq/app/report-a-bug/index.gl.md) e inclúe o modelo do dispositivo, os axustes e o que observaches.

## Axustes de localización do iPhone e do iPad {#iphone-and-ipad-location-settings}

Abre **Axustes → Privacidade e seguridade → Servizos de localización → Organic Maps**. Activa o acceso á localización e a **Localización precisa**. Só os modelos de iPad con Wi-Fi + Cellular teñen GPS integrado.

## Que significa o círculo arredor da miña posición? Por que vexo un punto no canto dunha frecha? {#accuracy-circle}

O círculo indica con que precisión pode estimar o dispositivo a túa posición. Canto maior sexa o círculo, menor será a precisión. A túa posición real pode quedar fóra do círculo.

Un punto sen frecha pode indicar que o dispositivo sabe onde está, pero non pode determinar cara a onde apunta. O punto por si só non significa que a posición sexa imprecisa. Algúns dispositivos, entre eles certas tabletas, non teñen compás.

Se a posición é correcta, pero a frecha apunta na dirección equivocada, consulta [como resolver problemas co compás](@/faq/location/compass-and-orientation/index.gl.md).
