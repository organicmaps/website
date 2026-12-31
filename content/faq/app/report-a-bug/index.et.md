---
title: "Kuidas veast teatada või logisid saata?"
description: "Siit saad teada, mida Organic Mapsi veaaruandesse lisada, kuidas logisid saata ja millised otsingukäsud aitavad sul veaotsingut teha."
updated: "2026-12-31"
taxonomies:
  faq: ["app"]
extra:
  order: 80
---

Ava Androidis **Seadistused → Abiteave** või puuduta iOSis alumisel tööriistaribal esimest nuppu. Vali **Teata veast**. Võid saata ka meili aadressile [support@organicmaps.app](mailto:support@organicmaps.app) või otsida [GitHubi veateadetest](https://github.com/organicmaps/organicmaps/issues) ja luua uue veateate, kui keegi pole probleemist veel teatanud.

Lisa oma seadme mudel, operatsioonisüsteemi versioon ja rakenduse versioon. Kirjelda, mida tegid, mida ootasid ja mis juhtus. Kaardi või marsruudi probleemide korral lisa koordinaadid, kaardiandmete kuupäev, liikumisviis ja kõik asjakohased seaded. Abiks võivad olla ekraanipildid või lühike ekraanisalvestus. Kui faili ei impordita, lisa väike näidis ilma isikuandmeteta.

Kui sul on vaja logisid saata, lülita Androidis või iOSis Organic Mapsi seadetes sisse logimine ja korda probleemi põhjustanud toiminguid. Enne rakendusest saatmist vaata aruanne üle. Diagnostikafailid ja ekraanipildid võivad sisaldada sinu asukohta või muid isikuandmeid. Pärast seda lülita logimine välja. Kui rakendus jooksis kokku iOSis, otsi seadme analüüsiandmete seadetest vastavat Organic Mapsi krahhiaruannet.

## Kas tõrkeotsinguks on spetsiaalseid otsingukäske? {#debug-commands}

Jah. Näiteks sisesta `?edits`, et kontrollida kohalike OpenStreetMapi muudatuste olekut. Mõned käsud muudavad kaardi kuvamisviisi või seda, kuidas rakendus diagnostikateavet salvestab. Kasuta neid ainult konkreetse probleemi tõrkeotsingul. Mõned muudatused võivad pärast rakenduse taaskäivitamist püsida.

Otsi käsk üles [praegusest silumiskäskude loendist](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) või järgi probleemi kohta saadud juhiseid.

Levinud probleemide korral alusta [rakenduse krahhi](@/faq/app/crash/index.et.md), [GPS-probleemide](@/faq/map/can-not-find-position/index.et.md), [kaardi allalaadimise](@/faq/map/cant-download-maps/index.et.md) või [ootamatute marsruutide](@/faq/navigation/routing-problems/index.et.md) juhenditega.
