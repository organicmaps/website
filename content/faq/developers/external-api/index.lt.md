---
title: "Ar gali kita programa atidaryti Organic Maps, kad būtų rodomos vietos arba suplanuotas maršrutas?"
description: "Naudokite giliąsias nuorodas ir išorinę API norėdami rodyti vietas, ieškoti arba planuoti maršrutą Organic Maps iš kitos Android arba iOS programos."
updated: "2026-12-31"
taxonomies:
  faq: ["kūrėjams"]
extra:
  order: 10
---

Taip. Kita programa gali naudoti išorinę API, kad atidarytų Organic Maps ir parodytų vieną ar daugiau vietų, vykdytų paiešką arba planuotų maršrutą. Pavyzdžiui, kelionių programėlė gali rodyti rekomenduojamas stoteles žemėlapyje. Android programa gali paprašyti pasirinkti tašką žemėlapyje. Tada programa gauna koordinates.

Išbandykite interaktyvius [API ir giliųjų nuorodų pavyzdžius adresu omaps.app/api](https://omaps.app/api). Integravimo kodą ir programų pavyzdžius rasite saugyklose [organicmaps/api-ios](https://github.com/organicmaps/api-ios) (Swift ir Objective-C) ir [organicmaps/api-android](https://github.com/organicmaps/api-android) (Java ir Kotlin). Šios API atidaro įdiegtą Organic Maps programą. Norėdami įterpti žemėlapius į Android programą, naudokite [SDK](@/faq/developers/sdk/index.lt.md).
