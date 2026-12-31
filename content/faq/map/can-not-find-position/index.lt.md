---
title: "Kodėl Organic Maps nerodo mano vietos arba rodo ją netiksliai?"
description: "Sužinokite, ką patikrinti, jei Organic Maps neranda jūsų GPS padėties arba rodo ją netiksliai, ir ką reiškia apskritimas ir rodyklė žemėlapyje."
updated: "2026-12-31"
slug: "programa-negali-rasti-mano-padėties-žemėlapyje"
aliases:
  - "/lt/faq/map/can-not-find-position/"
taxonomies:
  faq: ["vieta-ir-kompasas"]
extra:
  order: 10
---

Įjunkite vietos nustatymo paslaugas savo įrenginyje ir leiskite Organic Maps naudoti tikslią jūsų buvimo vietą. Išeikite į lauką, kur aiškiai matote dangų, ir palaukite, kol įrenginys priims palydovo signalą. Pastatai ir reljefas gali blokuoti signalą. Interneto ryšys gali padėti įrenginiui greičiau rasti vietą, bet GPS veikia be mobiliųjų duomenų.

Patikrinkite, ar kita žemėlapio programa jūsų įrenginyje turi tą pačią problemą. Kai kuriuose planšetiniuose kompiuteriuose nėra palydovinio imtuvo, todėl patikrinkite savo modelio specifikacijas. Sužinokite, [ką reiškia apskritimas ir rodyklė aplink jūsų padėtį](@/faq/map/can-not-find-position/index.lt.md#accuracy-circle).

## Android vietos nustatymai {#android-location-settings}

Įrenginio programos leidimuose leiskite Organic Maps naudoti jūsų vietą ir įjunkite **Tikslią vietą**, jei įmanoma. Android 12 ar naujesnėje versijoje įrenginio tikslumo nustatymus paprastai rasite skiltyje **Nustatymai → Vieta → Vietos paslaugos → Vietos tikslumas**. Android 9–11 ieškokite **Vieta → Išplėstinė → Vietos tikslumas**. Senesnėse versijose skiltyje **Vietos režimas** ieškokite **Didelis tikslumas**. Meniu pavadinimai skiriasi priklausomai nuo gamintojo.

Jei jūsų buvimo vieta nebeatnaujinama, pirmiausia atnaujinkite Organic Maps. 2026 m. gruodžio mėn. leidimas pagerino GPS atkūrimą, kai Google vietos nustatymo paslauga nustoja reaguoti. Jei problema išlieka, programoje atidarykite **Nustatymai → Privatumas**. Jei įjungtos **Google Play vietos nustatymo paslaugos**, pabandykite jas išjungti. Vėl jas įjunkite, jei tikslumas pablogės. F-Droid versijoje ši parinktis išjungta pagal numatytuosius nustatymus ir gali būti rodoma, net jei jūsų įrenginyje nėra suderinamos paslaugos.

Jei problema kyla tik tada, kai ekranas išjungtas, patikrinkite [įrašymo fone ir vietos nustatymo apribojimus](@/faq/bookmarks/android-track-recording/index.lt.md). Jei taip nutinka ir atidarius programą, [praneškite apie problemą](@/faq/app/report-a-bug/index.lt.md) ir įtraukite įrenginio modelį, nustatymus ir tai, ką pastebėjote.

## iPhone ir iPad vietos nustatymai {#iphone-and-ipad-location-settings}

Atidarykite **Nustatymai → Privatumas ir sauga → Vietos paslaugos → Organic Maps**. Įgalinkite prieigą prie vietos ir **Tikslią vietą**. Tik iPad modeliuose su Wi-Fi + Cellular yra įmontuotas GPS imtuvas.

## Ką reiškia apskritimas aplink mano padėtį? Kodėl vietoj rodyklės matau tašką? {#accuracy-circle}

Apskritimas rodo, kaip tiksliai jūsų įrenginys gali įvertinti jūsų padėtį. Didesnis apskritimas reiškia mažesnį tikslumą. Jūsų faktinė padėtis vis tiek gali būti už apskritimo ribų.

Taškas be rodyklės gali reikšti, kad įrenginys žino savo padėtį, bet negali pasakyti, į kurią pusę jis nukreiptas. Vien taškas nereiškia, kad padėtis yra netiksli. Kai kuriuose įrenginiuose, įskaitant kai kuriuos planšetinius kompiuterius, nėra kompaso.

Jei jūsų padėtis teisinga, bet rodyklė rodo neteisingą pusę, žr. [kompaso trikčių šalinimą](@/faq/location/compass-and-orientation/index.lt.md).
