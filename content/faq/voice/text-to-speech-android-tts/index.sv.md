---
title: "Hur ställer jag in text-till-tal för användning offline på Android?"
description: "Välj en text-till-tal-motor på Android, ladda ner en röst och testa den offline i Organic Maps."
updated: "2026-12-31"
slug: "text-till-tal-på-android"
aliases:
  - "/sv/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="sammanfattning"></span><span id="instructions"></span><span id="instruktioner"></span>Öppna Android-inställningarna och sök efter **Text-till-tal**. Välj en installerad talmotor, ladda ner en röst för ditt språk och spela upp ett röstprov. I Organic Maps, välj samma språk för röstanvisningar och testa rösten. Om den nya rösten inte fungerar efter att du har bytt systemmotor, starta om Organic Maps.

<details id="screenshots">
<summary><span id="skarmdumpar"></span>Exempel på inställningsskärmar i Android</summary>

Dessa skärmdumpar visar **Tillgänglighet → Text-till-tal-utdata** på en Android-enhet. Menynamn och platser varierar beroende på Android-version och tillverkare. Det enklaste sättet att hitta inställningen är vanligtvis att söka efter **Text-till-tal**.

| Android-inställningar | Tillgänglighetsinställningar |
| --- | --- |
| ![Android-inställningar med tillgänglighet markerad](tts_config_1.png) | ![Tillgänglighetsinställningar med text-till-tal-utgång markerad](tts_config_2.png) |

</details>

## Vilka talmotorer stöder mitt språk? {#engines}

Tillgängliga talmotorer och offlinespråkpaket varierar beroende på enhet. Du kan prova Google Speech Services, din enhetstillverkares motor eller en talmotor med öppen källkod som [RHVoice](https://rhvoice.org/). RHVoice är tillgängligt från [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) och [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Öppna RHVoice och ladda ner en röst](https://rhvoice.org/installation/) innan du väljer RHVoice som systemmotor.

Använd tabellen nedan för att hitta motorer för ditt språk. Innan du installerar en, kontrollera dess nuvarande lista över röster och om de fungerar offline. Supporten varierar beroende på enhet och version. Vissa poster beskriver funktioner som planeras för en framtida utgåva.

<details>
<summary>Jämför talmotorer efter språk</summary>

{{ <tts_table lang /> }}

</details>

## Hur testar jag rösten offline? {#testing}

<span id="testning"></span>Koppla från internet innan din resa. I Organic Maps, öppna **Inställningar → Röstinstruktioner** och aktivera röstinstruktioner. Välj ett språk du har laddat ner, kontrollera volymreglaget och tryck på **Testa röstinstruktioner (TTS, text-till-tal)**. Om testet saknas eller om du inte hör något, försök spela upp ett röstprov i Android-inställningarna. Kontrollera den nedladdade rösten, mediavolymen och Bluetooth-anslutningen. Om du fortfarande inte kan höra vägbeskrivningar eller om de stannar när skärmen är avstängd, [felsöker du röstanvisningar](@/faq/voice/cant-hear-instructions/index.sv.md).

<details>
<summary>Exempel på skärmen för att testa rösten i Organic Maps</summary>

Skärmdumpen visar knappen för att testa röstanvisningar. Det kan se annorlunda ut i din version av appen.

![Inställningarna i Organic Maps med knappen för att testa röstanvisningar markerad](tts_test.png)

</details>

## Vad händer om Inställningar kraschar när jag öppnar Text-till-tal på LineageOS? {#workarounds}

<span id="losningar"></span>En LineageOS 18.1-användare med bara en text-till-tal-motor installerad [rapporterade att Inställningar kraschade när användaren öppnade text-till-tal-utdata](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Om detta händer med RHVoice, prova följande steg.

1. Installera en andra motor, till exempel [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), bredvid RHVoice.
2. Öppna **Text-till-tal-utdata** igen, välj eSpeak som önskad motor och spela upp ett röstprov.
3. Öppna RHVoice, ladda ner och testa en röst för ditt språk och välj sedan RHVoice som den föredragna systemmotorn.
4. Testa tal i Android-inställningarna och Organic Maps igen.

Den här lösningen har hjälpt vissa användare, men den löser inte alla text-till-tal-problem. Om inställningarna fortfarande kraschar, inkludera din enhetsmodell och systemversion när du rapporterar problemet till LineageOS. Om röstprovet spelas upp i Android-inställningarna men Organic Maps förblir tyst, [kontrollera inställningarna för röstvägledning](@/faq/voice/cant-hear-instructions/index.sv.md).
