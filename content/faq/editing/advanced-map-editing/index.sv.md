---
title: "Hur lägger jag till vägar, byggnader eller stigar? Kan jag flytta en plats?"
description: "Redigera vägar, stigar och byggnader i OpenStreetMap. Lär dig hur andra bidragsgivare granskar redigeringar och vad du ska göra om ändringarna kommer i konflikt."
updated: "2026-12-31"
slug: "hur-kan-jag-göra-mer-avancerad-kartredigering"
aliases:
  - "/sv/faq/editing/advanced-map-editing/"
taxonomies:
  faq: ["map-editing"]
extra:
  order: 30
---

<span id="openstreetmap-editors"></span><span id="id-editor"></span>Använd en OpenStreetMap-redigerare för att flytta en befintlig plats eller för att lägga till eller ändra vägar, stigar och byggnadskonturer. Organic Maps stöder inte dessa redigeringar. På en dator öppnar du [iD Editor](https://www.openstreetmap.org/edit) i din webbläsare.

1. Skapa ett konto eller logga in på [OpenStreetMap.org](https://www.openstreetmap.org/).
2. Gå till platsen du vill ändra och klicka på **Redigera**.
3. Följ iD Editor-genomgången om du är ny på redigering.
4. Gör dina ändringar och spara dem med en tydlig beskrivning.

På en telefon kan du använda [Go Map!!](https://apps.apple.com/us/app/go-map/id592990211) på iOS eller [Vespucci](https://play.google.com/store/apps/details?id=de.blau.android) på Android. LearnOSM har handledningar för [Go Map!!](https://learnosm.org/en/mobile-mapping/gomap/) och [Vespucci](https://learnosm.org/en/mobile-mapping/vespucci/). För enklare redigeringar, prova [Every Door](https://every-door.app/) eller [StreetComplete](https://streetcomplete.app/).

## Hur fungerar OpenStreetMap-taggar? {#tags-how-the-osm-data-model-works}

<span id="taggar-hur-osm-datamodellen-fungerar"></span>OpenStreetMap använder taggar för att beskriva ett kartobjekts typ, tillträdesregler, underlag, öppettider och andra detaljer. Varje tagg parar en nyckel med ett värde. Till exempel kan en restaurang ha taggen `amenity=restaurant`, där `cuisine=*` och `opening_hours=*` ger mer detaljer. Redigeraren har formulär för vanliga taggar. I iD Editor expanderar du **Taggar** i objektets sidofält för att inspektera dem.

<span id="community-and-wiki"></span><span id="community-och-wiki"></span>Om du är osäker på hur man kartlägger något, kolla [OpenStreetMap Wiki](https://wiki.openstreetmap.org/) eller fråga i [OpenStreetMap-forumet](https://community.openstreetmap.org/c/help-and-support).

## Vem granskar mina redigeringar? Vad händer om någon annan ändrar samma plats? {#osm-review}

<span id="what-happens-with-my-edits"></span><span id="vad-hander-med-mina-redigeringar"></span>Bidrag till OpenStreetMap är offentliga. Andra bidragsgivare kan granska och korrigera dem, men redigeringar granskas inte alltid före publicering. När du laddar upp ändringar försöker Organic Maps slå samman de redigeringar som stöds med den aktuella versionen av objektet i OpenStreetMap. Om någon annan ändrade eller tog bort objektet kan uppladdningen misslyckas. Kontrollera statusen för din redigering om den inte har visats.

Kontrollera dina OpenStreetMap-meddelanden för frågor från andra bidragsgivare. Ditt användarnamn och dina bidrag är offentliga. Efter en lyckad uppladdning kommer andra användare att se dina ändringar i Organic Maps när de laddat ner en kartuppdatering som inkluderar dem. Lär dig [hur kartuppdateringar fungerar och var du hittar datumet för din kartdata](@/faq/map/update-offline-maps/index.sv.md#map-data-date).

## Hur lägger jag till en OpenStreetMap-anteckning? {#osm-note}

Om du inte kan redigera kartan själv kan du lämna en anteckning som en annan bidragsgivare kan undersöka.

1. Öppna [OpenStreetMap.org](https://www.openstreetmap.org/) och zooma till den exakta platsen. Logga in om du vill följa svaren.
2. Välj **Lägg till en anteckning på kartan** och placera markören korrekt.
3. Beskriv vad som är fel, vad som borde finnas där och hur du vet. För ett företag, inkludera dess namn och de tjänster som det erbjuder. Välj **Lägg till anteckning**.

Anteckningar är offentliga, så utelämna privata kontaktuppgifter. Det kan ta tid för en volontär att undersöka saken. När du lägger till en anteckning ändras inte kartan direkt och inget privat bokmärke sparas. Du kan också [rapportera ett kartfel i Organic Maps](@/faq/editing/map-errors/index.sv.md).
