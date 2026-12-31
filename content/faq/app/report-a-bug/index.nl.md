---
title: "Hoe rapporteer ik een bug of verzend ik logbestanden?"
description: "Ontdek wat je moet opnemen in een bugrapport voor Organic Maps, hoe je logbestanden verzendt en welke zoekopdrachten je kunnen helpen bij het oplossen van problemen."
updated: "2026-12-31"
taxonomies:
  faq: ["app"]
extra:
  order: 80
---

Open **Instellingen → Hulp** op Android of tik op de eerste knop op de onderste werkbalk op iOS. Kies **Meld een fout**. Je kunt ook [support@organicmaps.app](mailto:support@organicmaps.app) e-mailen of zoeken tussen [meldingen op GitHub](https://github.com/organicmaps/organicmaps/issues) en een nieuwe melding maken als nog niemand het probleem heeft gemeld.

Vermeld je apparaatmodel, besturingssysteemversie en app-versie. Beschrijf wat je deed, wat je verwachtte en wat er gebeurde. Voor kaart- of routeproblemen vermeld je de coördinaten, de datum van je kaartgegevens, je reismodus en eventuele relevante instellingen. Schermafbeeldingen of een korte schermopname kunnen helpen. Als een bestand niet kan worden geïmporteerd, voeg dan een klein voorbeeld toe zonder persoonlijke gegevens.

Als je logbestanden moet verzenden, schakel dan op Android of iOS het bijhouden van logbestanden in via de instellingen van Organic Maps en herhaal de stappen die het probleem veroorzaakten. Controleer het rapport voordat je het vanuit de app verzendt. Diagnostische bestanden en schermafbeeldingen kunnen je locatie of andere persoonlijke gegevens bevatten. Schakel het bijhouden van logbestanden daarna uit. Als de app op iOS is gecrasht, zoek dan naar het bijbehorende crashrapport van Organic Maps onder Analysegegevens in de instellingen van je apparaat.

## Zijn er speciale zoekopdrachten voor het oplossen van problemen? {#debug-commands}

Ja. Voer bijvoorbeeld `?edits` in om de status van je lokale OpenStreetMap-bewerkingen te controleren. Sommige opdrachten veranderen hoe de kaart wordt weergegeven of hoe de app diagnostische informatie registreert. Gebruik ze alleen bij het oplossen van een specifiek probleem. Sommige wijzigingen kunnen blijven bestaan nadat je de app opnieuw hebt opgestart.

Zoek de opdracht op in de [huidige lijst met foutopsporingsopdrachten](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) of volg de instructies die je voor je probleem hebt ontvangen.

Voor veelvoorkomende problemen kun je beginnen met de handleidingen over [app-crashes](@/faq/app/crash/index.nl.md), [GPS-problemen](@/faq/map/can-not-find-position/index.nl.md), [kaartdownloads](@/faq/map/cant-download-maps/index.nl.md) of [onverwachte routes](@/faq/navigation/routing-problems/index.nl.md).
