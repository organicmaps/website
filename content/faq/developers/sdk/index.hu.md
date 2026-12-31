---
title: "Beágyazhatom az Organic Maps alkalmazást a saját alkalmazásomba? Van hozzá SDK?"
description: "Használd az Organic Maps SDK-t Android-alkalmazásban, nézd meg a mintakódot, és tájékozódj a licencelésről és az iOS-szel kapcsolatos tervekről."
updated: "2026-12-31"
taxonomies:
  faq: ["fejlesztőknek"]
extra:
  order: 20
---

Igen. Az Android SDK-val az Organic Maps olyan funkcióit építheted be Android-alkalmazásodba, mint a térképmegjelenítés, az offline keresés, a térképletöltés, a könyvjelzők és az útvonaltervezés. Az [organicmaps/sdk-android példái](https://github.com/organicmaps/sdk-android) bemutatják, hogyan jeleníthetsz meg térképet, tölthetsz le térképeket offline használatra, kereshetsz, tervezhetsz útvonalat és navigálhatsz.

A beállításhoz és az API részleteihez kövesd az [Android SDK integrációs útmutatóját](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md). Az SDK még fejlődik, ezért frissítéskor ellenőrizd az API változásait. Tervben van egy iOS SDK is. Addig az iOS-alkalmazások a [külső API-val](@/faq/developers/external-api/index.hu.md) nyithatják meg az Organic Maps alkalmazást és cserélhetnek vele adatokat.

## Felhasználhatom az Organic Maps forráskódját? {#license}

A projekt saját forráskódját az Apache License 2.0 feltételei szerint terjesztjük. Nézd meg a kódtárban található [licencet](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) és a mellékelt összetevőkre vonatkozó tájékoztatókat. A forráskód licence különbözik a térképadatok és más erőforrások licenceitől.
