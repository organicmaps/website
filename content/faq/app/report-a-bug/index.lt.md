---
title: "Kaip pranešti apie klaidą arba siųsti žurnalus?"
description: "Sužinokite, ką įtraukti į Organic Maps klaidų ataskaitą, kaip siųsti žurnalus ir kurios paieškos komandos gali padėti pašalinti triktis."
updated: "2026-12-31"
taxonomies:
  faq: ["app"]
extra:
  order: 80
---

Android įrenginyje atidarykite **Nustatymai → Žinynas**, o iOS įrenginyje palieskite pirmąjį mygtuką apatinėje įrankių juostoje. Pasirinkite **Pranešti apie klaidą**. Taip pat galite siųsti el. laišką [support@organicmaps.app](mailto:support@organicmaps.app) arba peržiūrėti [GitHub pranešimus apie klaidas](https://github.com/organicmaps/organicmaps/issues) ir sukurti naują pranešimą, jei apie klaidą dar niekas nepranešė.

Įtraukite įrenginio modelį, operacinės sistemos versiją ir programos versiją. Apibūdinkite, ką padarėte, ko tikėjotės ir kas atsitiko. Kilus žemėlapio ar maršruto problemoms, įtraukite koordinates, žemėlapio duomenų datą, kelionės režimą ir visus susijusius nustatymus. Ekrano kopijos arba trumpas ekrano įrašas gali padėti. Jei nepavyksta importuoti failo, įtraukite nedidelį pavyzdį be asmens duomenų.

Jei reikia siųsti žurnalus, Android arba iOS įrenginyje atidarykite Organic Maps nustatymus, įjunkite diagnostikos duomenų registravimą ir atkurkite problemą. Peržiūrėkite ataskaitą prieš siųsdami ją iš programos. Diagnostikos failuose ir ekrano kopijose gali būti jūsų buvimo vieta arba kita asmeninė informacija. Tada išjunkite diagnostikos duomenų registravimą. Jei programa užstrigo iOS įrenginyje, jo analizės duomenų nustatymuose ieškokite atitinkamos Organic Maps strigčių ataskaitos.

## Ar yra specialių trikčių šalinimo komandų? {#debug-commands}

Taip. Pavyzdžiui, įveskite `?edits`, kad patikrintumėte vietinių OpenStreetMap pakeitimų būseną. Kai kurios komandos pakeičia, kaip rodomas žemėlapis arba kaip programa įrašo diagnostinę informaciją. Naudokite jas tik šalindami konkrečią problemą. Kai kurie pakeitimai gali išlikti iš naujo paleidus programą.

Suraskite komandą [dabartiniame derinimo komandų sąraše](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) arba vadovaukitės instrukcijomis, kurias gavote dėl problemos.

Jei kyla įprastų problemų, pradėkite nuo [programų strigčių](@/faq/app/crash/index.lt.md), [GPS problemų](@/faq/map/can-not-find-position/index.lt.md), [žemėlapio atsisiuntimų](@/faq/map/cant-download-maps/index.lt.md) arba [netikėtų maršrutų](@/faq/navigation/routing-problems/index.lt.md) vadovų.
