---
title: "Hoe stel ik offline tekst-naar-spraak in op Android?"
description: "Kies een tekst-naar-spraak-engine op Android, download een stem en test deze offline in Organic Maps."
updated: "2026-12-31"
slug: "tekst-naar-spraak-op-android"
aliases:
  - "/nl/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="samenvatting"></span><span id="instructions"></span><span id="instructies"></span>Open de Android-instellingen en zoek naar **Tekst-naar-spraak**. Kies een geïnstalleerde spraakengine, download een stem voor je taal en speel een voorbeeld af. Selecteer in Organic Maps dezelfde taal voor gesproken aanwijzingen en test de stem. Als de nieuwe stem niet werkt nadat je de systeemengine hebt gewijzigd, start je Organic Maps opnieuw op.

<details id="screenshots">
<summary><span id="schermafbeeldingen"></span>Voorbeelden van Android-instellingen</summary>

Deze schermafbeeldingen tonen **Toegankelijkheid → Tekst-naar-spraakuitvoer** op één Android-apparaat. Menunamen en locaties variëren per Android-versie en fabrikant. De eenvoudigste manier om de instelling te vinden is door te zoeken naar **Tekst-naar-spraak**.

| Android-instellingen | Toegankelijkheidsinstellingen |
| --- | --- |
| ![Android-instellingen met Toegankelijkheid gemarkeerd](tts_config_1.png) | ![Toegankelijkheidsinstellingen met tekst-naar-spraak-uitvoer gemarkeerd](tts_config_2.png) |

</details>

## Welke spraakengines ondersteunen mijn taal? {#engines}

Beschikbare spraakengines en offline taalpakketten variëren per apparaat. Je kunt Google Speech Services, de engine van je apparaatfabrikant, of een open-source engine zoals [RHVoice](https://rhvoice.org/) proberen. RHVoice is beschikbaar vanaf [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) en [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Open RHVoice en download een stem](https://rhvoice.org/installation/) voordat je RHVoice als systeemengine selecteert.

Gebruik de onderstaande tabel om spraakengines voor je taal te vinden. Controleer voordat je er een installeert de huidige lijst met stemmen en of ze offline werken. Ondersteuning varieert per apparaat en versie. Sommige vermeldingen beschrijven functies die gepland zijn voor een toekomstige release.

<details>
<summary>Vergelijk spraakengines per taal</summary>

{{ <tts_table lang /> }}

</details>

## Hoe test ik de stem offline? {#testing}

<span id="testen"></span>Verbreek vóór je reis de verbinding met internet. Open in Organic Maps **Instellingen → Gesproken instructies** en schakel gesproken instructies in. Kies een taal die je hebt gedownload, controleer de volumeschuifregelaar en tik op **Test gesproken aanwijzingen (TTS, Text-To-Speech)**. Als de test ontbreekt of als je niets hoort, probeer dan een voorbeeld af te spelen in de instellingen van Android. Controleer de gedownloade stem, het mediavolume en de Bluetooth-verbinding. Als je nog steeds geen aanwijzingen kunt horen of als de aanwijzingen stoppen wanneer het scherm is uitgeschakeld, [lees dan hoe je problemen met gesproken aanwijzingen oplost](@/faq/voice/cant-hear-instructions/index.nl.md).

<details>
<summary>Voorbeeld van het scherm om de stem te testen in Organic Maps</summary>

De schermafbeelding toont de knop voor het testen van gesproken aanwijzingen. Het kan er anders uitzien in je versie van de app.

![Instellingen van Organic Maps met de knop Gesproken aanwijzingen testen gemarkeerd](tts_test.png)

</details>

## Wat moet ik doen als de instellingen crashen wanneer ik Tekst-naar-spraak open op LineageOS? {#workarounds}

<span id="oplossingen"></span>Een LineageOS 18.1-gebruiker met slechts één tekst-naar-spraak-engine geïnstalleerd [meldde dat de instellingen crashten bij het openen van de tekst-naar-spraakuitvoer](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Als dit gebeurt met RHVoice, probeer dan de volgende stappen.

1. Installeer een tweede engine, zoals [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), naast RHVoice.
2. Open **Tekst-naar-spraakuitvoer** opnieuw, kies eSpeak als de voorkeursengine en speel een voorbeeld af.
3. Open RHVoice, download en test een stem voor je taal en kies vervolgens RHVoice als de gewenste systeemengine.
4. Test de spraak in de instellingen van Android en opnieuw in Organic Maps.

Deze oplossing heeft sommige gebruikers geholpen, maar lost niet elk tekst-naar-spraak-probleem op. Als Instellingen nog steeds crasht, vermeld dan je apparaatmodel en systeemversie wanneer je het probleem rapporteert aan LineageOS. Als het voorbeeld wordt afgespeeld in de instellingen van Android maar Organic Maps stil blijft, [controleer dan de instellingen voor stembegeleiding](@/faq/voice/cant-hear-instructions/index.nl.md).
