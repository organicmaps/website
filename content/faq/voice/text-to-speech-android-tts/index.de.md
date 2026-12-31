---
title: "Wie richte ich die Offline-Sprachausgabe unter Android ein?"
description: "Wähle eine Text-to-Speech-Engine auf Android aus, lade eine Stimme herunter und teste sie offline in Organic Maps."
updated: "2026-12-31"
slug: "text-to-speech-auf-android"
aliases:
  - "/de/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["sprachanweisungen"]
extra:
  order: 20
---

<span id="summary"></span><span id="zusammenfassung"></span><span id="instructions"></span><span id="anleitung"></span>Öffne die Android-Einstellungen und suche nach **Text-to-Speech**. Wähle eine installierte Sprachausgabe aus, lade eine Stimme für deine Sprache herunter und spiele eine Hörprobe ab. Wähle in Organic Maps dieselbe Sprache für die Sprachansagen aus und teste die Stimme. Wenn die neue Stimme nach dem Wechsel der System-Sprachausgabe nicht funktioniert, starte Organic Maps neu.

<details id="screenshots">
<summary>Beispiele für Android-Einstellungen</summary>

Diese Screenshots zeigen den Menüpunkt **Barrierefreiheit → Text-to-Speech-Ausgabe** auf einem Android-Gerät. Die Bezeichnungen und Positionen der Menüpunkte variieren je nach Android-Version und Hersteller. Am einfachsten findest du die Einstellung in der Regel, indem du nach **Text-to-Speech** suchst.

| Android-Einstellungen | Einstellungen für Barrierefreiheit |
| --- | --- |
| ![Android-Einstellungen mit hervorgehobener Barrierefreiheit](tts_config_1.png) | ![Barrierefreiheitseinstellungen mit hervorgehobener Text-to-Speech-Ausgabe](tts_config_2.png) |

</details>

## Welche Sprachausgabe-Engines unterstützen meine Sprache? {#engines}

Die verfügbaren Sprachengines und Offline-Sprachpakete variieren je nach Gerät. Du kannst Google Speech Services, die Engine deines Geräteherstellers oder eine Open-Source-Engine wie [RHVoice](https://rhvoice.org/) ausprobieren. RHVoice ist bei [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) und [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) erhältlich. [Öffne RHVoice und lade eine Stimme herunter](https://rhvoice.org/installation/), bevor du sie als System-Engine auswählst.

Nutze die Tabelle unten, um Sprachausgabe-Engines für deine Sprache zu finden. Bevor du eine installierst, überprüfe die aktuelle Liste der Stimmen und ob diese offline funktionieren. Welche Funktionen unterstützt werden, hängt vom Gerät und der Version ab. Einige Einträge beschreiben Funktionen, die für eine zukünftige Version geplant sind.

<details>
<summary>Sprach-Engines nach Sprache vergleichen</summary>

{{ <tts_table lang /> }}

</details>

## Wie teste ich die Sprachfunktion offline? {#testing}

<span id="testen"></span>Trenne dich vor deiner Reise vom Internet. Öffne in Organic Maps **Einstellungen → Sprachanweisungen** und aktiviere die Sprachanweisungen. Wähle eine Sprache aus, die du heruntergeladen hast, überprüfe den Lautstärkeregler und tippe auf **Sprachanweisungen testen (TTS, Text-To-Speech)**. Falls der Test fehlt oder du nichts hörst, versuche, in den Android-Einstellungen eine Hörprobe abzuspielen. Überprüfe die heruntergeladene Stimme, die Medienlautstärke und die Bluetooth-Verbindung. Wenn du die Anweisungen immer noch nicht hören kannst oder sie aufhören, sobald der Bildschirm ausgeschaltet ist, [führe eine Fehlerbehebung für die Sprachanweisungen durch](@/faq/voice/cant-hear-instructions/index.de.md).

<details>
<summary>Beispiel für einen Sprachtest in Organic Maps</summary>

Der Screenshot zeigt die Schaltfläche zum Testen der Sprachanweisungen. In deiner App-Version sieht sie möglicherweise anders aus.

![Einstellungen von Organic Maps, wobei „Sprachansagen testen“ hervorgehoben ist](tts_test.png)

</details>

## Was kann ich tun, wenn die Einstellungen beim Öffnen der Sprachausgabe unter LineageOS abstürzen? {#workarounds}

<span id="problemumgehungen"></span>Ein LineageOS 18.1-Nutzer, bei dem nur eine Text-to-Speech-Engine installiert war, [berichtete von einem Absturz der Einstellungen, als er die Text-to-Speech-Ausgabe geöffnet hat](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Falls das bei RHVoice passiert, probier mal die folgenden Schritte aus.

1. Installiere neben RHVoice eine zweite Sprach-Engine, zum Beispiel [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/).
2. Öffne die **Text-to-Speech-Ausgabe** erneut, wähle „eSpeak“ als bevorzugte Engine aus und spiele ein Beispiel ab.
3. Öffne RHVoice, lade eine Sprachdatei für deine Sprache herunter und teste sie. Wähle anschließend RHVoice als bevorzugte System-Engine aus.
4. Teste die Sprachausgabe in den Android-Einstellungen und bei Organic Maps noch einmal.

Diese Abhilfe hat einigen Nutzern geholfen, löst aber nicht jedes Problem mit der Text-to-Speech-Funktion. Falls es beim Programm „Einstellungen“ zu einem Absturz kommt, gib bitte dein Gerätemodell und deine Systemversion an, wenn du das Problem an LineageOS meldest. Wenn die Hörprobe in den Android-Einstellungen abgespielt wird, Organic Maps aber nichts sagt, [überprüfe die Einstellungen für die Sprachführung](@/faq/voice/cant-hear-instructions/index.de.md).
