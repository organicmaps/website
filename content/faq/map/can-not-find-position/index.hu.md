---
title: "Miért nem látszik vagy miért pontatlan a helyzetem az Organic Maps alkalmazásban?"
description: "Tudd meg, mit ellenőrizz, ha az Organic Maps nem találja a GPS-helyzetedet, vagy pontatlanul jelzi, és mit jelent a kör és a nyíl a térképen."
updated: "2026-12-31"
slug: "az-alkalmazás-nem-találja-a-pozíciómat-a-térképen"
aliases:
  - "/hu/faq/map/can-not-find-position/"
taxonomies:
  faq: ["helyzet-és-iránytű"]
extra:
  order: 10
---

Kapcsold be a helymeghatározási szolgáltatásokat a készülékeden, és engedélyezd az Organic Maps számára a pontos helyzeted használatát. Menj ki a szabadba olyan helyre, ahonnan jól látod az eget, és várd meg, amíg a készülék műholdjelet fog. Az épületek és a terep akadályozhatják a vételt. Az internetkapcsolat gyorsíthatja a helymeghatározást, de a GPS mobiladat-kapcsolat nélkül is működik.

Ellenőrizd, hogy a készülékeden másik térképalkalmazásban is jelentkezik-e a probléma. Egyes táblagépekben nincs műholdvevő, ezért nézd meg a készüléked műszaki adatait. Tudd meg, [mit jelent a helyzeted körüli kör és a nyíl](@/faq/map/can-not-find-position/index.hu.md#accuracy-circle).

## Helymeghatározási beállítások Androidon {#android-location-settings}

A készülék alkalmazásengedélyei között engedélyezd az Organic Maps számára a helyadatok használatát, és kapcsold be a **Pontos helymeghatározás** funkciót, ha elérhető. Android 12 vagy újabb verzió esetén a pontossági beállításokat általában a **Beállítások → Hely → Helyszolgáltatások → Helymeghatározás pontossága** menüben találod. Android 9–11 esetén nézd meg a **Hely → Speciális → Helymeghatározás pontossága** menüpontot. Régebbi verziókon a **Helymeghatározási mód** alatt keresd a **Nagy pontosság** lehetőséget. A menük neve gyártónként változhat.

Ha a helyzeted már nem frissül, először frissítsd az Organic Maps alkalmazást. A 2026. decemberi kiadás javította a GPS-helymeghatározás helyreállítását, ha a Google helyszolgáltatása nem válaszol. Ha a probléma továbbra is fennáll, nyisd meg a **Beállítások → Adatvédelem** menüt az alkalmazásban. Ha a **Google Play helymeghatározási szolgáltatások** be vannak kapcsolva, próbáld meg kikapcsolni őket. Kapcsold vissza őket, ha romlik a pontosság. Az F-Droid verziójában ez a beállítás alapból ki van kapcsolva, és akkor is megjelenhet, ha a készülékeden nincs kompatibilis szolgáltatás.

Ha a probléma csak kikapcsolt képernyőnél jelentkezik, ellenőrizd a [háttérben történő rögzítés és a helymeghatározás korlátozásait](@/faq/bookmarks/android-track-recording/index.hu.md). Ha nyitott alkalmazás mellett is előfordul, [jelentsd a problémát](@/faq/app/report-a-bug/index.hu.md), és írd meg a készülék típusát, a beállításaidat és a tapasztalataidat.

## Helymeghatározási beállítások iPhone-on és iPaden {#iphone-and-ipad-location-settings}

Nyisd meg a **Beállítások → Adatvédelem és biztonság → Helymeghatározás → Organic Maps** menüpontot. Engedélyezd a hozzáférést a helyadatokhoz, és kapcsold be a **Pontos helyzet** funkciót. Csak a Wi-Fi + Cellular iPad modellekben van beépített GPS.

## Mit jelent a helyzetemet körülvevő kör? Miért látok pontot nyíl helyett? {#accuracy-circle}

A kör azt mutatja, milyen pontosan tudja megbecsülni a készüléked a helyzetedet. A nagyobb kör kisebb pontosságot jelent. A tényleges helyzeted akár a körön kívülre is eshet.

A nyíl nélküli pont azt jelentheti, hogy a készülék ismeri a helyzetét, de nem tudja megállapítani, merre néz. A pont önmagában nem jelenti azt, hogy pontatlan a helymeghatározás. Egyes készülékekben, például bizonyos táblagépekben nincs iránytű.

Ha a helyzeted pontos, de a nyíl rossz irányba mutat, nézd meg az [iránytű hibaelhárításáról szóló útmutatót](@/faq/location/compass-and-orientation/index.hu.md).
