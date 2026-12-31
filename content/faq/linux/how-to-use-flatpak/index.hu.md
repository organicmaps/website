---
title: "Hogyan telepíthetem és használhatom az Organic Maps alkalmazást Linuxon a Flatpak segítségével?"
description: "Telepítsd az Organic Maps alkalmazást Linuxon a Flatpak segítségével, tölts le offline térképeket, tervezz útvonalakat és kezeld a könyvjelzőidet az asztali vezérlőkkel."
updated: "2026-12-31"
slug: "hogyan-használhatom-az-alkalmazás-flatpak-verzióját"
aliases:
  - "/hu/faq/linux/how-to-use-flatpak/"
taxonomies:
  faq: ["linux"]
extra:
  order: 10
---

A Flatpak és a Flathub beállítása után futtasd a `flatpak install flathub app.organicmaps.desktop` parancsot. Indítsd el az Organic Maps alkalmazást az alkalmazások menüjéből.

Nagyíts az egérgörgővel vagy az eszköztárral, és töltsd le minden szükséges régió térképét. Az eszköztár **Térképek letöltése** gombjára is kattinthatsz. A letöltött térképek offline is működnek.

Vidd az egérmutatót egy gomb fölé, hogy lásd, mire való. Az újabb Linux-verziók a GeoClue segítségével határozzák meg a helyzetedet. Ha az asztali környezeted támogatja ezt a funkciót, és szeretnéd látni a helyzetedet a térképen, kérésre engedélyezd a hozzáférést a helyadataidhoz.

Útvonal előnézetéhez válaszd a **Kiindulás** lehetőséget az útvonalpontok menüjéből, majd a Shift billentyűt lenyomva tartva kattints a bal egérgombbal a kezdőpontra a térképen. Válaszd az **Célállomás** lehetőséget (a képernyőképen „Finish point”), majd a Shift billentyűt lenyomva tartva kattints a végpontra. Ha az aktuális helyzetedből szeretnél navigálni, kezdj üres útvonallal, és csak az úti célt állítsd be. Ha az alkalmazás már ismeri a helyzetedet, és az útvonal elkészült, kattints az **Útvonal követése** gombra.

![Az útvonalpontok menüje a kezdőponttal, a köztes ponttal és a végponttal](nav_points.png)

Az útvonal és a pontjai eltávolításához kattints az **Útvonal törlése** gombra.

![Útvonal törlése gomb az eszköztáron](clear_route.png)

Hely kereséséhez kattints a nagyítóra, és írj be egy nevet vagy címet.

Könyvjelző mentéséhez tartsd lenyomva az Alt billentyűt, és kattints a jobb egérgombbal egy helyre. A könyvjelzők és nyomvonalak megtekintéséhez kattints az eszköztár csillagára.

![Csillag gomb a könyvjelzők és nyomvonalak megjelenítéséhez](view_bookmarks.png)

Az asztali alkalmazás még bétaverzió. Vezérlői és funkciói eltérnek a mobilalkalmazásokétól. Örömmel fogadjuk a segítségedet a Linux-felület fejlesztéséhez.
