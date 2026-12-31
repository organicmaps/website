---
title: "Kan jag bädda in Organic Maps i min egen app? Finns det ett SDK?"
description: "Använd Organic Maps SDK i en Android-app, utforska exempelkoden och lär dig mer om licensiering och planer för iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["för-utvecklare"]
extra:
  order: 20
---

Ja. Med SDK:t för Android kan du lägga till funktioner från Organic Maps i din Android-app, inklusive kartvisning, offlinesökning, kartnedladdningar, bokmärken och ruttplanering. [Exemplen i organicmaps/sdk-android](https://github.com/organicmaps/sdk-android) visar hur du presenterar en karta, laddar ner kartor för offlineanvändning, söker, planerar en rutt och navigerar.

Följ [integrationsguiden för Android SDK](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md) för inställningar och information om API:et. SDK:t utvecklas fortfarande, så kontrollera om API:et har ändrats när du uppdaterar det. Ett SDK för iOS är planerat. Under tiden kan iOS-appar använda det [externa API:et](@/faq/developers/external-api/index.sv.md) för att öppna Organic Maps och utbyta information.

## Kan jag återanvända källkoden för Organic Maps? {#license}

Projektets egen källkod distribueras under Apache License 2.0. Se kodarkivets [licens](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) och meddelandena för inkluderade komponenter. Källkodslicensen är separat från licenserna för kartdata och andra tillgångar.
