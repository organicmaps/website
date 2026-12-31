---
title: "Hoe stel ek vanlyn teks-na-spraak op Android op?"
description: "Kies ’n teks-na-spraak-enjin op Android, laai ’n stem af en toets dit vanlyn in Organic Maps."
updated: "2026-12-31"
slug: "teks-na-spraak-op-android"
aliases:
  - "/af/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="opsomming"></span><span id="instructions"></span><span id="instruksies"></span>Maak Android se instellings oop en soek na **Teks-na-spraak**. Kies ’n geïnstalleerde spraakenjin, laai ’n stem vir jou taal af en speel ’n voorbeeld. Kies dieselfde taal vir stemaanwysings in Organic Maps en toets die stem. As die nuwe stem nie werk nadat jy die stelselenjin verander het nie, herbegin Organic Maps.

<details id="screenshots">
<summary><span id="skermkiekies"></span>Voorbeelde van Android se instellingskerms</summary>

Hierdie skermgrepe wys **Toeganklikheid → Teks-na-spraak-uitvoer** op een Android-toestel. Die name en ligging van kieslyste verskil volgens die Android-weergawe en die vervaardiger. Die maklikste manier om die instelling te kry, is gewoonlik om na **Teks-na-spraak** te soek.

| Android-instellings | Toeganklikheidsinstellings |
| --- | --- |
| ![Android-instellings met Toeganklikheid uitgelig](tts_config_1.png) | ![Toeganklikheidsinstellings met Teks-na-spraak-uitvoer uitgelig](tts_config_2.png) |

</details>

## Watter spraakenjins ondersteun my taal? {#engines}

Die beskikbare spraakenjins en vanlyn taalpakkette verskil per toestel. Probeer Google Speech Services, jou toestelvervaardiger se enjin of ’n oopbronenjin soos [RHVoice](https://rhvoice.org/). RHVoice is beskikbaar op [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) en [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Maak RHVoice oop en laai ’n stem af](https://rhvoice.org/installation/) voordat jy dit as die stelselenjin kies.

Gebruik die tabel hieronder om enjins vir jou taal te vind. Gaan voor installasie die enjin se huidige lys stemme na en kyk of hulle vanlyn werk. Ondersteuning verskil per toestel en weergawe. Sommige inskrywings beskryf funksies wat vir ’n toekomstige vrystelling beplan word.

<details>
<summary>Vergelyk spraakenjins volgens taal</summary>

{{ <tts_table lang /> }}

</details>

## Hoe toets ek die stem vanlyn? {#testing}

<span id="toets"></span>Ontkoppel voor jou reis van die internet. Maak **Instellings → Steminstruksies** in Organic Maps oop en skakel stemaanwysings aan. Kies ’n taal wat jy afgelaai het, gaan die volumeskuifbalk na en tik op **Toets Stemmingsaanwysings (TTS, Teks-na-spraak)**. As die toets ontbreek of jy niks hoor nie, probeer ’n voorbeeld in Android se instellings speel. Gaan die afgelaaide stem, mediavolume en Bluetooth-verbinding na. As jy die aanwysings steeds nie kan hoor nie of die aanwysings ophou wanneer die skerm af is, [volg die stappe om probleme met stemaanwysings op te los](@/faq/voice/cant-hear-instructions/index.af.md).

<details>
<summary>Voorbeeld van die stemtoetsskerm in Organic Maps</summary>

Die skermgreep wys die knoppie waarmee jy stemaanwysings toets. Dit kan in jou weergawe van die toepassing anders lyk.

![Organic Maps-instellings met Toets stemaanwysings uitgelig](tts_test.png)

</details>

## Wat as Instellings ineenstort wanneer ek Teks-na-spraak op LineageOS oopmaak? {#workarounds}

<span id="oplossings"></span>’n Gebruiker van LineageOS 18.1 met net een geïnstalleerde teks-na-spraak-enjin [het aangemeld dat Instellings ineengestort het toe dié gebruiker Teks-na-spraak-uitvoer oopgemaak het](https://gitlab.com/LineageOS/issues/android/-/issues/3678). As dit met RHVoice gebeur, probeer die volgende stappe.

1. Installeer ’n tweede enjin soos [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/) naas RHVoice.
2. Maak **Teks-na-spraak-uitvoer** weer oop, kies eSpeak as die voorkeurenjin en speel ’n voorbeeld.
3. Maak RHVoice oop, laai ’n stem vir jou taal af en toets dit. Kies dan RHVoice as die voorkeurenjin vir die stelsel.
4. Toets die spraak weer in Android se instellings en in Organic Maps.

Dié tydelike oplossing het sommige gebruikers gehelp, maar dit sal nie elke teks-na-spraak-probleem oplos nie. As Instellings steeds ineenstort, gee jou toestelmodel en stelselweergawe wanneer jy die probleem by LineageOS aanmeld. As die voorbeeld in Android se instellings speel maar Organic Maps stil bly, [gaan die instellings vir stemaanwysings na](@/faq/voice/cant-hear-instructions/index.af.md).
