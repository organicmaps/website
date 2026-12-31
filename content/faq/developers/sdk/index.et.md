---
title: "Kas ma saan manustada Organic Mapsi oma rakendusse? Kas on olemas SDK?"
description: "Kasuta Androidi rakenduses Organic Mapsi SDK-d, uuri näidiskoodi ning tutvu litsentsimise ja iOSi plaanidega."
updated: "2026-12-31"
taxonomies:
  faq: ["arendajatele"]
extra:
  order: 20
---

Jah. Androidi SDK võimaldab sul lisada oma Androidi rakendusele Organic Mapsi funktsioone, sealhulgas kaardikuva, võrguühenduseta otsingut, kaardi allalaadimist, järjehoidjaid ja marsruutimist. [organicmaps/sdk-android näited](https://github.com/organicmaps/sdk-android) näitavad, kuidas kuvada kaarti, alla laadida kaarte võrguühenduseta kasutamiseks, otsida, planeerida marsruuti ja navigeerida.

Seadistamise juhised ja API üksikasjad leiad [Androidi SDK integreerimisjuhendist](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md). SDK areneb endiselt, seega kontrolli värskendamisel, kas API-s on muudatusi. Kavas on iOSi SDK. Vahepeal saavad iOSi rakendused kasutada [välist API-t](@/faq/developers/external-api/index.et.md), et avada Organic Maps ja vahetada teavet.

## Kas saan Organic Mapsi lähtekoodi uuesti kasutada? {#license}

Projekti enda lähtekoodi levitatakse Apache License 2.0 all. Vaata hoidla [litsentsi](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) ja kaasatud komponentide teatisi. Lähtekoodi litsents on kaardiandmete ja muude varade litsentsidest eraldi.
