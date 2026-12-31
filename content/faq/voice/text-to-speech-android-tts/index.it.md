---
title: "Come posso impostare la sintesi vocale offline su Android?"
description: "Scegli un motore di sintesi vocale su Android, scarica una voce e testala offline su Organic Maps."
updated: "2026-12-31"
slug: "sintesi-vocale-tts-su-android"
aliases:
  - "/it/faq/voice/text-to-speech-android-tts/"
  - "/it/faq/sintesi-vocale-tts-su-android/"
taxonomies:
  faq: ["indicazioni-vocali"]
extra:
  order: 20
---

<span id="summary"></span><span id="sommario"></span><span id="instructions"></span><span id="istruzioni"></span>Apri le impostazioni Android e cerca **Sintesi vocale**. Scegli un motore vocale installato, scarica una voce per la tua lingua e riproduci un campione. In Organic Maps, seleziona la stessa lingua per le indicazioni vocali e prova la voce. Se la nuova voce non funziona dopo aver cambiato il motore di sistema, riavvia Organic Maps.

<details id="screenshots">
<summary><span id="schermate"></span>Esempi di schermate delle impostazioni di Android</summary>

Questi screenshot mostrano **Accessibilità → Output di sintesi vocale** su un dispositivo Android. I nomi e le posizioni dei menu variano in base alla versione Android e al produttore. Il modo più semplice per trovare l'impostazione è in genere cercare **Sintesi vocale**.

| Impostazioni di Android | Impostazioni di accessibilità |
| --- | --- |
| ![Impostazioni di Android con Accessibilità evidenziata](tts_config_1.png) | ![Impostazioni di accessibilità con output di sintesi vocale evidenziato](tts_config_2.png) |

</details>

## Quali motori vocali supportano la mia lingua? {#engines}

I motori vocali disponibili e i pacchetti lingua offline variano in base al dispositivo. Puoi provare i servizi vocali di Google, il motore del produttore del dispositivo o un motore open source come [RHVoice](https://rhvoice.org/). RHVoice è disponibile da [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) e [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Apri RHVoice e scarica una voce](https://rhvoice.org/installation/) prima di selezionare RHVoice come motore di sistema.

Utilizza la tabella seguente per trovare i motori per la tua lingua. Prima di installarne uno, controlla l'elenco attuale delle voci e se funzionano offline. Il supporto varia in base al dispositivo e alla versione. Alcune voci descrivono funzionalità previste per una versione futura.

<details>
<summary>Confronta i motori vocali per lingua</summary>

{{ <tts_table lang /> }}

</details>

## Come posso testare la voce offline? {#testing}

<span id="test-delle-indicazioni-vocali"></span>Prima del viaggio disconnettiti da Internet. In Organic Maps, apri **Impostazioni → Istruzioni vocali** e attiva le istruzioni vocali. Scegli una lingua che hai scaricato, controlla il cursore del volume e tocca **Prova le indicazioni vocali (TTS, Text-To-Speech)**. Se manca il test o non senti nulla, prova a riprodurre un campione nelle impostazioni Android. Controlla la voce scaricata, il volume dei contenuti multimediali e la connessione Bluetooth. Se ancora non riesci a sentire le indicazioni stradali o queste si interrompono quando lo schermo è spento, [risolvi il problema delle indicazioni vocali](@/faq/voice/cant-hear-instructions/index.it.md).

<details>
<summary>Esempio di schermata di prova della voce in Organic Maps</summary>

Lo screenshot mostra il pulsante per testare le indicazioni vocali. Potrebbe apparire diverso nella tua versione dell'app.

![Impostazioni di Organic Maps con il pulsante Prova indicazioni vocali evidenziato](tts_test.png)

</details>

## Cosa succede se le Impostazioni si bloccano quando apro la sintesi vocale su LineageOS? {#workarounds}

<span id="risoluzione-dei-problemi"></span>Un utente LineageOS 18.1 con un solo motore di sintesi vocale installato [ha segnalato che le Impostazioni si sono bloccate all’apertura di Output di sintesi vocale](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Se ciò accade con RHVoice, prova i seguenti passaggi.

1. Installa un secondo motore, come [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), insieme a RHVoice.
2. Riapri **Output di sintesi vocale**, scegli eSpeak come motore preferito e riproduci un campione.
3. Apri RHVoice, scarica e prova una voce per la tua lingua, quindi scegli RHVoice come motore di sistema preferito.
4. Prova di nuovo la voce nelle impostazioni di Android e in Organic Maps.

Questa soluzione alternativa ha aiutato alcuni utenti, ma non risolverà tutti i problemi di sintesi vocale. Se le Impostazioni continuano a bloccarsi, includi il modello del tuo dispositivo e la versione del sistema quando segnali il problema a LineageOS. Se il campione viene riprodotto con le impostazioni Android ma non senti la voce in Organic Maps, [controlla le impostazioni della guida vocale](@/faq/voice/cant-hear-instructions/index.it.md).
