---
title: "Hur installerar och använder jag Organic Maps på Linux med Flatpak?"
description: "Installera Organic Maps med Flatpak på Linux, ladda ner offlinekartor, planera rutter och hantera bokmärken med hjälp av skrivbordskontrollerna."
updated: "2026-12-31"
slug: "hur-använder-jag-flatpak-versionen-av-appen"
aliases:
  - "/sv/faq/linux/how-to-use-flatpak/"
taxonomies:
  faq: ["linux"]
extra:
  order: 10
---

Med Flatpak och Flathub inställda, kör `flatpak install flathub app.organicmaps.desktop`. Starta Organic Maps från applikationsmenyn.

Zooma in med rullningshjulet eller verktygsfältet och ladda ner kartan för varje region du behöver. Du kan också klicka på **Ladda ner kartor** i verktygsfältet. När de har laddats ner fungerar kartorna offline.

Håll muspekaren över en knapp för att se vad den gör. De senaste Linux-versionerna använder GeoClue för att hitta din position. Om ditt skrivbord stöder den här funktionen och du vill se din position på kartan, tillåt platsåtkomst när du uppmanas att göra det.

För att förhandsgranska en rutt, välj **Startplats** från ruttpunktsmenyn, håll sedan ned Skift och vänsterklicka på din startpunkt på kartan. Välj **Destination** (visas som ”Finish point” på skärmdumpen) och Skift-klicka på slutpunkten. För att navigera från din nuvarande position, börja med en tom rutt och ange endast destinationen. När appen vet din position och rutten är klar klickar du på **Följ rutt**.

![Ruttpunktmeny som visar Startpunkt, Mellanpunkt och Slutpunkt](nav_points.png)

Klicka på **Rensa rutt** för att ta bort rutten och dess punkter.

![Knappen Rensa rutt i verktygsfältet](clear_route.png)

För att söka efter en plats, klicka på förstoringsglaset och ange ett namn eller en adress.

För att spara ett bokmärke, håll ned Alt och högerklicka på en plats. Klicka på stjärnan i verktygsfältet för att se dina bokmärken och spår.

![Stjärnknapp för att visa bokmärken och spår](view_bookmarks.png)

Datorappen är en betaversion. Dess kontroller och funktioner skiljer sig från dem i mobilapparna. Vi välkomnar din hjälp med att förbättra Linux-gränssnittet.
