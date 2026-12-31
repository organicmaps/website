---
title: "Kas mõni muu rakendus saab kohtade kuvamiseks või marsruudi planeerimiseks avada rakenduse Organic Maps?"
description: "Kasuta süvalinke ja välist API-t, et teisest Androidi või iOSi rakendusest Organic Mapsis kohti kuvada, otsida või marsruuti planeerida."
updated: "2026-12-31"
taxonomies:
  faq: ["arendajatele"]
extra:
  order: 10
---

Jah. Teine rakendus võib kasutada välist API-t, et avada Organic Maps ja näidata ühte või mitut kohta, käivitada otsing või planeerida marsruuti. Näiteks võib reisirakendus kuvada kaardil soovitatud peatusi. Androidis võib rakendus paluda sul valida kaardil punkt. Seejärel saab rakendus koordinaadid.

Proovi interaktiivseid [API ja süvalinkide näiteid saidil omaps.app/api](https://omaps.app/api). Integreerimiskoodi ja näidisrakendusi leiad jaotisest [organicmaps/api-ios](https://github.com/organicmaps/api-ios) Swifti ja Objective-C jaoks ning [organicmaps/api-android](https://github.com/organicmaps/api-android) Java ja Kotlini jaoks. Need API-d avavad installitud rakenduse Organic Maps. Kaartide manustamiseks Androidi rakendusse kasuta [SDK-d](@/faq/developers/sdk/index.et.md).
