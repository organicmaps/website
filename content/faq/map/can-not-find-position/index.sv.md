---
title: "Varför visas inte min position i Organic Maps eller varför är den felaktig?"
description: "Lär dig vad du ska kontrollera om Organic Maps inte kan hitta din GPS-position eller visar den felaktigt, och vad cirkeln och pilen på kartan betyder."
updated: "2026-12-31"
slug: "appen-kan-inte-hitta-min-position-på-kartan"
aliases:
  - "/sv/faq/map/can-not-find-position/"
taxonomies:
  faq: ["plats-och-kompass"]
extra:
  order: 10
---

Slå på platstjänster på din enhet och låt Organic Maps använda din exakta plats. Gå ut där du har fri sikt över himlen och vänta på att din enhet ska ta emot en satellitsignal. Byggnader och terräng kan blockera signalen. En internetanslutning kan hjälpa din enhet att hitta sin position snabbare, men GPS fungerar utan mobildata.

Kontrollera om en annan kartapp på din enhet har samma problem. Vissa surfplattor saknar satellitmottagare, så kontrollera specifikationerna för din modell. Lär dig [vad cirkeln och pilen runt din position betyder](@/faq/map/can-not-find-position/index.sv.md#accuracy-circle).

## Platsinställningar på Android {#android-location-settings}

I enhetens appbehörigheter, tillåt Organic Maps att använda din plats och aktivera **Exakt plats** om tillgängligt. På Android 12 eller senare hittar du vanligtvis enhetens noggrannhetsinställningar under **Inställningar → Plats → Platstjänster → Platsnoggrannhet**. På Android 9–11, titta under **Plats → Avancerat → Platsnoggrannhet**. På äldre versioner letar du efter **Hög noggrannhet** under **Platsläge**. Menynamnen varierar beroende på tillverkare.

Om din position slutar uppdateras, uppdatera först Organic Maps. Uppdateringen i december 2026 gjorde det lättare att återfå GPS-positionen när Googles platstjänst slutar svara. Om problemet kvarstår öppnar du **Inställningar → Integritet** i appen. Om **Google Play platstjänster** är aktiverade kan du prova att stänga av dem. Slå på dem igen om noggrannheten försämras. I F-Droid-versionen är det här alternativet avstängt som standard och kan visas även om din enhet inte har någon kompatibel tjänst.

Om problemet bara uppstår när skärmen är avstängd, kontrollera [bakgrundsinspelning och platsbegränsningar](@/faq/bookmarks/android-track-recording/index.sv.md). Om det också händer med appen öppen, [rapportera problemet](@/faq/app/report-a-bug/index.sv.md) och inkludera din enhetsmodell, inställningar och vad du har observerat.

## Platsinställningar på iPhone och iPad {#iphone-and-ipad-location-settings}

Öppna **Inställningar → Sekretess och säkerhet → Platstjänster → Organic Maps**. Aktivera platsåtkomst och **Exakt plats**. Endast iPad-modeller med Wi-Fi + Cellular har inbyggd GPS.

## Vad betyder cirkeln runt min position? Varför ser jag en prick istället för en pil? {#accuracy-circle}

Cirkeln visar hur exakt din enhet kan uppskatta din position. En större cirkel betyder mindre precision. Din faktiska position kan fortfarande falla utanför cirkeln.

En prick utan en pil kan betyda att din enhet vet sin position men inte kan se åt vilket håll den är vänd. Enbart pricken betyder inte att positionen är felaktig. Vissa enheter, inklusive vissa surfplattor, har ingen kompass.

Om din position är korrekt men pilen pekar åt fel håll, se [kompassfelsökning](@/faq/location/compass-and-orientation/index.sv.md).
