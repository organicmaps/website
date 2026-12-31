---
title: "Megnyithatja egy másik alkalmazás az Organic Maps alkalmazást helyek megjelenítéséhez vagy útvonaltervezéshez?"
description: "Használj mélyhivatkozásokat és külső API-t, hogy másik Android- vagy iOS-alkalmazásból jeleníts meg helyeket, keress vagy tervezz útvonalat az Organic Maps alkalmazásban."
updated: "2026-12-31"
taxonomies:
  faq: ["fejlesztőknek"]
extra:
  order: 10
---

Igen. A külső API segítségével egy másik alkalmazás megnyithatja az Organic Maps alkalmazást, megjeleníthet egy vagy több helyet, keresést indíthat vagy útvonalat tervezhet. Egy utazási alkalmazás például megmutathatja az ajánlott megállókat a térképen. Androidon egy alkalmazás megkérhet, hogy válassz ki egy pontot a térképen. Az alkalmazás ezután megkapja a koordinátákat.

Próbáld ki az interaktív [API- és mélyhivatkozási példákat az omaps.app/api oldalon](https://omaps.app/api). Integrációs kódot és mintaalkalmazásokat Swift és Objective-C nyelven az [organicmaps/api-ios](https://github.com/organicmaps/api-ios), Java és Kotlin nyelven az [organicmaps/api-android](https://github.com/organicmaps/api-android) kódtárban találsz. Ezek az API-k a telepített Organic Maps alkalmazást nyitják meg. Ha egy Android-alkalmazásba szeretnél térképeket beágyazni, használd az [SDK-t](@/faq/developers/sdk/index.hu.md).
