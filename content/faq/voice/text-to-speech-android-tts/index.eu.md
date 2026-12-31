---
title: "Nola konfiguratu testua ahots bihurtzeko funtzioa lineaz kanpo erabiltzeko Android-en?"
description: "Hautatu testua ahots bihurtzeko motor bat Android-en, deskargatu ahots bat eta probatu lineaz kanpo Organic Maps aplikazioan."
updated: "2026-12-31"
slug: "testu-hizketa-android-en"
aliases:
  - "/eu/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="laburpena"></span><span id="instructions"></span><span id="argibideak"></span>Ireki Android-en ezarpenak eta bilatu **Testutik ahotsera**. Aukeratu instalatutako ahots-motor bat, deskargatu zure hizkuntzako ahots bat eta entzun lagin bat. Organic Maps aplikazioan, hautatu hizkuntza bera ahots bidezko argibideetarako eta probatu ahotsa. Sistemaren motorra aldatu ondoren ahots berriak funtzionatzen ez badu, berrabiarazi Organic Maps.

<details id="screenshots">
<summary><span id="pantaila-argazkiak"></span>Android-en ezarpen-pantailen adibideak</summary>

Pantaila-argazki hauek Android gailu bateko **Irisgarritasuna → Testutik ahotserako irteera** erakusten dute. Menuen izenak eta kokapenak Android bertsioaren eta fabrikatzailearen arabera aldatzen dira. Ezarpena aurkitzeko modurik errazena **Testutik ahotsera** bilatzea izan ohi da.

| Android-en ezarpenak | Irisgarritasun-ezarpenak |
| --- | --- |
| ![Android-en ezarpenak, Irisgarritasuna nabarmenduta](tts_config_1.png) | ![Irisgarritasun-ezarpenak, Testutik ahotserako irteera nabarmenduta](tts_config_2.png) |

</details>

## Zein ahots-motorrek onartzen dute nire hizkuntza? {#engines}

Ahots-motor eta lineaz kanpoko hizkuntza-pakete erabilgarriak gailuaren araberakoak dira. Google Speech Services, gailuaren fabrikatzailearen motorra edo [RHVoice](https://rhvoice.org/) bezalako kode irekiko motor bat proba ditzakezu. RHVoice [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) eta [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) dendetan dago erabilgarri. [Ireki RHVoice eta deskargatu ahots bat](https://rhvoice.org/installation/) sistemaren motor gisa hautatu aurretik.

Erabili beheko taula zure hizkuntzarako motorrak aurkitzeko. Bat instalatu aurretik, egiaztatu eskuragarri dauden ahotsen zerrenda eta lineaz kanpo funtzionatzen duten. Bateragarritasuna gailuaren eta bertsioaren araberakoa da. Sarrera batzuek etorkizuneko bertsio baterako aurreikusitako eginbideak deskribatzen dituzte.

<details>
<summary>Alderatu ahots-motorrak hizkuntzaren arabera</summary>

{{ <tts_table lang /> }}

</details>

## Nola probatu ahotsa lineaz kanpo? {#testing}

<span id="probak"></span>Bidaiaren aurretik, deskonektatu Internetetik. Organic Maps aplikazioan, ireki **Ezarpenak → Ahots argibideak** eta aktibatu ahots bidezko argibideak. Hautatu deskargatutako hizkuntza bat, egiaztatu bolumen-graduatzailea eta sakatu **Probatu ahots bidezko jarraibideak (TTS, Text-To-Speech)**. Proba falta bada edo ezer entzuten ez baduzu, saiatu Android-en ezarpenetan lagin bat entzuten. Egiaztatu deskargatutako ahotsa, multimedia-bolumena eta Bluetooth konexioa. Oraindik argibideak entzuten ez badituzu edo pantaila itzaltzean eteten badira, [jarraitu ahots bidezko argibideen arazoak konpontzeko urratsei](@/faq/voice/cant-hear-instructions/index.eu.md).

<details>
<summary>Organic Maps aplikazioko ahots-probaren pantailaren adibidea</summary>

Pantaila-argazkiak ahots bidezko argibideak probatzeko botoia erakusten du. Baliteke zure aplikazioaren bertsioan beste itxura bat izatea.

![Organic Maps aplikazioaren ezarpenak, ahots bidezko argibideak probatzeko botoia nabarmenduta](tts_test.png)

</details>

## Zer egin LineageOS-en Testutik ahotsera irekitzean Ezarpenak aplikazioa bat-batean ixten bada? {#workarounds}

<span id="konponbideak"></span>Testua ahots bihurtzeko motor bakarra instalatuta zuen LineageOS 18.1 bertsioaren erabiltzaile batek [jakinarazi zuen Testutik ahotserako irteera irekitzean Ezarpenak aplikazioa itxi egin zela](https://gitlab.com/LineageOS/issues/android/-/issues/3678). RHVoice erabiltzean hori gertatzen bazaizu, probatu urrats hauek.

1. Instalatu bigarren motor bat, adibidez [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), RHVoice-rekin batera.
2. Ireki berriro **Testutik ahotserako irteera**, aukeratu eSpeak motor lehenetsi gisa eta entzun lagin bat.
3. Ireki RHVoice, deskargatu eta probatu zure hizkuntzako ahots bat eta hautatu RHVoice sistemaren motor lehenetsi gisa.
4. Probatu berriro ahotsa Android-en ezarpenetan eta Organic Maps aplikazioan.

Behin-behineko irtenbide honek erabiltzaile batzuei lagundu die, baina ez ditu testua ahots bihurtzeko arazo guztiak konponduko. Ezarpenak aplikazioa ixten jarraitzen badu, adierazi gailuaren modeloa eta sistemaren bertsioa LineageOS taldeari arazoaren berri ematean. Android-en ezarpenetan lagina entzuten baduzu baina Organic Maps isilik badago, [egiaztatu ahots bidezko argibideen ezarpenak](@/faq/voice/cant-hear-instructions/index.eu.md).
