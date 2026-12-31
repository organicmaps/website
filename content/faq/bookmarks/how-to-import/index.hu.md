---
title: "Hogyan importálhatok könyvjelzőket és GPX-nyomvonalakat az Organic Maps alkalmazásba?"
description: "Importálj KML-, KMZ-, GPX-, GeoJSON- és támogatott Google Takeout-fájlokat Androidon és iOS-en. Tudd meg, hogyan vihetsz át egy KMB-fájlként mentett listát Androidról iPhone-ra."
updated: "2026-12-31"
slug: "hogyan-importálhatunk-könyvjelzőket-és-műsorszámokat-kml-kmz-kmb-geojson-json-vagy-gpx"
aliases:
  - "/hu/faq/bookmarks/how-to-import/"
  - "/hu/faq/bookmarks/hogyan-importálhatunk-könyvjelzőket-és-műsorszámokat-kml-kmz-kmb-vagy-gpx-formátumban/"
taxonomies:
  faq: ["bookmarks-and-tracks"]
extra:
  order: 30
---

Az Organic Maps KML-, KMZ-, GPX- és GeoJSON-fájlokat tud importálni, beleértve a Google Takeout GeoJSON formátumú **Saved Places.json** fájlját is. Más JSON-fájlokat esetleg át kell alakítanod. Lásd alább, [hogyan importálhatsz sokszög alakú területeket](@/faq/bookmarks/how-to-import/index.hu.md#kml-polygons).

Töltsd le a fájlt a készülékedre, majd a **Megnyitás ezzel** vagy a **Megosztás** paranccsal válaszd ki az Organic Maps alkalmazást. A **Könyvjelzők és nyomvonalak** nézetet is megnyithatod, és ott a **Könyvjelzők és nyomvonalak importálása** lehetőségre koppinthatsz. Androidon egy mappa kiválasztásával a mappából és az almappáiból is importálhatod a támogatott fájlokat. Az Android korlátozza a hozzáférést bizonyos mappákhoz. iOS-en egyszerre egy fájlt válassz ki. Egy KMZ biztonsági mentés több listát is tartalmazhat.

Az Android a KMB-fájlokat is támogatja. Az iOS fájlválasztója nem jeleníti meg őket. Ha iPhone-ra szeretnéd átvinni a listát, importáld a KMB-fájlt Androidon, exportáld a listát KMZ-fájlként, majd nyisd meg a KMZ-fájlt az iPhone-on.

Keresd az importált listát a **Könyvjelzők és nyomvonalak** nézetben. Ha a fájl nem nyílik meg, ellenőrizd, hogy a készülékeden van-e, frissítsd az alkalmazást, és próbáld meg az alkalmazásból importálni. Ha ez sem sikerül, [jelentsd a problémát](@/faq/app/report-a-bug/index.hu.md). Add meg a fájlformátumot és a hibaüzenetet, és mellékelj egy személyes adatoktól mentes mintafájlt. Újabb importálás előtt ellenőrizd a listát, hogy ne legyenek ismétlődő elemek.

Tudd meg, [hogyan viheted át a mentett helyeket a Google Maps vagy a MAPS.ME alkalmazásból](@/faq/bookmarks/import-from-google-maps-and-mapsme/index.hu.md), vagy [hogyan követhetsz egy importált GPX-nyomvonalat](@/faq/navigation/navigate-gpx-track/index.hu.md).

## Importálhatok, megjeleníthetek és exportálhatok sokszög alakú területeket? {#kml-polygons}

Igen. KML-, KMZ- és GeoJSON-fájlokból sokszögeket, például parkhatárokat vagy felmérési területeket importálhatsz. Ezek a mentett helyek és nyomvonalak mellett jelennek meg, és lehet színes körvonaluk, kitöltésük és belső kivágásuk.

A területek megőrzéséhez KMZ vagy GeoJSON formátumban exportáld a listát. A GPX nem tud sokszögeket tárolni, ezért az **Exportálás GPX-fájlba** lehetőség nem érhető el olyan listánál, amely akár egyetlen területet is tartalmaz.
