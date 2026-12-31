---
title: "Kan een andere app Organic Maps openen om plaatsen te tonen of een route te plannen?"
description: "Gebruik deep links en de externe API om plaatsen weer te geven, te zoeken of een route te plannen in Organic Maps vanuit een andere Android- of iOS-app."
updated: "2026-12-31"
taxonomies:
  faq: ["voor-ontwikkelaars"]
extra:
  order: 10
---

Ja. Een andere app kan de externe API gebruiken om Organic Maps te openen en een of meer plaatsen weer te geven, een zoekopdracht uit te voeren of een route te plannen. Een reisapp kan bijvoorbeeld aanbevolen tussenstops op de kaart weergeven. Op Android kan een app je vragen een punt op de kaart te selecteren. De app ontvangt vervolgens de coördinaten.

Probeer de interactieve [voorbeelden van de API en deeplinks op omaps.app/api](https://omaps.app/api). Integratiecode en voorbeeldapps vind je in [organicmaps/api-ios](https://github.com/organicmaps/api-ios) voor Swift en Objective-C en [organicmaps/api-android](https://github.com/organicmaps/api-android) voor Java en Kotlin. Deze API's openen de geïnstalleerde app Organic Maps. Om kaarten in een Android-app in te sluiten, gebruik je de [SDK](@/faq/developers/sdk/index.nl.md).
