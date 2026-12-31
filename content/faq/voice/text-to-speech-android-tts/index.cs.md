---
title: "Jak nastavím offline převod textu na řeč v systému Android?"
description: "Vyberte syntetizátor řeči v systému Android, stáhněte hlas a otestujte ho offline v Organic Maps."
updated: "2026-12-31"
slug: "převod-textu-na-řeč-v-systému-android"
aliases:
  - "/cs/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="shrnuti"></span><span id="instructions"></span><span id="pokyny"></span>Otevřete nastavení systému Android a vyhledejte **Převod textu na řeč**. Vyberte nainstalovaný syntetizátor řeči, stáhněte hlas pro svůj jazyk a přehrajte ukázku. V Organic Maps vyberte stejný jazyk pro hlasové pokyny a otestujte hlas. Pokud nový hlas po změně systémového syntetizátoru nefunguje, restartujte Organic Maps.

<details id="screenshots">
<summary><span id="snimky-obrazovky"></span>Ukázkové obrazovky nastavení systému Android</summary>

Tyto snímky obrazovky zobrazují **Přístupnost → Výstup převodu textu na řeč** na jednom zařízení se systémem Android. Názvy a umístění položek v menu se liší podle verze systému Android a výrobce. Nejjednodušším způsobem, jak nastavení najít, je obvykle vyhledat **Převod textu na řeč**.

| Nastavení systému Android | Nastavení přístupnosti |
| --- | --- |
| ![Nastavení systému Android se zvýrazněnou přístupností](tts_config_1.png) | ![Nastavení přístupnosti se zvýrazněným výstupem převodu textu na řeč](tts_config_2.png) |

</details>

## Které syntetizátory řeči podporují můj jazyk? {#engines}

Dostupné syntetizátory řeči a offline jazykové balíčky se liší podle zařízení. Můžete zkusit Google Speech Services, syntetizátor od výrobce vašeho zařízení nebo syntetizátor s otevřeným zdrojovým kódem, jako je [RHVoice](https://rhvoice.org/). RHVoice je k dispozici v [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) a [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). Než RHVoice nastavíte jako systémový syntetizátor, [otevřete RHVoice a stáhněte hlas](https://rhvoice.org/installation/).

V tabulce níže najdete syntetizátory řeči pro svůj jazyk. Před instalací se podívejte na aktuální seznam hlasů a ověřte, zda fungují offline. Podpora se liší podle zařízení a verze. Některé položky popisují funkce plánované pro budoucí vydání.

<details>
<summary>Porovnejte syntetizátory řeči podle jazyka</summary>

{{ <tts_table lang /> }}

</details>

## Jak otestuji hlas offline? {#testing}

<span id="testovani"></span>Před cestou se odpojte od internetu. V Organic Maps otevřete **Nastavení → Hlasové instrukce** a zapněte hlasové pokyny. Vyberte jazyk, který jste stáhli, zkontrolujte posuvník hlasitosti a klepněte na **Otestovat hlasové pokyny (TTS, Text-To-Speech)**. Pokud test chybí nebo neslyšíte nic, zkuste přehrát ukázku v nastavení systému Android. Zkontrolujte stažený hlas, hlasitost médií a připojení Bluetooth. Pokud pokyny stále neslyšíte nebo se při vypnutí obrazovky přeruší, [zkuste vyřešit potíže s hlasovými pokyny](@/faq/voice/cant-hear-instructions/index.cs.md).

<details>
<summary>Ukázková obrazovka testu hlasu v Organic Maps</summary>

Snímek obrazovky zobrazuje tlačítko pro testování hlasových pokynů. Ve vaší verzi aplikace může vypadat jinak.

![Nastavení Organic Maps se zvýrazněnou položkou Test hlasových navigačních pokynů](tts_test.png)

</details>

## Co dělat, když se při otevření převodu textu na řeč v LineageOS ukončí aplikace Nastavení? {#workarounds}

<span id="reseni"></span>Uživatel LineageOS 18.1 s jedním nainstalovaným syntetizátorem řeči [nahlásil, že při otevření výstupu převodu textu na řeč spadla aplikace Nastavení](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Pokud se to stane s RHVoice, zkuste následující kroky.

1. Nainstalujte druhý syntetizátor řeči, například [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), vedle RHVoice.
2. Znovu otevřete **Výstup převodu textu na řeč**, vyberte eSpeak jako preferovaný syntetizátor a přehrajte ukázku.
3. Otevřete RHVoice, stáhněte a otestujte hlas pro svůj jazyk, poté vyberte RHVoice jako preferovaný systémový syntetizátor.
4. Otestujte řeč v nastavení systému Android a znovu v Organic Maps.

Toto řešení pomohlo některým uživatelům, ale nevyřeší všechny problémy s převodem textu na řeč. Pokud aplikace Nastavení stále padá, při hlášení problému vývojářům LineageOS uveďte model zařízení a verzi systému. Pokud se ukázka přehraje v nastavení systému Android, ale z Organic Maps se neozývá žádný zvuk, [zkontrolujte nastavení hlasových pokynů](@/faq/voice/cant-hear-instructions/index.cs.md).
