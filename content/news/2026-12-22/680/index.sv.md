---
title: "Juluppdatering – hantera polygoner, undvik grusvägar till fots och följ spår med Android Auto"
date: 2026-12-25
slug: "christmas-update-saved-areas-walking-options-track-navigation-android-auto"
taxonomies:
  news: ["Releases"]
extra:
  media_alt:
    "01-warsaw-areas.webp": "Bokmärkeslistan för Warszawa på Android med färgade polygoner och en ögonknapp bredvid varje polygon"
    "02-walking-options.webp": "I gångalternativen på Android är Undvik oasfalterade vägar aktiverat ovanför alternativen för färjor, trappor och svåra stigar"
    "03-search-suggestions.webp": "Med stor text på iPhone ligger sökförslagen för ”Ca” i linje med resultaten för Kanada och Kambodja"
    "04-iphone-duo-search.webp": "På en uppfälld iPhone Duo visas sökresultaten för Cupertino till vänster om kartan"
    "05-iphone-duo-place-details.webp": "På iPhone Duo visas information om Apple Executive Briefing Center och ruttknappar bredvid kartan över Infinite Loop"
---

## Juluppdateringen 2026

Vi önskar dig en god jul och ett gott nytt år! Den här versionen har stöd för iPhone Duo och ger dig fler sätt att hantera sparade polygoner. Du kan också undvika oasfalterade vägar när du går och följa spår med Android Auto. Vi har rättat många fel och förbättrat översättningarna. [Ladda ner eller uppdatera Organic Maps](https://get.omaps.org) och prova nyheterna på nästa resa!

PS. Apple granskar fortfarande uppdateringen för iOS, så det kan dröja några dagar innan den dyker upp i App Store.

### Spår, bokmärken och polygoner

- Nytt! Tryck på en importerad polygon i en bokmärkeslista för att se den på kartan. Du kan byta namn och färg på den, dölja den, flytta den till en annan lista eller ta bort den _(Mikhail Listratsenka, Kiryl Kaveryn)_
- Sortera sparade polygoner efter namn eller datum. Sorterade listor uppdateras även när du byter namn på ett bokmärke, ett spår eller en polygon _(Mikhail Listratsenka)_
- När du sparar ett inspelat spår under navigeringen fortsätter kartan att följa din rutt och väganvisningarna syns fortfarande _(Mikhail Listratsenka)_
- Problem med import av KML-filer från Google Earth Pro och andra appar har åtgärdats, bland annat tomma listor, saknade bokmärken samt förlorade spårfärger eller linjebredder _(Viktor Govako)_
- Ett fel har åtgärdats som kunde göra att importerade bokmärkeslistor försvann efter att appen startats om _(Viktor Govako)_

### Ruttplanering och navigering

- Nytt! På gångrutter kan du nu undvika grusstigar och andra oasfalterade vägar. Aktivera **Undvik oasfalterade vägar** separat för gång, cykling och bilkörning _(Alexander Borsuk)_
- Fel vid ruttberäkning och långa omvägar nära återvändsgränder och vägar utan anslutning till vägnätet har åtgärdats _(Viktor Govako)_

### Kartor, sökning och översättningar

- OSM-data från den 22 december 2026
- Åtgärdat ett fel i kontrollen av ledigt utrymme vid kartuppdateringar och nya nedladdningsförsök _(Alexander Borsuk)_
- Vi har rättat ett fel som uppstod när kommentarer med &-tecken eller citattecken sparades för ändringspaket i OpenStreetMap _(Leonard Schwier)_
- Sök efter fjällstugor och vindskydd på serbiska med kyrilliska eller latinska bokstäver. **Visa spår** och **Dölj spår** är nu översatta till serbiska _(ssarajo14-hue, Alexander Borsuk)_
- Förbättrade belarusiska översättningar för kartor, öppettider och cykling _(Dmitry Gribenchuk)_
- Hitta skyddsrum på kartan _(Mikhail Listratsenka, Viktor Govako)_
- Uppdaterade ukrainska översättningar _(Nnifria)_

### Endast iOS

- Nytt! Stöd för iPhone Duo _(Kiryl Kaveryn)_
- Röstvägledningen återupptas automatiskt efter att du har lagt till eller tagit bort ett stopp _(Alexander Borsuk)_
- Dra fingret längs höjdprofilen för att välja var du vill ansluta till ett spår. Den markerade delen och riktningspilen följer fingret _(Kiryl Kaveryn)_
- Åtgärdat en krasch och plötsliga hopp som kunde uppstå om skärmlayouten ändrades medan du drog i en inzoomad höjdprofil _(Alexander Borsuk)_
- Varningen som visades när du återvände till appen under en spårinspelning har tagits bort _(Kiryl Kaveryn)_
- Om du trycker på **Ta bort** medan du spelar in ett spår kan du välja **Fortsätt spela in** i bekräftelsedialogrutan _(Kiryl Kaveryn)_
- Ett problem har åtgärdats där zoom- och platsknapparna kunde täcka kompassen eller knappen för spårinspelning _(Kiryl Kaveryn)_
- Sökresultat och platsinformation visas sida vid sida på iPad när fönstret är tillräckligt brett _(Kiryl Kaveryn)_
- Sökförslagen är lättare att trycka på och ligger i linje med resultaten nedanför, även med större text _(Kiryl Kaveryn)_
- Om en kartnedladdning misslyckas visas bara en varning för det berörda området _(Viktor Govako)_
- När du trycker på **Försök igen** i kartlistan frågar appen om den får använda mobildata vid behov _(Viktor Govako)_

### Endast Android

- Nytt! Tryck på en vandrings- eller cykelled på kartan och sedan på **Navigera** för att följa den _(Mikhail Listratsenka)_
- Nytt! Följ ett spår i billäge med **Android Auto** _(Mikhail Listratsenka)_
- Du kan starta en spårinspelning från navigeringsmenyn. Tryck på den röda inspelningsknappen för att se hur långt du har kommit _(Mikhail Listratsenka)_
- Om du vrider skärmen efter att ha tryckt på **Navigera** syns **Start** fortfarande. I liggande läge får knappen för att hämta kartan plats bredvid ruttplaneraren _(Alexander Borsuk)_
- En krasch när navigeringen startade har åtgärdats. Om starten misslyckas sparas rutten så att du kan försöka igen _(Alexander Borsuk, Mikhail Listratsenka)_
- När du återgår till ruttplaneraren återställs reglagen och din inställning för **Behåll skärmen på** _(Mikhail Listratsenka)_
- Sökresultaten visas igen när du stänger platsinformationen, även om du öppnade den medan sökpanelen gled upp _(Mikhail Listratsenka)_
- På surfplattor är kartknapparna inte längre i vägen _(Mikhail Listratsenka)_
- Påminnelsen om att zooma in för att se höjdkurvor visas inte längre när du växlar andra kartlager _(Aryan Singh)_
- Kanterna på knappen **Start** är nu jämna i mörkt läge _(Prakamy Awasthi)_
- Kartlänkar och delade spår öppnas nu korrekt när du trycker på **Fortsätt i telefonen** i **Android Auto**

### Endast datorversionen

- I Linux använder appen nu GeoClue direkt. På Flatpak-system med stöd för funktionen kan du ge åtkomst till din plats i skrivbordsmiljöns behörighetsdialog _(Vladislav Shadiuk)_
- Ett problem med att spara platsnamn i OpenStreetMap-redigeraren har åtgärdats _(Helge Titlestad)_

---

Gå med i [betatestet](https://beta.omaps.app) och berätta hur de nya funktionerna fungerar längs dina rutter.

Tack för att du använder och [stöder](@/contribute/index.sv.md) Organic Maps! Varje julklapp du [ger oss](@/donate/index.sv.md) hjälper oss att hålla Organic Maps gratis och med öppen källkod för alla.

Ditt Organic Maps-team 🎄🎁🎅

{{ <references lang /> }}
