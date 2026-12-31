---
title: "Kaip Android įrenginyje nustatyti kalbos sintezę be interneto ryšio?"
description: "Android įrenginyje pasirinkite kalbos sintezės variklį, atsisiųskite balsą ir be interneto ryšio išbandykite jį programoje Organic Maps."
updated: "2026-12-31"
slug: "teksto-į-kalbą-funkcija-android"
aliases:
  - "/lt/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="santrauka"></span><span id="instructions"></span><span id="instrukcijos"></span>Atidarykite Android nustatymus ir ieškokite **Kalbos sintezė**. Pasirinkite įdiegtą kalbos sintezės (TTS) variklį, atsisiųskite savo kalbos balsą ir paleiskite pavyzdį. Programoje Organic Maps pasirinkite tą pačią nurodymų balsu kalbą ir išbandykite balsą. Jei pakeitus sistemos variklį naujas balsas neveikia, iš naujo paleiskite Organic Maps.

<details id="screenshots">
<summary><span id="ekrano-nuotraukos"></span>Android nustatymų ekranų pavyzdys</summary>

Šios ekrano kopijos rodo **Prieinamumas → Kalbos sintezės išvestis** viename Android įrenginyje. Meniu pavadinimai ir vietos skiriasi priklausomai nuo Android versijos ir gamintojo. Lengviausias būdas rasti nustatymą paprastai yra ieškoti **Kalbos sintezė**.

| Android nustatymai | Prieinamumo nustatymai |
| --- | --- |
| ![Android nustatymai su paryškintu pritaikymu neįgaliesiems](tts_config_1.png) | ![Pritaikymo neįgaliesiems nustatymai su paryškinta kalbos sintezės išvestimi](tts_config_2.png) |

</details>

## Kurie kalbos sintezės varikliai palaiko mano kalbą? {#engines}

Galimi kalbos sintezės varikliai ir kalbų paketai neprisijungus priklauso nuo įrenginio. Galite išbandyti Google kalbos paslaugas, įrenginio gamintojo variklį arba atvirojo kodo variklį, pvz., [RHVoice](https://rhvoice.org/). RHVoice pasiekiama iš [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) ir [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Atidarykite RHVoice ir atsisiųskite balsą](https://rhvoice.org/installation/) prieš pasirinkdami jį kaip sistemos variklį.

Norėdami rasti savo kalbai skirtus variklius, naudokite toliau pateiktą lentelę. Prieš įdiegdami patikrinkite dabartinį balsų sąrašą ir ar jie veikia neprisijungę. Palaikymas skiriasi priklausomai nuo įrenginio ir versijos. Kai kuriuose įrašuose aprašomos funkcijos, kurias planuojama išleisti ateityje.

<details>
<summary>Palyginkite kalbos sintezės variklius pagal kalbą</summary>

{{ <tts_table lang /> }}

</details>

## Kaip patikrinti balsą neprisijungus? {#testing}

<span id="testavimas"></span>Prieš kelionę atsijunkite nuo interneto. Programoje Organic Maps atidarykite **Nustatymai → Balso instrukcijos** ir įjunkite nurodymus balsu. Pasirinkite atsisiųstą kalbą, patikrinkite garsumo slankiklį ir palieskite **Išbandyti balso instrukcijas (kalbos sintezę)**. Jei nėra bandymo parinkties arba nieko negirdite, pabandykite paleisti pavyzdį Android nustatymuose. Patikrinkite atsisiųstą balsą, medijos garsumą ir Bluetooth ryšį. Jei vis tiek negirdite nurodymų arba jie nutyla, kai ekranas išjungtas, [šalinkite nurodymų balsu triktis](@/faq/voice/cant-hear-instructions/index.lt.md).

<details>
<summary>Organic Maps balso bandymo ekrano pavyzdys</summary>

Ekrano kopijoje rodomas nurodymų balsu testavimo mygtukas. Tai gali atrodyti kitaip jūsų programos versijoje.

![Organic Maps nustatymai su paryškintu nurodymų balsu bandymo mygtuku](tts_test.png)

</details>

## Ką daryti, jei nustatymai užstringa, kai sistemoje LineageOS atidarau kalbos sintezės funkciją? {#workarounds}

<span id="sprendimai"></span>LineageOS 18.1 versijos naudotojas, įdiegęs tik vieną kalbos sintezės variklį, [pranešė, kad nustatymai užstrigo atidarius kalbos sintezės išvestį](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Jei taip nutinka su RHVoice, pabandykite atlikti šiuos veiksmus.

1. Įdiekite antrąjį variklį, pvz., [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), šalia RHVoice.
2. Iš naujo atidarykite **Kalbos sintezės išvestį**, pasirinkite eSpeak kaip pageidaujamą variklį ir paleiskite pavyzdį.
3. Atidarykite RHVoice, atsisiųskite ir patikrinkite savo kalbos balsą, tada pasirinkite RHVoice kaip pageidaujamą sistemos variklį.
4. Dar kartą išbandykite balsą Android nustatymuose ir programoje Organic Maps.

Šis sprendimas padėjo kai kuriems vartotojams, tačiau jis neišspręs visų kalbos sintezės problemų. Jei nustatymai vis tiek stringa, nurodykite įrenginio modelį ir sistemos versiją, kai pranešate apie problemą LineageOS kūrėjams. Jei pavyzdys leidžiamas Android nustatymuose, bet Organic Maps tyli, [patikrinkite nurodymų balsu nustatymus](@/faq/voice/cant-hear-instructions/index.lt.md).
