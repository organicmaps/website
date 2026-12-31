---
title: "Hogyan állíthatom be az offline szövegfelolvasást Androidon?"
description: "Válassz szövegfelolvasó motort Androidon, tölts le egy hangot, és próbáld ki offline az Organic Maps alkalmazásban."
updated: "2026-12-31"
slug: "szövegfelolvasó-androidon"
aliases:
  - "/hu/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="osszegzes"></span><span id="instructions"></span><span id="utmutato"></span>Nyisd meg az Android beállításait, és keress rá a **Szövegfelolvasás** kifejezésre. Válassz egy telepített beszédmotort, tölts le egy hangot a nyelvedhez, és játssz le egy mintát. Az Organic Maps alkalmazásban válaszd ki ugyanazt a nyelvet a hangutasításokhoz, és teszteld a hangot. Ha a rendszer beszédmotorjának módosítása után az új hang nem működik, indítsd újra az Organic Maps alkalmazást.

<details id="screenshots">
<summary><span id="kepernyokepek"></span>Példák az Android beállítási képernyőire</summary>

Ezek a képernyőképek a **Kisegítő lehetőségek → Szövegfelolvasó kimenet** menüpontot mutatják egy Android-készüléken. A menük neve és helye az Android verziójától és a gyártótól függ. A beállítást általában úgy találhatod meg a legegyszerűbben, ha rákeresel a **Szövegfelolvasás** kifejezésre.

| Az Android beállításai | Kisegítő lehetőségek |
| --- | --- |
| ![Az Android beállításai kiemelt Kisegítő lehetőségek menüponttal](tts_config_1.png) | ![Kisegítő lehetőségek kiemelt Szövegfelolvasó kimenet menüponttal](tts_config_2.png) |

</details>

## Mely beszédmotorok támogatják a nyelvemet? {#engines}

Az elérhető beszédmotorok és offline nyelvi csomagok készülékenként eltérnek. Kipróbálhatod a Google Speech Services szolgáltatást, a készülék gyártójának motorját vagy egy nyílt forráskódú motort, például az [RHVoice](https://rhvoice.org/) alkalmazást. Az RHVoice a [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) és az [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) áruházból tölthető le. [Nyisd meg az RHVoice alkalmazást, és tölts le egy hangot](https://rhvoice.org/installation/), mielőtt a rendszer beszédmotorjának választod.

Az alábbi táblázatban kereshetsz motorokat a nyelvedhez. Telepítés előtt nézd meg a hangok aktuális listáját, és ellenőrizd, hogy offline is működnek-e. A támogatás készülékenként és verziónként eltérő. Egyes bejegyzések későbbi kiadásra tervezett funkciókat írnak le.

<details>
<summary>Beszédmotorok összehasonlítása nyelv szerint</summary>

{{ <tts_table lang /> }}

</details>

## Hogyan tesztelhetem a hangot offline? {#testing}

<span id="teszteles"></span>Utazás előtt bontsd az internetkapcsolatot. Az Organic Maps alkalmazásban nyisd meg a **Beállítások → Hangutasítások** menüt, és kapcsold be a hangutasításokat. Válassz egy letöltött nyelvet, ellenőrizd a hangerőszabályzó csúszkát, és koppints a **Hangutasítások tesztelése (TTS)** lehetőségre. Ha nincs teszt, vagy nem hallasz semmit, próbálj meg lejátszani egy mintát az Android beállításaiban. Ellenőrizd a letöltött hangot, a média hangerejét és a Bluetooth-kapcsolatot. Ha továbbra sem hallod az utasításokat, vagy a képernyő kikapcsolásakor elhallgatnak, [kövesd a hangutasítások hibaelhárítási lépéseit](@/faq/voice/cant-hear-instructions/index.hu.md).

<details>
<summary>Példa az Organic Maps hangtesztjének képernyőjére</summary>

A képernyőképen a hangutasítások tesztelésére szolgáló gomb látható. A te alkalmazásverziódban másképp nézhet ki.

![Az Organic Maps beállításai a hangutasítások tesztelésére szolgáló gombot kiemelve](tts_test.png)

</details>

## Mi a teendő, ha a Beállítások összeomlik a szövegfelolvasás megnyitásakor LineageOS-en? {#workarounds}

<span id="megoldasok"></span>Egy LineageOS 18.1-et használó felhasználó, akinek csak egy szövegfelolvasó motor volt telepítve a készülékére, [jelezte, hogy a Szövegfelolvasó kimenet megnyitásakor összeomlott a Beállítások alkalmazás](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Ha az RHVoice használatakor ezt tapasztalod, próbáld ki a következőket.

1. Telepíts egy második motort, például az [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/) motort az RHVoice mellé.
2. Nyisd meg újra a **Szövegfelolvasó kimenet** menüpontot, válaszd az eSpeak motort elsődlegesnek, és játssz le egy mintát.
3. Nyisd meg az RHVoice alkalmazást, tölts le és tesztelj egy hangot a nyelvedhez, majd válaszd az RHVoice motort a rendszer elsődleges beszédmotorjának.
4. Próbáld ki újra a beszédet az Android beállításaiban és az Organic Maps alkalmazásban.

Ez a kerülő megoldás néhány felhasználónak segített, de nem old meg minden szövegfelolvasási problémát. Ha a Beállítások alkalmazás továbbra is összeomlik, a LineageOS csapatának küldött hibajelentésben add meg a készülék típusát és a rendszer verzióját. Ha az Android beállításaiban szól a minta, de az Organic Maps néma marad, [ellenőrizd a hangutasítások beállításait](@/faq/voice/cant-hear-instructions/index.hu.md).
