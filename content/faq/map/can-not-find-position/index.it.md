---
title: "Perché la mia posizione non appare o è imprecisa in Organic Maps?"
description: "Scopri cosa controllare se Organic Maps non riesce a trovare la tua posizione GPS o la mostra in modo impreciso, e cosa significano il cerchio e la freccia sulla mappa."
updated: "2026-12-31"
slug: "lapp-non-riesce-a-trovare-la-mia-posizione-sulla-mappa"
aliases:
  - "/it/faq/map/can-not-find-position/"
taxonomies:
  faq: ["posizione-e-bussola"]
extra:
  order: 10
---

Attiva i servizi di localizzazione sul tuo dispositivo e consenti a Organic Maps di utilizzare la tua posizione precisa. Esci all’aperto in un punto da cui puoi vedere bene il cielo e attendi che il tuo dispositivo riceva un segnale satellitare. Edifici e terreno possono bloccare il segnale. Una connessione Internet può aiutare il tuo dispositivo a trovare la sua posizione più velocemente, ma il GPS funziona senza dati mobili.

Controlla se un'altra app di mappe sul tuo dispositivo presenta lo stesso problema. Alcuni tablet non dispongono di un ricevitore satellitare, quindi controlla le specifiche del tuo modello. Scopri [cosa significano il cerchio e la freccia attorno alla tua posizione](@/faq/map/can-not-find-position/index.it.md#accuracy-circle).

## Impostazioni di localizzazione su Android {#android-location-settings}

Nelle autorizzazioni dell'app del tuo dispositivo, consenti a Organic Maps di utilizzare la tua posizione e attiva **Posizione precisa** se disponibile. Su Android 12 o versioni successive, di solito troverai le impostazioni di precisione del dispositivo in **Impostazioni → Posizione → Servizi di localizzazione → Precisione della posizione**. Su Android 9–11, guarda in **Posizione → Avanzate → Precisione della posizione**. Nelle versioni precedenti, cerca **Alta precisione** in **Modalità posizione**. I nomi dei menu variano in base al produttore.

Se la tua posizione smette di aggiornarsi, aggiorna prima Organic Maps. La versione di dicembre 2026 ha migliorato il ripristino del segnale GPS quando il servizio di localizzazione di Google smette di rispondere. Se il problema persiste, apri **Impostazioni → La privacy** nell'app. Se l’opzione **Servizi di localizzazione di Google Play** è attiva, prova a disattivarla. Riattivala se la precisione peggiora. Nella build F-Droid, questa opzione è disattivata per impostazione predefinita e potrebbe essere visualizzata anche se il tuo dispositivo non ha un servizio compatibile.

Se il problema si verifica solo quando lo schermo è spento, controlla [registrazione in background e limitazioni di posizione](@/faq/bookmarks/android-track-recording/index.it.md). Se si verifica anche con l'app aperta, [segnala il problema](@/faq/app/report-a-bug/index.it.md) e includi il modello del tuo dispositivo, le impostazioni e ciò che hai osservato.

## Impostazioni di localizzazione su iPhone e iPad {#iphone-and-ipad-location-settings}

Apri **Impostazioni → Privacy e sicurezza → Servizi di localizzazione → Organic Maps**. Abilita l'accesso alla posizione e la **Posizione precisa**. Solo i modelli di iPad Wi-Fi + Cellular hanno il GPS integrato.

## Cosa significa il cerchio attorno alla mia posizione? Perché vedo un punto invece di una freccia? {#accuracy-circle}

Il cerchio mostra con quanta precisione il tuo dispositivo può stimare la tua posizione. Un cerchio più grande significa meno precisione. La tua posizione reale può comunque trovarsi fuori dal cerchio.

Un punto senza freccia può significare che il tuo dispositivo conosce la sua posizione ma non può dire in che direzione è rivolto. Il punto da solo non significa che la posizione sia imprecisa. Alcuni dispositivi, inclusi alcuni tablet, non dispongono di bussola.

Se la tua posizione è corretta ma la freccia punta nella direzione sbagliata, consulta la [risoluzione dei problemi della bussola](@/faq/location/compass-and-orientation/index.it.md).
