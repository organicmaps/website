---
title: "Karácsonyi frissítés – poligonok kezelése, burkolatlan utak elkerülése gyalog és nyomvonalak követése az Android Auto használatával"
date: 2026-12-25
slug: "christmas-update-saved-areas-walking-options-track-navigation-android-auto"
taxonomies:
  news: ["Releases"]
extra:
  media_alt:
    "01-warsaw-areas.webp": "Varsói könyvjelzőlista Androidon színes poligonokkal, mindegyik mellett egy szem ikonnal"
    "02-walking-options.webp": "Androidon a gyalogos beállításoknál be van kapcsolva a burkolatlan utak elkerülése a kompok, lépcsők és nehéz ösvények beállításai felett"
    "03-search-suggestions.webp": "Az iPhone-on nagy betűméretnél a „Ca” keresési javaslatai Kanada és Kambodzsa találataihoz igazodnak"
    "04-iphone-duo-search.webp": "A szétnyitott iPhone Duo kijelzőjén a Cupertino keresési találatai a térkép bal oldalán láthatók"
    "05-iphone-duo-place-details.webp": "Az iPhone Duo kijelzőjén az Apple Executive Briefing Center adatai és az útvonaltervező gombok az Infinite Loop térképe mellett láthatók"
---

## Karácsonyi kiadás 2026

Boldog karácsonyt és sikerekben gazdag új évet kívánunk! Ez a verzió támogatja az iPhone DUO készüléket, és új lehetőségeket kínál a mentett poligonok kezelésére. Gyalogosan elkerülheted a burkolatlan utakat, az Android Auto segítségével pedig nyomvonalakat követhetsz. Számos hibát javítottunk, és a fordításokat is pontosítottuk. [Töltsd le vagy frissítsd az Organic Maps alkalmazást](https://get.omaps.org), és próbáld ki az újdonságokat a következő utadon!

Ui. Az Apple még ellenőrzi az iOS-frissítést, így néhány napba telhet, mire megjelenik az App Store kínálatában.

### Nyomvonalak, könyvjelzők és poligonok

- Új! Koppints egy importált poligonra a könyvjelzőlistában, hogy lásd a térképen. Átnevezheted, átszínezheted, elrejtheted, áthelyezheted másik listára vagy törölheted _(Mikhail Listratsenka, Kiryl Kaveryn)_
- Rendezd a mentett poligonokat név vagy dátum szerint. A rendezett listák akkor is frissülnek, ha átnevezel egy könyvjelzőt, nyomvonalat vagy poligont _(Mikhail Listratsenka)_
- Ha navigáció közben mented a rögzített nyomvonalat, a térkép továbbra is követi az útvonalat, és az utasítások láthatók maradnak _(Mikhail Listratsenka)_
- Kijavítottuk a Google Earth Pro és más alkalmazások KML-fájljainak importálási hibáit. A listák üresen jelenhettek meg, eltűnhettek könyvjelzők, és elveszhettek a nyomvonalak színére vagy vonalvastagságára vonatkozó adatok _(Viktor Govako)_
- Kijavítottunk egy hibát, amely miatt az alkalmazás újraindítása után az importált könyvjelzőlisták eltűnhettek _(Viktor Govako)_

### Útvonaltervezés és navigáció

- Új! A gyalogos útvonalak már a kavicsos ösvényeket és más burkolatlan utakat is elkerülhetik. A **Burkolatlan utak elkerülése** beállítást külön kapcsolhatod be gyalogláshoz, kerékpározáshoz és autózáshoz _(Alexander Borsuk)_
- Kijavítottuk a zsákutcák és a megszakadó utak közelében előforduló útvonaltervezési hibákat és hosszú kerülőket _(Viktor Govako)_

### Térképek, keresés és fordítások

- OSM-adatok 2026. december 22-én
- Javítottuk a szabad tárhely ellenőrzését a térképek frissítésekor és a letöltések újrapróbálásakor _(Alexander Borsuk)_
- Kijavítottuk a hibát, amely miatt a „&” jelet vagy idézőjelet tartalmazó megjegyzéseket nem lehetett menteni az OpenStreetMap módosításcsomagjaihoz _(Leonard Schwier)_
- Keress hegyi menedékházakat és esőbeállókat szerbül, cirill vagy latin betűkkel. A **Nyomvonal megjelenítése** és a **Nyomvonal elrejtése** parancs már szerbül is elérhető _(ssarajo14-hue, Alexander Borsuk)_
- Javított fehérorosz fordítások a térképekhez, nyitvatartási időkhöz és kerékpározáshoz _(Dmitry Gribenchuk)_
- Keress óvóhelyeket a térképen _(Mikhail Listratsenka, Viktor Govako)_
- Frissített ukrán fordítások _(Nnifria)_

### Csak iOS

- Új! Az iPhone DUO támogatása _(Kiryl Kaveryn)_
- A hangos navigáció automatikusan folytatódik, miután hozzáadsz vagy törölsz egy köztes megállót _(Alexander Borsuk)_
- Húzd végig az ujjad a magassági profilon, és válaszd ki, hol szeretnél csatlakozni a nyomvonalhoz. A kiemelt szakasz és az iránynyíl követi az ujjad _(Kiryl Kaveryn)_
- Megszüntettük az alkalmazás összeomlását és a hirtelen ugrásokat, amelyek a nagyított magassági profil húzásakor jelentkeztek, ha közben megváltozott a képernyő elrendezése _(Alexander Borsuk)_
- Eltávolítottuk a figyelmeztetést, amely akkor jelent meg, amikor nyomvonal rögzítése közben visszatértél az alkalmazásba _(Kiryl Kaveryn)_
- Ha nyomvonal rögzítése közben a **Törlés** gombra koppintasz, a megerősítő ablakban választhatod a **Rögzítés folytatása** lehetőséget _(Kiryl Kaveryn)_
- A nagyítás és a helymeghatározás gombjai már nem takarják el az iránytűt vagy a nyomvonal rögzítésére szolgáló gombot _(Kiryl Kaveryn)_
- Az iPaden a keresési eredmények és a hely adatai egymás mellett jelennek meg, ha az ablak elég széles _(Kiryl Kaveryn)_
- A keresési javaslatokra könnyebb rákoppintani, és nagyobb betűméret esetén is igazodnak az alattuk megjelenő találatokhoz _(Kiryl Kaveryn)_
- Ha egy térkép letöltése sikertelen, az érintett régióról csak egy figyelmeztetés jelenik meg _(Viktor Govako)_
- Ha a térképek listájában az **Újra** gombra koppintasz, az alkalmazás szükség esetén kéri a mobiladat-használat engedélyezését _(Viktor Govako)_

### Csak Android

- Új! Koppints egy gyalogos vagy kerékpáros útvonalra a térképen, majd a követéséhez a **Navigáció** gombra _(Mikhail Listratsenka)_
- Új! Kövess nyomvonalat autós módban az **Android Auto** segítségével _(Mikhail Listratsenka)_
- A navigációs menüből indíthatod a nyomvonal rögzítését. A piros rögzítésgombra koppintva láthatod, hol tartasz _(Mikhail Listratsenka)_
- Ha a **Navigáció** gomb megérintése után elforgatod a képernyőt, az **Indítás** gomb látható marad. Fekvő módban a térképletöltés gombja elfér az útvonaltervező mellett _(Alexander Borsuk)_
- Javítottuk a navigáció indításakor fellépő összeomlást. Ha az indítás sikertelen, az útvonal megmarad az újabb próbálkozáshoz _(Alexander Borsuk, Mikhail Listratsenka)_
- Az útvonaltervezőbe visszatérve helyreállnak a kezelőszervek és a **Képernyő bekapcsolva tartása** beállításod _(Mikhail Listratsenka)_
- A hely adatainak bezárásakor újra látod a találatokat, akkor is, ha a keresőpanel felcsúszása közben nyitottad meg az adatokat _(Mikhail Listratsenka)_
- Táblagépen a térkép gombjai már nincsenek útban _(Mikhail Listratsenka)_
- Más térképrétegek váltásakor már nem jelenik meg a szintvonalak megtekintéséhez szükséges nagyításra figyelmeztető üzenet _(Aryan Singh)_
- Sötét módban kisimítottuk az **Indítás** gomb széleit _(Prakamy Awasthi)_
- Az **Android Auto** használatakor a **Folytatás a hordozható eszközön** gombra koppintva már helyesen nyílnak meg a térképhivatkozások és a megosztott nyomvonalak

### Csak asztali gépen

- Linuxon az alkalmazás közvetlenül a GeoClue szolgáltatást használja. A támogatott Flatpak-rendszereken az asztali környezet engedélykérő ablakában engedélyezheted a helyadatok elérését _(Vladislav Shadiuk)_
- Javítottuk a helynevek mentését az OpenStreetMap szerkesztőjében _(Helge Titlestad)_

---

Csatlakozz a [bétateszthez](https://beta.omaps.app), és írd meg, hogyan működnek az új funkciók az útvonalaidon!

Köszönjük, hogy használod és [támogatod](@/contribute/index.hu.md) az Organic Maps alkalmazást! Minden karácsonyi ajándék, amit [nekünk adsz](@/donate/index.hu.md), segít, hogy az Organic Maps mindenki számára ingyenes és nyílt forráskódú maradjon.

Az Organic Maps csapata 🎄🎁🎅

{{ <references lang /> }}
