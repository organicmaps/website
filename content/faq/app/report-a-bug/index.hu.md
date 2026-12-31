---
title: "Hogyan jelenthetek hibát vagy küldhetek naplókat?"
description: "Tudd meg, mit írj az Organic Maps hibajelentésébe, hogyan küldhetsz naplókat, és mely keresési parancsok segíthetnek a hibaelhárításban."
updated: "2026-12-31"
taxonomies:
  faq: ["app"]
extra:
  order: 80
---

Androidon nyisd meg a **Beállítások → Súgó** menüt, iOS-en pedig koppints az alsó eszköztár első gombjára. Válaszd a **Hibajelentés** lehetőséget. E-mailt is küldhetsz a [support@organicmaps.app](mailto:support@organicmaps.app) címre, vagy kereshetsz a [GitHub hibajegyei](https://github.com/organicmaps/organicmaps/issues) között, és újat nyithatsz, ha még senki nem jelentette a problémát.

Add meg a készüléked típusát, az operációs rendszer és az alkalmazás verzióját. Írd le, mit tettél, mire számítottál, és mi történt. Térképpel vagy útvonaltervezéssel kapcsolatos hibáknál add meg a koordinátákat, a térképadatok dátumát, a közlekedési módot és a kapcsolódó beállításokat. Képernyőképek vagy egy rövid képernyőfelvétel is segíthet. Ha egy fájlt nem tudsz importálni, mellékelj egy kis, személyes adatokat nem tartalmazó mintát.

Ha naplókat kell küldened, Androidon vagy iOS-en kapcsold be a naplózást az Organic Maps beállításaiban, majd idézd elő újra a hibát. Nézd át a jelentést, mielőtt elküldöd az alkalmazásból. A diagnosztikai fájlok és a képernyőképek tartalmazhatják a tartózkodási helyedet vagy más személyes adataidat. Utána kapcsold ki a naplózást. Ha az alkalmazás iOS-en omlott össze, keresd meg a megfelelő Organic Maps-összeomlási jelentést a készülék elemzési adatainál.

## Vannak speciális keresési parancsok a hibaelhárításhoz? {#debug-commands}

Igen. A helyi OpenStreetMap-szerkesztések állapotának ellenőrzéséhez például írd be a `?edits` parancsot. Egyes parancsok megváltoztatják a térkép megjelenését vagy a diagnosztikai adatok rögzítésének módját. Csak konkrét hibák elhárításakor használd őket. Egyes módosítások az alkalmazás újraindítása után is érvényben maradhatnak.

Keresd meg a parancsot a [hibakeresési parancsok aktuális listájában](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md), vagy kövesd a problémáddal kapcsolatban kapott utasításokat.

Gyakori hibáknál először nézd meg az [alkalmazás összeomlásáról](@/faq/app/crash/index.hu.md), a [GPS-problémákról](@/faq/map/can-not-find-position/index.hu.md), a [térképletöltésekről](@/faq/map/cant-download-maps/index.hu.md) vagy a [váratlan útvonalakról](@/faq/navigation/routing-problems/index.hu.md) szóló útmutatókat.
