---
title: "Dove ti ha portato Organic Maps nel 2026?"
description: "Nel 2026 Organic Maps ha raggiunto 15 milioni di installazioni e superato i 2 milioni di utenti attivi al mese. Grazie per il tuo aiuto nel mantenere le mappe offline gratuite per tutti!"
date: 2026-12-31T12:00:00+00:00
slug: "organic-maps-2026-year-in-review"
extra:
  poll_alt: "Al sondaggio su Telegram hanno partecipato 1 010 persone. Il trasporto pubblico ha ottenuto più voti (432), seguito dalle informazioni sul traffico e sugli incidenti (388) e dai miglioramenti alla ricerca e al calcolo dei percorsi (360)."
  media_alt:
    "01-openstreetmap-edits.webp": "Le modifiche annuali di OpenStreetMap apportate con Organic Maps sono passate da 32 921 nel 2021 a 266 931 al 20 dicembre 2026."
    "02-community-growth.webp": "Circa 60 700 follower e iscrizioni su 11 account. Vengono conteggiati separatamente circa 3 000 utenti Matrix, 8 000 visualizzazioni Reddit negli ultimi 30 giorni, 16 537 stelle GitHub e 1 837 fork."
---

Non ne abbiamo idea. Noi [non tracciamo i tuoi viaggi](@/privacy/index.it.md). 😊

Sei anni fa, [alcuni di noi hanno trascorso le vacanze di Natale](@/news/2024-12-20/411/index.md) lavorando su quello che sarebbe diventato Organic Maps. Nel 2023 abbiamo festeggiato [il nostro primo milione di utenti](@/news/2023-12-23/281/index.md). A Natale 2024 gli utenti erano già circa tre milioni.

Alla [fine del 2025](@/news/2025-12-31/500/index.it.md), Organic Maps aveva raggiunto circa sei milioni di download su tutte le piattaforme. I dati di App Store e Google Play mostrano ora **oltre 15 milioni di installazioni** e **più di 2 milioni di utenti attivi mensili**.

Grazie a chi ha consigliato Organic Maps a un amico!

## La mappa che hai realizzato

Ti è mai capitato di trovare una fontanella proprio quando avevi finito l’acqua? Qualcuno l’ha segnata sulla mappa.

Dal 2021 la comunità ha apportato **948 170 modifiche** a [OpenStreetMap][openstreetmap] con Organic Maps. Dal 1° gennaio al 20 dicembre 2026 le modifiche sono state **266 931**, il 26% in più rispetto a tutto il 2025. Quando aggiungi un negozio o ne correggi gli orari, aiuti tutte le persone che usano OpenStreetMap.

| Anno | Account | Changeset | Modifiche |
| --- | ---: | ---: | ---: |
| 2021 | 3 018 | 17 857 | 32 921 |
| 2022 | 6 258 | 66 181 | 115 220 |
| 2023 | 10 557 | 98 841 | 143 570 |
| 2024 | 12 765 | 133 026 | 178 015 |
| 2025 | 19 307 | 166 179 | 211 513 |
| 2026 | 32 315 | 214 521 | 266 931 |

OpenStreetMap raggruppa le modifiche in changeset. Al 20 dicembre, il numero di account che avevano aperto un changeset in Organic Maps era **superiore del 67%** rispetto a tutto il 2025. Dei 214 521 changeset, 167 047 contenevano almeno una modifica. Le modifiche provenivano da 32 256 account distinti.

*La tabella include anche i changeset vuoti e conta ciascun account una volta all’anno. Abbiamo utilizzato l’[archivio del 21 dicembre](https://planet.openstreetmap.org/planet/2026/) e seguito il [metodo di OpenStreetMap per il conteggio delle modifiche per app](https://wiki.openstreetmap.org/wiki/Editor_usage_stats). I dati del 2026 coprono il periodo dal 1° gennaio al 20 dicembre.*

## Dai numeri degli autobus a un viaggio attraverso Lisbona

Nel [sondaggio su Telegram di novembre 2025](https://t.me/OrganicMapsApp/568), **432 partecipanti su 1 010** hanno scelto il trasporto pubblico. È stata la funzione più richiesta, seguita dalle informazioni sul traffico e sugli incidenti (388) e dai miglioramenti alla ricerca e al calcolo dei percorsi (360). Potevi scegliere più di una risposta.

{{ <screenshot src="/news/2026-12-31/telegram-poll.webp" alt={page.extra.poll_alt} /> }}

A settembre 2025 potevi toccare una fermata per vedere [quali autobus la servivano](@/news/2025-09-01/430/index.it.md). A maggio 2026 abbiamo aggiunto la possibilità di [visualizzare l’intera linea sulla mappa](@/news/2026-05-08/580/index.it.md). Da giugno 2026 puoi [pianificare un viaggio in autobus, tram, metropolitana leggera o metropolitana](@/news/2026-06-29/610/index.it.md).

Il nostro [aggiornamento di novembre 2026](@/news/2026-11-11/650/index.it.md) mostra un viaggio attraverso Lisbona. Su Android, Organic Maps ti dice dove salire sul tram 18E, come raggiungere la Linea Verde a Cais do Sodré e dove scendere per percorrere a piedi gli ultimi 470 metri fino a Graça.

Stiamo lavorando agli orari in tempo reale con i dati GTFS delle aziende di trasporto pubblico.

Stai andando fuori città? Ora puoi esplorare il terreno in 3D, [seguire un percorso salvato in entrambe le direzioni](@/news/2026-12-02/670/index.it.md) ed [evitare strade non asfaltate a piedi](@/news/2026-12-22/680/index.it.md).

## Dove altro troverai Organic Maps?

Il rilascio del codice sorgente di MAPS.ME ha reso possibile Organic Maps. Ecco solo alcuni esempi di come altri ora utilizzano la nostra app e [il nostro codice][github].

- [The Hiking Club](https://www.thehiking.club/how-to-use-your-offline-mobile-map) aiuta gli escursionisti a caricare i loro itinerari in Organic Maps prima di mettersi in viaggio.
- [Teuton Systems](https://teuton-systems.com/en/news/organic-maps-the-map-app-that-doesnt-map-you/) preinstalla Organic Maps sui suoi telefoni Matrix.
- [c:geo](https://github.com/cgeo/cgeo/blob/master/main/src/main/java/cgeo/geocaching/apps/navi/OrganicMapsApp.java) utilizza la nostra [API][api] per aprire geocache e relativi waypoint in Organic Maps.
- [EdgeZ](https://github.com/edgez-ai/organicmaps) ha adattato il nostro motore cartografico per la sua app Android e il suo SDK per Flutter.
- [Offline Navigation for Flutter](https://pub.dev/packages/offline_navigation) utilizza il nostro motore per fornire agli automobilisti indicazioni passo passo senza una connessione Internet.
- [Protocol Launcher](https://github.com/zhensherlock/protocol-launcher/blob/main/apps/docs/en/apps/organic-maps.md) aiuta gli sviluppatori a creare collegamenti che aprono luoghi, ricerche e percorsi in Organic Maps.
- [Roamlog](https://github.com/Quick-Flash/Roamlog/blob/master/NOTICE) ha ripreso e adattato i colori e le larghezze delle strade dei nostri due stili di mappa, chiaro e scuro.
- [Hunting Dog](https://github.com/GhostMan612/HuntingDog/blob/main/app/src/main/java/com/huntingdog/core/map/PackDownloadQueue.kt) ha adattato il nostro codice Android per gestire la coda di download di mappe offline.

Stai utilizzando Organic Maps o il nostro [Android SDK](https://github.com/organicmaps/sdk-android) nel tuo progetto? [Raccontacelo](mailto:hello@organicmaps.app)!

Se la tua azienda si affida a Organic Maps, prendi in considerazione la possibilità di [sponsorizzare lo sviluppo](@/donate/index.it.md) o di contribuire a migliorare il progetto. Insieme possiamo realizzare le migliori mappe!

## Le persone dietro 14 aggiornamenti

Nel 2026, i collaboratori hanno effettuato **2 232 commit** su [Organic Maps][github], rispetto ai 1 506 del 2025. Il numero di fork è cresciuto del 48% arrivando a **1 837**. Grazie a tutti coloro che hanno scritto o rivisto il codice, testato una versione beta, tradotto un menu, risposto a una domanda o consigliato l’app a un amico.

Sui nostri 11 account abbiamo **circa 60 700 follower e iscrizioni** in totale.

| Comunità | Fine del 2025 | 31 dicembre 2026 |
| --- | ---: | ---: |
| Follower su [Fosstodon][FOSStodon] | ~13 000 | 15 500 |
| Follower su [Instagram][instagram] | ~3 000 | ~12 300 |
| Iscritti a [Telegram][telegram] | ~6 000 | 10 393 |
| Follower su [X][twitter] | ~5 000 | 8 605 |
| Follower su [Facebook][facebook] | ~2 000 | 6 203 |
| Follower su [LinkedIn][LinkedIn] | ~1 000 | 2 390 |
| Follower su [TikTok][tiktok] | 275 | 2 061 |
| Follower su [Threads][threads] | 355 | 1 305 |
| Follower su [Bluesky][bluesky] | 251 | 1 035 |
| Follower su [GitHub](https://github.com/organicmaps) | — | 837 |
| Iscritti a [YouTube][youtube] | — | 76 |
| Utenti di [Matrix][matrix] | ~2 800 | ~3 000 |
| Visualizzazioni su [Reddit][reddit] (ultimi 30 giorni) | — | 8 000 |
| Stelle su [GitHub][github] | 12 411 | 16 537 |
| Fork su [GitHub][github] | 1 244 | 1 837 |

## Aiutaci a fornire il prossimo aggiornamento della mappa

La tua mappa funziona offline. Prima che tu possa scaricarla, trasformiamo le ultime modifiche di OpenStreetMap in file di mappa, li testiamo e li rendiamo disponibili in tutto il mondo. Nel 2026, i nostri server hanno fornito più di **10 petabyte** di dati cartografici. Poiché sempre più persone scaricano mappe, abbiamo bisogno di più larghezza di banda.

Grazie a chi già fa donazioni, a [Mythic Beasts][mythic_beasts_donation] che ospita sui suoi server le mappe da scaricare e a [Proton](@/news/2026-11-27/660/index.it.md) che sostiene il nostro lavoro.

Se Organic Maps ti ha aiutato quest’anno, prendi in considerazione l’idea di [fare una donazione una tantum o ricorrente](@/donate/index.it.md). 🎁 Donazioni regolari ci aiutano a pianificare lo sviluppo, correggere bug e pagare server e larghezza di banda mantenendo Organic Maps indipendente e gratuito per tutti.

Puoi anche [aiutarci in altri modi](@/contribute/index.it.md). La prossima volta che riempi la borraccia, controlla se la fontanella è sulla mappa. Il prossimo viaggiatore assetato ti ringrazierà!

Buon anno 2027! 🎄

Il tuo team di Organic Maps

{{ <references lang /> }}
