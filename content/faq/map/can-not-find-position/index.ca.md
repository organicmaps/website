---
title: "Per què falta la meva ubicació o és inexacta a Organic Maps?"
description: "Obtén informació sobre què has de comprovar si Organic Maps no pot trobar la teva posició GPS o la mostra de manera incorrecta, i què signifiquen el cercle i la fletxa del mapa."
updated: "2026-12-31"
slug: "laplicació-no-pot-trobar-la-meva-posició-al-mapa"
aliases:
  - "/ca/faq/map/can-not-find-position/"
taxonomies:
  faq: ["ubicació-i-brúixola"]
extra:
  order: 10
---

Activa els serveis d'ubicació al teu dispositiu i permet que Organic Maps utilitzi la teva ubicació precisa. Surt a l'exterior en un lloc on puguis veure bé el cel i espera que el teu dispositiu capti un senyal de satèl·lit. Els edificis i el terreny poden bloquejar el senyal. Una connexió a Internet pot ajudar el teu dispositiu a trobar la seva posició més ràpidament, però el GPS funciona sense dades mòbils.

Comprova si una altra aplicació de mapes del teu dispositiu té el mateix problema. Algunes tauletes no tenen un receptor de satèl·lit, així que comprova les especificacions del teu model. Esbrina [què signifiquen el cercle i la fletxa al voltant de la teva posició](@/faq/map/can-not-find-position/index.ca.md#accuracy-circle).

## Configuració d’ubicació a Android {#android-location-settings}

Als permisos de l'aplicació del dispositiu, permet que Organic Maps utilitzi la teva ubicació i activa **Ubicació precisa** si està disponible. A Android 12 o posterior, normalment trobaràs la configuració de precisió del dispositiu a **Configuració → Ubicació → Serveis d'ubicació → Precisió de la ubicació**. A Android 9–11, mira a **Ubicació → Avançat → Precisió de la ubicació**. A les versions anteriors, cerca **Alta precisió** a **Mode d'ubicació**. Els noms dels menús varien segons el fabricant.

Si la teva posició deixa d'actualitzar-se, primer actualitza Organic Maps. La versió de desembre de 2026 va millorar la recuperació de GPS quan el servei d'ubicació de Google deixa de respondre. Si el problema continua, obre **Paràmetres → Privadesa** a l'aplicació. Si l’opció **Serveis d’ubicació de Google Play** està activada, prova de desactivar-la. Torna-la a activar si la precisió empitjora. A la compilació F-Droid, aquesta opció està desactivada de manera predeterminada i pot aparèixer encara que el teu dispositiu no tingui cap servei compatible.

Si el problema només es produeix quan la pantalla està apagada, comprova les [restriccions de la gravació en segon pla i la ubicació](@/faq/bookmarks/android-track-recording/index.ca.md). Si també passa amb l'aplicació oberta, [informa del problema](@/faq/app/report-a-bug/index.ca.md) i inclou el model del dispositiu, la configuració i el que has observat.

## Configuració d’ubicació a l’iPhone i l’iPad {#iphone-and-ipad-location-settings}

Obre **Configuració → Privadesa i seguretat → Serveis d'ubicació → Organic Maps**. Activa l'accés a la ubicació i la **Ubicació precisa**. Només els models d’iPad Wi-Fi + Cellular tenen GPS incorporat.

## Què significa el cercle al voltant de la meva posició? Per què veig un punt en lloc d'una fletxa? {#accuracy-circle}

El cercle mostra amb quina precisió pot estimar la teva posició el teu dispositiu. Un cercle més gran significa menys precisió. La teva posició real encara pot quedar fora del cercle.

Un punt sense fletxa pot significar que el teu dispositiu coneix la seva posició, però no pot dir cap a on està orientat. El punt per si sol no vol dir que la posició sigui inexacta. Alguns dispositius, incloses algunes tauletes, no tenen brúixola.

Si la teva posició és correcta però la fletxa apunta cap a la direcció equivocada, consulta [Resolució de problemes de la brúixola](@/faq/location/compass-and-orientation/index.ca.md).
