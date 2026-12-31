---
title: "Mi az OpenStreetMap? Hogyan adhatok hozzá vagy javíthatok ki egy helyet?"
description: "Adj hozzá vagy javíts ki helyeket az Organic Maps alkalmazásban, töltsd fel az offline szerkesztéseket az OpenStreetMapre, és oldd meg a szerkesztési és feltöltési problémákat."
updated: "2026-12-31"
slug: "hogyan-szerkeszthetem-a-térképet-az-organikus-térképekben"
aliases:
  - "/hu/faq/editing/organic-maps-map-editing/"
taxonomies:
  faq: ["map-editing"]
extra:
  order: 20
---

Az [OpenStreetMap](https://www.openstreetmap.org/) a közreműködők által karbantartott, az egész világra kiterjedő térképadatbázis. Az Organic Maps ennek adatait használja a helyek, utak és ösvények megjelenítéséhez és az útvonaltervezéshez. Az OpenStreetMapen végzett munkáddal az Organic Maps és más, ugyanezeket az adatokat használó alkalmazások fejlesztését is segíted.

Egy hely hozzáadásához vagy adatainak javításához kövesd az alábbi lépéseket.

1. Frissítsd a régió letöltött térképét.
2. Hozz létre egy [OpenStreetMap-fiókot](https://www.openstreetmap.org/user/new), ha még nincs. Ezután jelentkezz be az Organic Maps alkalmazásban az OpenStreetMap beállításainál.
3. Válassz ki egy meglévő helyet, és koppints a **Hely szerkesztése** lehetőségre, vagy válaszd a főmenüben a **Hely hozzáadása az OpenStreetMaphez** lehetőséget, és helyezd el pontosan az új helyet.
4. Új helyhez válassz kategóriát. Add meg vagy javítsd ki a nevet, a nyitvatartást, a webhelyet és az egyéb elérhető adatokat. Az **Emelet** mezőbe a földszinthez 0-t, az első pinceszinthez −1-et írj.
5. Mentsd a változtatásaidat. Csatlakozz az internethez, hogy az alkalmazás feltölthesse őket.

Egy privát könyvjelző mentésével nem adsz hozzá nyilvános helyet az OpenStreetMaphez. A beépített szerkesztővel a támogatott érdekes pontokat szerkesztheted. Hely áthelyezéséhez, illetve út, tó vagy épületkörvonal hozzáadásához használj [OpenStreetMap-szerkesztőt](@/faq/editing/advanced-map-editing/index.hu.md). Ha hiányzik a szükséges kategória vagy mező, [írd le a javítást egy megjegyzésben](@/faq/editing/advanced-map-editing/index.hu.md#osm-note).

## Miért nem érhető el a **Hely szerkesztése** lehetőség? {#editing-disabled}

Frissítsd az alkalmazást, majd töltsd le vagy frissítsd a régió térképét. Az elavult térkép megakadályozhatja a szerkesztést. Egyes elemek és mezők még a legújabb térképpel sem szerkeszthetők az Organic Maps alkalmazásban.

Ha hiányzik a **Hely szerkesztése** gomb, attól még működhet az OpenStreetMap-fiókod. Az alkalmazás által nem támogatott módosításokhoz használj [OpenStreetMap-szerkesztőt](@/faq/editing/advanced-map-editing/index.hu.md), vagy [adj hozzá megjegyzést](@/faq/editing/advanced-map-editing/index.hu.md#osm-note).

## Mikor töltődnek fel az offline térképszerkesztések? Mi a teendő, ha a feltöltés sikertelen? {#upload-edits}

Offline állapotban az Organic Maps a készülékedre menti a támogatott szerkesztéseket. A feltöltéshez csatlakozz az internethez, jelentkezz be az OpenStreetMapre, és hagyd nyitva az alkalmazást a feltöltés befejezéséig. A módosításaid sikeres feltöltéskor válnak nyilvánossá.

A függőben lévő szerkesztések és hibák ellenőrzéséhez írd be a keresőmezőbe a `?edits` parancsot. Ha a feltöltés sikertelen, ellenőrizd az internetkapcsolatodat és azt, hogy be vagy-e jelentkezve az OpenStreetMapre, majd [jelentsd a hibaüzenetet](@/faq/app/report-a-bug/index.hu.md). Amíg van el nem küldött szerkesztésed, ne távolítsd el az alkalmazást, és ne töröld az adatait.

A többi felhasználó akkor látja a módosításaidat az Organic Maps alkalmazásban, amikor letölt egy [szerkesztéseidet tartalmazó térképfrissítést](@/faq/map/update-offline-maps/index.hu.md#map-data-date).
