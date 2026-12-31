---
title: "Waarom ontbreekt mijn locatie of is deze onnauwkeurig in Organic Maps?"
description: "Ontdek wat je moet controleren als Organic Maps je GPS-positie niet kan vinden of deze onnauwkeurig weergeeft, en wat de cirkel en de pijl op de kaart betekenen."
updated: "2026-12-31"
slug: "de-app-kan-mijn-positie-op-de-kaart-niet-vinden"
aliases:
  - "/nl/faq/map/can-not-find-position/"
taxonomies:
  faq: ["locatie-en-kompas"]
extra:
  order: 10
---

Schakel locatieservices in op je apparaat en sta toe dat Organic Maps je exacte locatie gebruikt. Ga naar buiten waar je vrij zicht op de lucht hebt en wacht tot je apparaat een satellietsignaal oppikt. Gebouwen en terrein kunnen het signaal blokkeren. Een internetverbinding kan je apparaat helpen zijn positie sneller te vinden, maar GPS werkt zonder mobiele data.

Controleer of een andere kaartapp op je toestel hetzelfde probleem heeft. Sommige tablets hebben geen satellietontvanger, dus controleer de specificaties voor jouw model. Ontdek [wat de cirkel en de pijl rond je positie betekenen](@/faq/map/can-not-find-position/index.nl.md#accuracy-circle).

## Locatie-instellingen op Android {#android-location-settings}

Geef in de app-rechten van je apparaat Organic Maps toestemming om je locatie te gebruiken en schakel **Precieze locatie** in, indien beschikbaar. Op Android 12 of later vind je de nauwkeurigheidsinstellingen van het apparaat doorgaans onder **Instellingen → Locatie → Locatieservices → Locatienauwkeurigheid**. Kijk op Android 9–11 onder **Locatie → Geavanceerd → Locatienauwkeurigheid**. Zoek in oudere versies naar **Hoge nauwkeurigheid** onder **Locatiemodus**. Menunamen variëren per fabrikant.

Als je positie niet meer wordt bijgewerkt, update dan eerst Organic Maps. De release van december 2026 verbeterde het herstel van GPS wanneer de locatieservice van Google niet meer reageert. Als het probleem zich blijft voordoen, open dan **Instellingen → Privacy** in de app. Als **Google Play-locatieservices** is ingeschakeld, kun je proberen deze uit te schakelen. Schakel de optie weer in als de nauwkeurigheid slechter wordt. In de F-Droid-build is deze optie standaard uitgeschakeld en kan deze zelfs verschijnen als je apparaat geen compatibele service heeft.

Als het probleem alleen optreedt als het scherm is uitgeschakeld, controleer dan de [achtergrondopname- en locatiebeperkingen](@/faq/bookmarks/android-track-recording/index.nl.md). Als dit ook gebeurt terwijl de app geopend is, [rapporteer het probleem](@/faq/app/report-a-bug/index.nl.md) en vermeld je apparaatmodel, instellingen en wat je hebt waargenomen.

## Locatie-instellingen op iPhone en iPad {#iphone-and-ipad-location-settings}

Open **Instellingen → Privacy en beveiliging → Locatievoorzieningen → Organic Maps**. Schakel locatietoegang en **Precieze locatie** in. Alleen iPad-modellen met Wi-Fi + Cellular hebben een ingebouwde GPS-ontvanger.

## Wat betekent de cirkel rond mijn positie? Waarom zie ik een punt in plaats van een pijl? {#accuracy-circle}

De cirkel laat zien hoe nauwkeurig je toestel je positie kan inschatten. Een grotere cirkel betekent minder precisie. Je werkelijke positie kan nog steeds buiten de cirkel vallen.

Een punt zonder pijl kan betekenen dat je apparaat zijn positie kent, maar niet kan bepalen welke kant het op wijst. De stip alleen betekent niet dat de positie onnauwkeurig is. Sommige apparaten, waaronder sommige tablets, hebben geen kompas.

Als je positie juist is, maar de pijl de verkeerde kant op wijst, raadpleeg je [problemen met het kompas oplossen](@/faq/location/compass-and-orientation/index.nl.md).
