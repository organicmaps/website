---
title: "Vart tog Organic Maps dig 2026?"
description: "Under 2026 nådde Organic Maps 15 miljoner installationer och över 2 miljoner aktiva användare i månaden. Tack för att du hjälper oss att hålla offlinekartorna gratis för alla!"
date: 2026-12-31T12:00:00+00:00
slug: "organic-maps-2026-year-in-review"
extra:
  poll_alt: "1 010 personer deltog i omröstningen på Telegram. Kollektivtrafik fick flest röster (432), följt av trafik- och olycksinformation (388) samt bättre sökning och ruttplanering (360)."
  media_alt:
    "01-openstreetmap-edits.webp": "Antalet redigeringar i OpenStreetMap med Organic Maps ökade från 32 921 år 2021 till 266 931 under perioden 1 januari–20 december 2026."
    "02-community-growth.webp": "Cirka 60 700 följare och prenumerationer på 11 konton. Cirka 3 000 Matrix-användare, 8 000 Reddit-visningar under de senaste 30 dagarna, 16 537 GitHub-stjärnor och 1 837 förgreningar räknas separat."
---

Vi har ingen aning. Vi [spårar inte dina resor](@/privacy/index.sv.md). 😊

För sex år sedan [ägnade några av oss julledigheten](@/news/2024-12-20/411/index.md) åt det som skulle bli Organic Maps. År 2023 firade vi [vår första miljon användare](@/news/2023-12-23/281/index.md). Till julen 2024 hade antalet ökat till uppskattningsvis tre miljoner.

I [slutet av 2025](@/news/2025-12-31/500/index.sv.md) hade Organic Maps laddats ned omkring sex miljoner gånger på alla plattformar sammanlagt. Enligt uppgifter från App Store och Google Play har appen nu **över 15 miljoner installationer** och **mer än 2 miljoner aktiva användare per månad**.

Tack till alla som tipsade en vän om Organic Maps!

## Kartan du gjorde

Har du någonsin hittat en dricksfontän precis när du fick slut på vatten? Någon satte den på kartan.

Sedan 2021 har alla som bidrar via Organic Maps gjort **948 170 redigeringar** i [OpenStreetMap][openstreetmap]. Mellan den 1 januari och den 20 december 2026 gjordes **266 931 redigeringar**, 26 % fler än under hela 2025. När du lägger till en butik eller rättar öppettiderna hjälper du alla som använder OpenStreetMap.

| År | Konton | Ändringsuppsättningar | Redigeringar |
| --- | ---: | ---: | ---: |
| 2021 | 3 018 | 17 857 | 32 921 |
| 2022 | 6 258 | 66 181 | 115 220 |
| 2023 | 10 557 | 98 841 | 143 570 |
| 2024 | 12 765 | 133 026 | 178 015 |
| 2025 | 19 307 | 166 179 | 211 513 |
| 2026 | 32 315 | 214 521 | 266 931 |

OpenStreetMap grupperar redigeringar i ändringsuppsättningar. Den 20 december hade **67 % fler konton** öppnat ändringsuppsättningar i Organic Maps än under hela 2025. Av dessa 214 521 ändringsuppsättningar innehöll 167 047 minst en redigering. Dessa redigeringar kom från 32 256 olika konton.

*Tabellen innehåller tomma ändringsuppsättningar och räknar varje konto en gång per år. Vi använde [21 december-arkivet](https://planet.openstreetmap.org/planet/2026/) och följde [OpenStreetMaps metod för att räkna redigeringar per app](https://wiki.openstreetmap.org/wiki/Editor_usage_stats). Siffrorna för 2026 omfattar 1 januari till 20 december.*

## Från bussnummer till en resa genom Lissabon

I vår [omröstning på Telegram i november 2025](https://t.me/OrganicMapsApp/568) valde **432 av 1 010 deltagare** kollektivtrafik. Det var den mest efterfrågade funktionen, följt av trafik- och olycksinformation (388) och bättre sökning och ruttplanering (360). Det gick att välja flera alternativ.

{{ <screenshot src="/news/2026-12-31/telegram-poll.webp" alt={page.extra.poll_alt} /> }}

I september 2025 kunde du trycka på en hållplats för att se [vilka bussar som stannade där](@/news/2025-09-01/430/index.sv.md). I maj 2026 lade vi till möjligheten att [se hela linjen på kartan](@/news/2026-05-08/580/index.sv.md). Sedan juni 2026 kan du [planera resor med buss, spårvagn, snabbspårväg eller tunnelbana](@/news/2026-06-29/610/index.sv.md).

Vår [uppdatering i november 2026](@/news/2026-11-11/650/index.sv.md) visar en resa genom Lissabon. På Android visar Organic Maps var du ska gå på spårvagn 18E, hur du kommer till den gröna linjen vid Cais do Sodré och var du ska gå av för att promenera de sista 470 meterna till Graça.

Nu arbetar vi med tidtabeller i realtid baserade på GTFS-data från kollektivtrafikbolagen.

Ska du ut ur stan? Du kan nu utforska terrängen i 3D, [följa ett sparat spår i endera riktningen](@/news/2026-12-02/670/index.sv.md) och [undvika oasfalterade vägar när du går](@/news/2026-12-22/680/index.sv.md).

## Var annars hittar du Organic Maps?

Utgivningen av MAPS.ME-källkoden gjorde Organic Maps möjlig. Här är bara några exempel på hur andra nu använder vår app och [vår kod][github].

- [The Hiking Club](https://www.thehiking.club/how-to-use-your-offline-mobile-map) hjälper vandrare att ladda sina resplaner i Organic Maps innan de ger sig ut på leden.
- [Teuton Systems](https://teuton-systems.com/en/news/organic-maps-the-map-app-that-doesnt-map-you/) förinstallerar Organic Maps på sina Matrix-telefoner.
- [c:geo](https://github.com/cgeo/cgeo/blob/master/main/src/main/java/cgeo/geocaching/apps/navi/OrganicMapsApp.java) använder vårt [API][api] för att öppna geocacher och deras vägpunkter i Organic Maps.
- [EdgeZ](https://github.com/edgez-ai/organicmaps) anpassade vår kartmotor för sin Android-app och Flutter SDK.
- [Offline Navigation for Flutter](https://pub.dev/packages/offline_navigation) använder vår motor för att ge förare vägbeskrivningar sväng för sväng utan internetanslutning.
- [Protocol Launcher](https://github.com/zhensherlock/protocol-launcher/blob/main/apps/docs/en/apps/organic-maps.md) hjälper utvecklare att skapa länkar som öppnar platser, sökningar och rutter i Organic Maps.
- [Roamlog](https://github.com/Quick-Flash/Roamlog/blob/master/NOTICE) anpassade färgerna och vägbredderna från våra ljusa och mörka kartstilar.
- [Hunting Dog](https://github.com/GhostMan612/HuntingDog/blob/main/app/src/main/java/com/huntingdog/core/map/PackDownloadQueue.kt) anpassade vår Android-kod för att hantera sin kö för nedladdning av offlinekartor.

Använder du Organic Maps eller vårt [Android SDK](https://github.com/organicmaps/sdk-android) i ditt projekt? [Berätta om det](mailto:hello@organicmaps.app)!

Om ditt företag är beroende av Organic Maps, vänligen överväg att [sponsra utveckling](@/donate/index.sv.md) eller bidra med förbättringar till projektet. Tillsammans kan vi göra de bästa kartorna!

## Personerna bakom 14 uppdateringar

Under 2026 gjorde bidragsgivare **2 232 commits** till [Organic Maps][github], jämfört med 1 506 år 2025. Antalet förgreningar ökade med 48 % till **1 837**. Tack till alla som skrivit eller granskat kod, testat en betaversion, översatt en meny, svarat på en fråga eller rekommenderat appen till en vän.

På 11 konton har vi totalt **cirka 60 700 följare och prenumerationer**.

| Gemenskap | Slutet av 2025 | 31 december 2026 |
| --- | ---: | ---: |
| Följare på [Fosstodon][FOSStodon] | ~13 000 | 15 500 |
| Följare på [Instagram][instagram] | ~3 000 | ~12 300 |
| Prenumeranter på [Telegram][telegram] | ~6 000 | 10 393 |
| Följare på [X][twitter] | ~5 000 | 8 605 |
| Följare på [Facebook][facebook] | ~2 000 | 6 203 |
| Följare på [LinkedIn][LinkedIn] | ~1 000 | 2 390 |
| Följare på [TikTok][tiktok] | 275 | 2 061 |
| Följare på [Threads][threads] | 355 | 1 305 |
| Följare på [Bluesky][bluesky] | 251 | 1 035 |
| Följare på [GitHub](https://github.com/organicmaps) | — | 837 |
| Prenumeranter på [YouTube][youtube] | — | 76 |
| Användare av [Matrix][matrix] | ~2 800 | ~3 000 |
| Visningar på [Reddit][reddit] (senaste 30 dagarna) | — | 8 000 |
| Stjärnor på [GitHub][github] | 12 411 | 16 537 |
| Förgreningar på [GitHub][github] | 1 244 | 1 837 |

## Hjälp oss att leverera nästa kartuppdatering

Din karta fungerar offline. Innan du kan ladda ner den omvandlar vi de senaste OpenStreetMap-redigeringarna till kartfiler, testar dem och gör dem tillgängliga över hela världen. År 2026 levererade våra servrar mer än **10 petabyte** kartdata. När fler människor laddar ner kartor behöver vi mer bandbredd.

Tack till alla som redan skänker pengar, till [Mythic Beasts][mythic_beasts_donation] som tillhandahåller servrar för kartnedladdningar och till [Proton](@/news/2026-11-27/660/index.sv.md) som stöder vårt arbete.

Om du har haft nytta av Organic Maps i år får du gärna [ge ett engångsbidrag eller bidra regelbundet](@/donate/index.sv.md). 🎁 Regelbundna bidrag hjälper oss att planera utvecklingen, rätta till fel och betala för servrar och bandbredd. På så sätt kan Organic Maps förbli oberoende och gratis för alla.

Du kan också [hjälpa till på andra sätt](@/contribute/index.sv.md). Nästa gång du fyller din vattenflaska kan du kolla om dricksfontänen finns på kartan. Nästa törstiga resenär kommer att tacka dig!

Gott nytt år 2027! 🎄

Ditt Organic Maps-team

{{ <references lang /> }}
