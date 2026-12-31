---
title: "Miks minu asukoht Organic Mapsis puudub või on ebatäpne?"
description: "Siit saad teada, mida kontrollida, kui Organic Maps ei leia sinu GPS-asukohta või kuvab seda ebatäpselt ning mida tähendavad ring ja nool kaardil."
updated: "2026-12-31"
slug: "rakendus-ei-leia-minu-asukohta-kaardil"
aliases:
  - "/et/faq/map/can-not-find-position/"
taxonomies:
  faq: ["asukoht-ja-kompass"]
extra:
  order: 10
---

Lülita oma seadmes sisse asukohateenused ja luba rakendusel Organic Maps kasutada sinu täpset asukohta. Mine õue, kus sul on selge vaade taevale, ja oota, kuni seade satelliidisignaali vastu võtab. Hooned ja maastik võivad signaali blokeerida. Interneti-ühendus võib aidata sinu seadmel oma asukohta kiiremini leida, kuid GPS töötab ilma mobiilse andmesideta.

Kontrolli, kas mõnel muul sinu seadme kaardirakendusel on sama probleem. Mõnel tahvelarvutil puudub satelliitvastuvõtja, seega kontrolli oma mudeli tehnilisi andmeid. Vaata, [mida sinu asukohta ümbritsev ring ja nool tähendavad](@/faq/map/can-not-find-position/index.et.md#accuracy-circle).

## Androidi asukohaseaded {#android-location-settings}

Anna seadme rakenduste lubade jaotises rakendusele Organic Maps õigus kasutada sinu asukohta ja lülita sisse funktsioon **Täpne asukoht**, kui see on saadaval. Android 12 või uuemates versioonides leiad seadme täpsuse seaded tavaliselt jaotisest **Seaded → Asukoht → Asukohateenused → Asukoha täpsus**. Android 9–11 vaata jaotist **Asukoht → Täpsemad → Asukoha täpsus**. Vanemate versioonide puhul otsi jaotisest **Asukoharežiim** valikut **Suur täpsus**. Menüüde nimetused erinevad olenevalt tootjast.

Kui sinu asukoha värskendamine peatub, värskenda esmalt Organic Mapsi. 2026. aasta detsembri väljalase parandas GPS-asukoha taastamist, kui Google’i asukohateenus ei reageeri. Kui probleem püsib, ava rakenduses **Seadistused → Privaatsus**. Kui **Google Play asukohateenused** on sisse lülitatud, proovi need välja lülitada. Kui täpsus halveneb, lülita need uuesti sisse. F-Droidi versioonis on see valik vaikimisi välja lülitatud ja võib ilmuda isegi siis, kui sinu seadmel pole ühilduvat teenust.

Kui probleem ilmneb ainult siis, kui ekraan on välja lülitatud, kontrolli [taustal salvestamise ja asukohapiiranguid](@/faq/bookmarks/android-track-recording/index.et.md). Kui see juhtub ka avatud rakendusega, [teata probleemist](@/faq/app/report-a-bug/index.et.md) ja lisa oma seadme mudel, seaded ja tähelepanekud.

## iPhone’i ja iPadi asukohaseaded {#iphone-and-ipad-location-settings}

Ava **Seaded → Privaatsus ja turvalisus → Asukohateenused → Organic Maps**. Luba juurdepääs asukohale ja **täpne asukoht**. Sisseehitatud GPS on ainult Wi-Fi + Cellular ühendusega iPadi mudelitel.

## Mida tähendab minu positsiooni ümbritsev ring? Miks ma näen noole asemel punkti? {#accuracy-circle}

Ring näitab, kui täpselt suudab seade sinu asukohta hinnata. Suurem ring tähendab väiksemat täpsust. Sinu tegelik asukoht võib siiski jääda ringist välja.

Punkt ilma nooleta võib tähendada, et sinu seade teab oma asukohta, kuid ei saa aru, mis suunas see on suunatud. Punkt üksi ei tähenda, et asukoht on ebatäpne. Mõnel seadmel, sealhulgas mõnel tahvelarvutil, puudub kompass.

Kui sinu asukoht on õige, kuid nool näitab valet suunda, vaata [kompassi veaotsingut](@/faq/location/compass-and-orientation/index.et.md).
