---
title: "Sut mae gosod testun-i-lais all-lein ar Android?"
description: "Dewisa beiriant testun-i-lais ar Android, lawrlwytha lais a phrofa ef all-lein yn Organic Maps."
updated: "2026-12-31"
slug: "testun-i-leferydd-ar-android"
aliases:
  - "/cy/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="crynodeb"></span><span id="instructions"></span><span id="cyfarwyddiadau"></span>Agora osodiadau Android a chwilia am **Testun-i-lais**. Dewisa beiriant llais sydd wedi’i osod, lawrlwytha lais ar gyfer dy iaith a chwarae sampl. Yn Organic Maps, dewisa’r un iaith ar gyfer y cyfarwyddiadau llais a phrofa’r llais. Os nad yw’r llais newydd yn gweithio ar ôl newid peiriant y system, ailgychwynna Organic Maps.

<details id="screenshots">
<summary><span id="sgrinluniau"></span>Enghreifftiau o sgriniau gosodiadau Android</summary>

Mae’r sgrinluniau hyn yn dangos **Hygyrchedd → Allbwn testun-i-lais** ar un ddyfais Android. Mae enwau a lleoliadau’r dewislenni’n amrywio yn ôl fersiwn Android a’r gwneuthurwr. Fel arfer, y ffordd hawsaf o ddod o hyd i’r gosodiad yw chwilio am **Testun-i-lais**.

| Gosodiadau Android | Gosodiadau hygyrchedd |
| --- | --- |
| ![Gosodiadau Android gyda Hygyrchedd wedi’i amlygu](tts_config_1.png) | ![Gosodiadau hygyrchedd gydag Allbwn testun-i-lais wedi’i amlygu](tts_config_2.png) |

</details>

## Pa beiriannau llais sy’n cefnogi fy iaith? {#engines}

Mae’r peiriannau llais a’r pecynnau iaith all-lein sydd ar gael yn amrywio yn ôl y ddyfais. Gelli di roi cynnig ar Google Speech Services, peiriant gwneuthurwr dy ddyfais neu beiriant cod agored fel [RHVoice](https://rhvoice.org/). Mae RHVoice ar gael o [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) ac [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Agora RHVoice a lawrlwytha lais](https://rhvoice.org/installation/) cyn ei ddewis fel peiriant y system.

Defnyddia’r tabl isod i ddod o hyd i beiriannau ar gyfer dy iaith. Cyn gosod un, gwiria ei restr gyfredol o leisiau ac a ydyn nhw’n gweithio all-lein. Mae’r gefnogaeth yn amrywio yn ôl y ddyfais a’r fersiwn. Mae rhai cofnodion yn disgrifio nodweddion sydd ar y gweill ar gyfer datganiad yn y dyfodol.

<details>
<summary>Cymharu peiriannau llais yn ôl iaith</summary>

{{ <tts_table lang /> }}

</details>

## Sut mae profi’r llais all-lein? {#testing}

<span id="profi"></span>Cyn dy daith, datgysyllta o’r rhyngrwyd. Yn Organic Maps, agora **Gosodiadau → Cyfarwyddiadau llais** a thro’r cyfarwyddiadau llais ymlaen. Dewisa iaith rwyt ti wedi’i lawrlwytho, gwiria’r llithrydd sain a thapia **Profi cyfarwyddiadau llais (TTS, testun-i-leferydd)**. Os yw’r prawf ar goll neu os nad wyt ti’n clywed dim, rho gynnig ar chwarae sampl yng ngosodiadau Android. Gwiria’r llais wedi’i lawrlwytho, lefel sain y cyfryngau a’r cysylltiad Bluetooth. Os nad wyt ti’n clywed y cyfarwyddiadau o hyd neu os ydyn nhw’n stopio pan fydd y sgrin i ffwrdd, [dilyna’r camau i ddatrys problemau cyfarwyddiadau llais](@/faq/voice/cant-hear-instructions/index.cy.md).

<details>
<summary>Enghraifft o sgrin profi llais Organic Maps</summary>

Mae’r sgrinlun yn dangos y botwm ar gyfer profi cyfarwyddiadau llais. Gall edrych yn wahanol yn dy fersiwn di o’r ap.

![Gosodiadau Organic Maps gyda Profi cyfarwyddiadau llais wedi’i amlygu](tts_test.png)

</details>

## Beth os yw Gosodiadau’n chwalu pan fydda i’n agor Testun-i-lais ar LineageOS? {#workarounds}

Dywedodd defnyddiwr LineageOS 18.1 a oedd ag un peiriant testun-i-lais yn unig wedi’i osod [fod Gosodiadau wedi chwalu wrth agor Allbwn testun-i-lais](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Os bydd hyn yn digwydd gyda RHVoice, rho gynnig ar y camau canlynol.

1. Gosoda ail beiriant, fel [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), ochr yn ochr â RHVoice.
2. Agora **Allbwn testun-i-lais** eto, dewisa eSpeak fel y peiriant a ffefrir a chwarae sampl.
3. Agora RHVoice, lawrlwytha a phrofa lais ar gyfer dy iaith, yna dewisa RHVoice fel y peiriant a ffefrir gan y system.
4. Profa’r lleferydd yng ngosodiadau Android ac yn Organic Maps eto.

Mae’r ateb dros dro hwn wedi helpu rhai defnyddwyr, ond ni fydd yn datrys pob problem testun-i-lais. Os yw Gosodiadau’n dal i chwalu, noda fodel dy ddyfais a fersiwn y system wrth adrodd am y broblem i LineageOS. Os yw’r sampl yn chwarae yng ngosodiadau Android ond bod Organic Maps yn aros yn dawel, [gwiria’r gosodiadau cyfarwyddiadau llais](@/faq/voice/cant-hear-instructions/index.cy.md).
