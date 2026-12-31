---
title: "Hogyan adhatok hozzá utakat, épületeket vagy ösvényeket? Áthelyezhetek egy helyet?"
description: "Szerkess utakat, ösvényeket és épületeket az OpenStreetMapen. Tudd meg, hogyan ellenőrzik mások a szerkesztéseket, és mit tehetsz, ha a módosítások ütköznek."
updated: "2026-12-31"
slug: "hogyan-végezhetek-fejlettebb-térképszerkesztést"
aliases:
  - "/hu/faq/editing/advanced-map-editing/"
taxonomies:
  faq: ["map-editing"]
extra:
  order: 30
---

<span id="openstreetmap-editors"></span><span id="openstreetmap-szerkesztok"></span><span id="id-editor"></span>Egy meglévő hely áthelyezéséhez, illetve utak, ösvények és épületkörvonalak hozzáadásához vagy módosításához használj OpenStreetMap-szerkesztőt. Az Organic Maps nem támogatja ezeket a szerkesztéseket. Számítógépen nyisd meg a böngésződben az [iD Editor](https://www.openstreetmap.org/edit) szerkesztőt.

1. Hozz létre egy fiókot, vagy jelentkezz be az [OpenStreetMap.org](https://www.openstreetmap.org/) oldalon.
2. Menj a módosítani kívánt helyre, és kattints a **Szerkesztés** gombra.
3. Ha még nem szerkesztettél térképet, kövesd az iD Editor bevezető útmutatóját.
4. Végezd el a módosításokat, és mentsd őket egyértelmű leírással.

Telefonon iOS-en a [Go Map!!](https://apps.apple.com/us/app/go-map/id592990211), Androidon a [Vespucci](https://play.google.com/store/apps/details?id=de.blau.android) alkalmazást használhatod. A LearnOSM oldalán a [Go Map!!](https://learnosm.org/en/mobile-mapping/gomap/) és a [Vespucci](https://learnosm.org/en/mobile-mapping/vespucci/) használatához is találsz útmutatót. Egyszerűbb szerkesztésekhez próbáld ki az [Every Door](https://every-door.app/) vagy a [StreetComplete](https://streetcomplete.app/) alkalmazást.

## Hogyan működnek az OpenStreetMap címkéi? {#tags-how-the-osm-data-model-works}

<span id="cimkek-hogyan-mukodik-az-osm-adatmodell"></span>Az OpenStreetMap címkékkel írja le az egyes elemek típusát, a hozzáférési szabályokat, a burkolatot, a nyitvatartást és más részleteket. Minden címke egy kulcsot párosít egy értékkel. Egy étterem például megkaphatja az `amenity=restaurant` címkét, a `cuisine=*` és az `opening_hours=*` pedig további részleteket ad meg. A szerkesztő a gyakori címkékhez űrlapokat kínál. Az iD Editor felületén az elem oldalsávjában nyisd le a **Címkék** részt az ellenőrzésükhöz.

<span id="community-and-wiki"></span><span id="kozosseg-es-wiki"></span>Ha nem tudod, hogyan térképezz fel valamit, nézd meg az [OpenStreetMap wikit](https://wiki.openstreetmap.org/), vagy kérdezz az [OpenStreetMap közösségi fórumán](https://community.openstreetmap.org/c/help-and-support).

## Ki ellenőrzi a szerkesztéseimet? Mi történik, ha más is módosítja ugyanazt a helyet? {#osm-review}

<span id="what-happens-with-my-edits"></span><span id="mi-tortenik-a-szerkeszteseimmel"></span>Az OpenStreetMapen végzett munka nyilvános. Más közreműködők ellenőrizhetik és javíthatják a módosításokat, de a szerkesztéseket közzététel előtt nem mindig ellenőrzik. Feltöltéskor az Organic Maps megpróbálja egyesíteni a támogatott módosításaidat az objektum OpenStreetMapen található aktuális változatával. Ha valaki más módosította vagy törölte az objektumot, előfordulhat, hogy a feltöltés sikertelen lesz. Ha egy szerkesztés nem jelent meg, ellenőrizd az állapotát.

Nézd meg az OpenStreetMap-üzeneteidet, hátha más közreműködők kérdeztek tőled valamit. A felhasználóneved és a közreműködéseid nyilvánosak. Sikeres feltöltés után a többi felhasználó akkor látja a módosításaidat az Organic Maps alkalmazásban, amikor letölti az azokat tartalmazó térképfrissítést. Tudd meg, [hogyan működnek a térképfrissítések, és hol találod a térképadatok dátumát](@/faq/map/update-offline-maps/index.hu.md#map-data-date).

## Hogyan adhatok hozzá megjegyzést az OpenStreetMapen? {#osm-note}

Ha nem tudod magad szerkeszteni a térképet, megjegyzést hagyhatsz, hogy egy másik közreműködő utánanézhessen a problémának.

1. Nyisd meg az [OpenStreetMap.org](https://www.openstreetmap.org/) oldalt, és nagyíts rá a pontos helyre. Jelentkezz be, ha követni szeretnéd a válaszokat.
2. Válaszd a **Megjegyzés hozzáadása a térképhez** lehetőséget, és helyezd el pontosan a jelölőt.
3. Írd le, mi a hiba, minek kellene ott lennie, és honnan tudod. Vállalkozás esetén add meg a nevét és az általa kínált szolgáltatásokat. Válaszd a **Megjegyzés hozzáadása** lehetőséget.

A megjegyzések nyilvánosak, ezért ne adj meg személyes elérhetőségeket. Időbe telhet, amíg egy önkéntes utánanéz a problémának. A megjegyzés hozzáadása nem módosítja azonnal a térképet, és nem ment privát könyvjelzőt. Az [Organic Maps alkalmazásban is bejelenthetsz térképhibát](@/faq/editing/map-errors/index.hu.md).
