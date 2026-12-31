---
title: "Kuidas seadistada Androidis kõnesüntees töötama võrguühenduseta?"
description: "Vali kõnesünteesi mootor Androidis, laadi alla hääl ja testi seda võrguühenduseta Organic Mapsis."
updated: "2026-12-31"
slug: "tekst-kõneks-muutmine-androidis"
aliases:
  - "/et/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="kokkuvote"></span><span id="instructions"></span><span id="juhised"></span>Ava Androidi seaded ja otsi **Kõnesünteesi**. Vali installitud kõnemootor, laadi alla oma keele hääl ja esita näidis. Vali Organic Mapsis hääljuhiste jaoks sama keel ja testi häält. Kui uus hääl pärast süsteemimootori muutmist ei tööta, taaskäivita Organic Mapsi rakendus.

<details id="screenshots">
<summary><span id="ekraanipildid"></span>Androidi seadete kuvade näited</summary>

Need ekraanipildid näitavad **Juurdepääsetavus → Kõnesünteesi väljund** ühes Androidi seadmes. Menüüde nimed ja asukohad sõltuvad Androidi versioonist ja tootjast. Lihtsaim viis seade leidmiseks on tavaliselt otsida **Kõnesünteesi**.

| Androidi seaded | Juurdepääsetavusseaded |
| --- | --- |
| ![Androidi seaded, kus juurdepääsetavus on esile tõstetud](tts_config_1.png) | ![Juurdepääsetavusseaded, kus kõnesünteesi väljund on esile tõstetud](tts_config_2.png) |

</details>

## Millised kõnemootorid toetavad minu keelt? {#engines}

Saadaolevad kõnemootorid ja võrguühenduseta keelepaketid on seadmeti erinevad. Võid proovida Google’i kõneteenuseid, oma seadme tootja mootorit või avatud lähtekoodiga mootorit, näiteks [RHVoice](https://rhvoice.org/). RHVoice on saadaval rakendusepoodides [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) ja [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Ava RHVoice ja laadi alla hääl](https://rhvoice.org/installation/), enne kui valid RHVoice’i süsteemi kõnesünteesi mootoriks.

Kasuta oma keele mootorite leidmiseks allolevat tabelit. Enne mootori installimist kontrolli selle häälte loendit ja seda, kas need töötavad võrguühenduseta. Tugi erineb olenevalt seadmest ja versioonist. Mõned kirjed kirjeldavad tulevase väljalaske jaoks kavandatud funktsioone.

<details>
<summary>Võrdle kõnemootoreid keele järgi</summary>

{{ <tts_table lang /> }}

</details>

## Kuidas testida häält võrguühenduseta? {#testing}

<span id="testimine"></span>Enne reisi katkesta interneti-ühendus. Ava Organic Mapsis **Seadistused → Hääljuhised** ja lülita sisse hääljuhised. Vali allalaaditud keel, kontrolli helitugevuse liugurit ja puuduta valikut **Testi hääljuhised (Kõnesüntees, TTS, Text-To-Speech)**. Kui test puudub või sa ei kuule midagi, proovi Androidi seadetes näidist esitada. Kontrolli allalaaditud häält, meedia helitugevust ja Bluetooth-ühendust. Kui sa ikka ei kuule juhiseid või need peatuvad, kui ekraan on välja lülitatud, [tee hääljuhiste veaotsing](@/faq/voice/cant-hear-instructions/index.et.md).

<details>
<summary>Organic Mapsi hääletesti kuva näide</summary>

Ekraanipildil on hääljuhiste testimise nupp. See võib sinu rakenduse versioonis teistmoodi välja näha.

![Organic Mapsi seaded, kus on esile tõstetud hääljuhiste testimise nupp](tts_test.png)

</details>

## Mida teha, kui LineageOS-is jookseb seadete rakendus kõnesünteesi avamisel kokku? {#workarounds}

<span id="lahendused"></span>LineageOS 18.1 kasutaja, kellel oli installitud ainult üks kõnesünteesi mootor, [teatas, et seadete rakendus jooksis kõnesünteesi väljundi avamisel kokku](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Kui see juhtub RHVoice’iga, proovi järgmisi samme.

1. Installi RHVoice’i kõrvale teine mootor, näiteks [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/).
2. Ava uuesti **Kõnesünteesi väljund**, vali eelistatud mootoriks eSpeak ja esita näidis.
3. Ava RHVoice, laadi alla ja testi oma keele häält, seejärel vali eelistatud süsteemimootoriks RHVoice.
4. Testi kõnet uuesti nii Androidi seadetes kui ka Organic Mapsis.

See lahendus on mõnda kasutajat aidanud, kuid see ei lahenda kõiki kõneks muutmise probleeme. Kui seaded ikka jooksevad kokku, lisa oma seadme mudel ja süsteemi versioon, kui teavitad probleemist LineageOS-i arendajaid. Kui näidist esitatakse Androidi seadetes, kuid Organic Maps vaikib, [kontrolli hääljuhiste seadeid](@/faq/voice/cant-hear-instructions/index.et.md).
