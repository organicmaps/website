---
title: "¿Por qué no aparece mi ubicación o es inexacta en Organic Maps?"
description: "Descubre qué debes comprobar si Organic Maps no encuentra tu posición GPS o la muestra de forma incorrecta, y qué significan el círculo y la flecha que aparecen en el mapa."
updated: "2026-12-31"
slug: "la-aplicación-no-puede-establecer-mi-posición"
aliases:
  - "/es/faq/map/can-not-find-position/"
taxonomies:
  faq: ["ubicación-y-brújula"]
extra:
  order: 10
---

Activa los servicios de localización en tu dispositivo y deja que Organic Maps utilice tu ubicación exacta. Sal al aire libre, a un lugar donde tengas una vista despejada del cielo, y espera a que tu dispositivo capte la señal del satélite. Los edificios y el terreno pueden bloquear la señal. Una conexión a Internet puede ayudar a tu dispositivo a localizar su posición más rápido, pero el GPS funciona sin datos móviles.

Comprueba si alguna otra aplicación de mapas de tu dispositivo tiene el mismo problema. Algunas tabletas no tienen receptor de satélite, así que revisa las especificaciones de tu modelo. Descubre [qué significan el círculo y la flecha que aparecen alrededor de tu posición](@/faq/map/can-not-find-position/index.es.md#accuracy-circle).

## Ajustes de ubicación en Android {#android-location-settings}

En los permisos de la app de tu dispositivo, autoriza a Organic Maps a usar tu ubicación y activa la **Ubicación precisa** si está disponible. En Android 12 o versiones posteriores, normalmente encontrarás los ajustes de precisión del dispositivo en **Ajustes → Ubicación → Servicios de ubicación → Precisión de la ubicación**. En Android 9–11, busca en **Ubicación → Avanzado → Precisión de la ubicación**. En versiones anteriores, busca **Alta precisión** en **Modo de ubicación**. Los nombres de los menús varían según el fabricante.

Si tu posición deja de actualizarse, lo primero que tienes que hacer es actualizar Organic Maps. La versión de diciembre de 2026 mejoró la recuperación del GPS cuando el servicio de localización de Google deja de responder. Si el problema persiste, abre **Configuración → Privacidad** en la app. Si **Servicios de localización de Google Play** están activados, prueba a desactivarlos. Vuelve a activarlos si la precisión empeora. En la versión de F-Droid, esta opción está desactivada por defecto y puede aparecer aunque tu dispositivo no tenga ningún servicio compatible.

Si el problema solo se produce cuando la pantalla está apagada, comprueba [la grabación en segundo plano y las restricciones de ubicación](@/faq/bookmarks/android-track-recording/index.es.md). Si también ocurre con la app abierta, [informa del problema](@/faq/app/report-a-bug/index.es.md) e incluye el modelo de tu dispositivo, la configuración y lo que has observado.

## Ajustes de ubicación del iPhone y el iPad {#iphone-and-ipad-location-settings}

Ve a **Ajustes → Privacidad y seguridad → Servicios de localización → Organic Maps**. Activa el acceso a la ubicación y **la Ubicación precisa**. Solo los modelos de iPad con Wi-Fi + móvil tienen GPS integrado.

## ¿Qué significa el círculo que rodea mi posición? ¿Por qué veo un punto en lugar de una flecha? {#accuracy-circle}

El círculo muestra la precisión con la que tu dispositivo puede calcular tu posición. Cuanto más grande sea el círculo, menor será la precisión. Tu posición real puede seguir estando fuera del círculo.

Un punto sin flecha puede significar que tu dispositivo sabe dónde está, pero no sabe en qué dirección está orientado. El hecho de que solo aparezca el punto no significa que la posición sea inexacta. Algunos dispositivos, como algunas tabletas, no tienen brújula.

Si tu posición es correcta pero la flecha apunta en la dirección equivocada, consulta la sección de [resolución de problemas de la brújula](@/faq/location/compass-and-orientation/index.es.md).
