---
title: "Hur importerar jag bokmärken och GPX-spår till Organic Maps?"
description: "Importera KML-, KMZ-, GPX- och GeoJSON-filer samt de Google Takeout-filer som stöds på Android och iOS. Lär dig hur du överför en lista sparad som en KMB-fil från Android till iPhone."
updated: "2026-12-31"
slug: "hur-importerar-man-bokmärken-och-spår-i-kml-kmz-kmb-eller-gpx-format"
aliases:
  - "/sv/faq/bookmarks/how-to-import/"
taxonomies:
  faq: ["bookmarks-and-tracks"]
extra:
  order: 30
---

Organic Maps kan importera KML-, KMZ-, GPX- och GeoJSON-filer, inklusive Google Takeouts **Saved Places.json** i GeoJSON-format. Andra JSON-filer kan behöva konverteras. Se [hur man importerar polygonområden](@/faq/bookmarks/how-to-import/index.sv.md#kml-polygons) nedan.

Ladda ner filen till din enhet, använd sedan **Öppna med** eller **Dela** och välj Organic Maps. Du kan också öppna **Bokmärken och spår** och trycka på **Importera bokmärken och spår**. På Android kan du välja en mapp för att importera filer som stöds från den mappen och dess undermappar. Android begränsar åtkomst till vissa mappar. På iOS, välj en fil i taget. En säkerhetskopia i KMZ-format kan innehålla flera listor.

Android stöder även KMB-filer. Filväljaren i iOS visar dem inte. För att flytta listan till en iPhone, importera KMB-filen på Android, exportera listan som en KMZ-fil och öppna KMZ-filen på din iPhone.

Leta efter den importerade listan under **Bokmärken och spår**. Om filen inte öppnas, se till att den finns på din enhet, uppdatera appen och försök importera den från appen. Om det misslyckas, [rapportera problemet](@/faq/app/report-a-bug/index.sv.md). Inkludera filformatet, felmeddelandet och en exempelfil utan personlig information. Kontrollera listan innan du importerar igen för att undvika dubbletter.

Lär dig [hur du överför sparade platser från Google Maps eller MAPS.ME](@/faq/bookmarks/import-from-google-maps-and-mapsme/index.sv.md) eller [hur du följer ett importerat GPX-spår](@/faq/navigation/navigate-gpx-track/index.sv.md).

## Kan jag importera, visa och exportera polygonområden? {#kml-polygons}

Ja. Du kan importera polygoner som parkgränser eller undersökningsområden från filerna KML, KMZ eller GeoJSON. De visas bredvid dina sparade platser och spår och kan ha färgade konturer, fyllningar och hål.

Exportera listan som KMZ eller GeoJSON för att behålla områdena. GPX kan inte lagra polygoner, så **Exportera GPX** är inte tillgängligt för någon lista som innehåller ett område.
