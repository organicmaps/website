---
title: "Come posso segnalare un bug o inviare log?"
description: "Scopri cosa includere in una segnalazione di bug di Organic Maps, come inviare i log e quali comandi di ricerca possono aiutarti a risolvere i problemi."
updated: "2026-12-31"
taxonomies:
  faq: ["applicazione"]
extra:
  order: 80
---

Apri **Impostazioni → Aiuto** su Android o tocca il primo pulsante sulla barra degli strumenti in basso su iOS. Scegli **Segnala un bug**. Puoi anche inviare un'e-mail a [support@organicmaps.app](mailto:support@organicmaps.app) o cercare tra le [segnalazioni su GitHub](https://github.com/organicmaps/organicmaps/issues) e aprirne una nuova se il problema non è ancora stato segnalato.

Includi il modello del tuo dispositivo, la versione del sistema operativo e la versione dell'app. Descrivi cosa hai fatto, cosa ti aspettavi e cosa è successo. Per problemi relativi alla mappa o al percorso, includi le coordinate, la data dei dati della mappa, la modalità di viaggio e tutte le impostazioni pertinenti. Schermate o una breve registrazione dello schermo possono aiutare. Se un file non viene importato, includi un piccolo campione senza dati personali.

Se devi inviare log, attiva la registrazione dei log nelle impostazioni di Organic Maps su Android o iOS e riproduci il problema. Esamina il report prima di inviarlo dall'app. I file diagnostici e gli screenshot possono contenere la tua posizione o altri dettagli personali. Al termine, disattiva la registrazione dei log. Se l'app si è arrestata in modo anomalo su iOS, cerca il relativo rapporto di arresto anomalo di Organic Maps nella sezione Dati analisi delle impostazioni del dispositivo.

## Esistono comandi di ricerca speciali per la risoluzione dei problemi? {#debug-commands}

Sì. Ad esempio, inserisci `?edits` per verificare lo stato delle modifiche OpenStreetMap locali. Alcuni comandi modificano il modo in cui viene visualizzata la mappa o il modo in cui l'app registra le informazioni diagnostiche. Usali solo per la risoluzione di un problema specifico. Alcune modifiche potrebbero persistere dopo il riavvio dell'app.

Cerca il comando nell'[elenco corrente dei comandi di debug](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) o segui le istruzioni che hai ricevuto per il tuo problema.

Per i problemi più comuni, inizia con le guide su [arresto anomalo dell'app](@/faq/app/crash/index.it.md), [problemi con il GPS](@/faq/map/can-not-find-position/index.it.md), [download di mappe](@/faq/map/cant-download-maps/index.it.md) o [percorsi imprevisti](@/faq/navigation/routing-problems/index.it.md).
