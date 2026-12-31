---
title: "Vad är OpenStreetMap? Hur lägger jag till eller korrigerar en plats?"
description: "Lägg till eller korrigera platser i Organic Maps, ladda upp offlineredigeringar till OpenStreetMap och felsök redigerings- och uppladdningsproblem."
updated: "2026-12-31"
slug: "hur-kan-jag-redigera-kartan-i-organic-maps"
aliases:
  - "/sv/faq/editing/organic-maps-map-editing/"
taxonomies:
  faq: ["map-editing"]
extra:
  order: 20
---

[OpenStreetMap](https://www.openstreetmap.org/) är en världsomspännande kartdatabas som underhålls av bidragsgivare. Organic Maps använder dessa data för att visa platser, vägar och stigar och för att planera rutter. Dina bidrag till OpenStreetMap hjälper till att förbättra Organic Maps och andra appar som använder samma data.

Följ dessa steg för att lägga till en plats eller korrigera dess uppgifter.

1. Uppdatera den nedladdade kartan för regionen.
2. Skapa ett [OpenStreetMap-konto](https://www.openstreetmap.org/user/new) om du inte redan har ett. Logga sedan in via inställningarna för OpenStreetMap i Organic Maps.
3. Välj en befintlig plats och tryck på **Ändra platsen**, eller välj **Lägg till plats till OpenStreetMap** i huvudmenyn och placera den nya platsen korrekt.
4. Välj en kategori för en ny plats. Ange eller korrigera namn, öppettider, webbplats och annan tillgänglig information. I fältet **Våning**, använd 0 för marknivå och −1 för den första källarnivån.
5. Spara dina ändringar. Anslut till internet så att appen kan ladda upp dem.

Att spara ett privat bokmärke lägger inte till en offentlig plats i OpenStreetMap. Den inbyggda redigeraren låter dig redigera intressanta platser som stöds. Använd en [OpenStreetMap-redigerare](@/faq/editing/advanced-map-editing/index.sv.md) för att flytta en plats eller lägga till vägar, sjöar eller byggnadskonturer. Om kategorin eller fältet du behöver saknas kan du [lämna en anteckning som beskriver korrigeringen](@/faq/editing/advanced-map-editing/index.sv.md#osm-note).

## Varför är **Ändra platsen** inte tillgängligt? {#editing-disabled}

Uppdatera appen och ladda ner eller uppdatera sedan kartan för regionen. En föråldrad karta kan hindra dig från att redigera. Även med den senaste kartan kan vissa kartobjekt och fält inte redigeras i Organic Maps.

Om knappen **Ändra platsen** saknas, kanske ditt OpenStreetMap-konto fortfarande fungerar normalt. För ändringar som appen inte stöder, använd en [OpenStreetMap-redigerare](@/faq/editing/advanced-map-editing/index.sv.md) eller [lägg till en anteckning](@/faq/editing/advanced-map-editing/index.sv.md#osm-note).

## När laddas de kartändringar jag gjort offline upp? Vad händer om uppladdningen misslyckas? {#upload-edits}

När du är offline sparar Organic Maps de redigeringar som stöds på din enhet. För att ladda upp dem, anslut till internet, logga in på OpenStreetMap och lämna appen öppen tillräckligt länge för att uppladdningen ska slutföras. Dina ändringar blir offentliga när uppladdningen lyckas.

För att kontrollera väntande ändringar och fel, skriv in `?edits` i sökfältet. Om en uppladdning misslyckas, kontrollera din internetanslutning och att du är inloggad på OpenStreetMap. [Rapportera sedan felmeddelandet](@/faq/app/report-a-bug/index.sv.md). Avinstallera inte appen och rensa inte appens data så länge du har ändringar som inte har skickats.

Andra användare kommer att se dina ändringar i Organic Maps när de laddar ner en [kartuppdatering som innehåller dina redigeringar](@/faq/map/update-offline-maps/index.sv.md#map-data-date).
