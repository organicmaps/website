---
title: "Hur rapporterar jag ett fel eller skickar loggar?"
description: "Lär dig vad du ska inkludera i en felrapport för Organic Maps, hur du skickar loggar och vilka sökkommandon som kan hjälpa dig att felsöka."
updated: "2026-12-31"
taxonomies:
  faq: ["app"]
extra:
  order: 80
---

Öppna **Inställningar → Hjälp** på Android eller tryck på den första knappen i det nedre verktygsfältet på iOS. Välj **Rapportera en bugg**. Du kan också skicka e-post till [support@organicmaps.app](mailto:support@organicmaps.app) eller söka bland [ärenden på GitHub](https://github.com/organicmaps/organicmaps/issues) och skapa ett nytt ärende om ingen har rapporterat problemet ännu.

Inkludera din enhetsmodell, operativsystemversion och appversion. Beskriv vad du gjorde, vad du förväntade dig och vad som hände. För kart- eller ruttproblem, inkludera koordinaterna, datumet för dina kartdata, ditt resläge och eventuella relevanta inställningar. Skärmdumpar eller en kort skärminspelning kan hjälpa. Om en fil inte går att importera kan du bifoga en liten exempelfil utan personuppgifter.

Om du behöver skicka loggar, aktivera loggning i inställningarna för Organic Maps på Android eller iOS och återskapa problemet. Granska rapporten innan du skickar den från appen. Diagnostiska filer och skärmdumpar kan innehålla din plats eller andra personliga detaljer. Stäng av loggningen efteråt. Om appen kraschade på iOS, leta efter en motsvarande kraschrapport för Organic Maps under Analysdata i enhetens inställningar.

## Finns det speciella sökkommandon för felsökning? {#debug-commands}

Ja. Ange till exempel `?edits` för att kontrollera statusen för dina lokala OpenStreetMap-redigeringar. Vissa kommandon ändrar hur kartan visas eller hur appen registrerar diagnostisk information. Använd dem endast när du felsöker ett specifikt problem. Vissa ändringar kan kvarstå efter att du har startat om appen.

Slå upp kommandot i den [aktuella listan över felsökningskommandon](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) eller följ instruktionerna du fick för ditt problem.

För vanliga problem, börja med guiderna till [appkrascher](@/faq/app/crash/index.sv.md), [GPS-problem](@/faq/map/can-not-find-position/index.sv.md), [kartnedladdningar](@/faq/map/cant-download-maps/index.sv.md) eller [oväntade rutter](@/faq/navigation/routing-problems/index.sv.md).
