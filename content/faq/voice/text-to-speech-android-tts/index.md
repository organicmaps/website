---
title: "How do I set up offline text-to-speech on Android?"
description: "Choose a text-to-speech engine on Android, download a voice, and test it offline in Organic Maps."
updated: "2026-12-28"
slug: text-to-speech-tts-and-voice-directions-on-android
aliases:
  - /faq/voice/text-to-speech-android-tts/
  - /faq/text-to-speech-android-tts/
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="instructions"></span>Open Android settings and search for **Text-to-speech**. Choose an installed speech engine, download a voice for your language, and play a sample. In Organic Maps, select the same language for voice directions and test the voice. If the new voice doesn’t work after you change the system engine, restart Organic Maps.

<details id="screenshots">
<summary>Example Android settings screens</summary>

These screenshots show **Accessibility → Text-to-speech output** on one Android device. Menu names and locations vary by Android version and manufacturer. The easiest way to find the setting is usually to search for **Text-to-speech**.

| Android settings | Accessibility settings |
| --- | --- |
| ![Android settings with Accessibility highlighted](tts_config_1.png) | ![Accessibility settings with Text-to-speech output highlighted](tts_config_2.png) |

</details>

## Which speech engines support my language? {#engines}

Available speech engines and offline language packs vary by device. You can try Google Speech Services, your device manufacturer’s engine, or an open-source engine such as [RHVoice](https://rhvoice.org/). RHVoice is available from [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) and [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Open RHVoice and download a voice](https://rhvoice.org/installation/) before selecting it as the system engine.

Use the table below to find engines for your language. Before installing one, check its current list of voices and whether they work offline. Support varies by device and version. Some entries describe features planned for a future release.

<details>
<summary>Compare speech engines by language</summary>

{{ <tts_table lang /> }}

</details>

## How do I test the voice offline? {#testing}

Before your trip, disconnect from the internet. In Organic Maps, open **Settings → Voice Instructions** and turn on voice instructions. Choose a language you’ve downloaded, check the volume slider, and tap **Test Voice Directions (TTS, Text-To-Speech)**. If the test is missing or you hear nothing, try playing a sample in Android settings. Check the downloaded voice, media volume, and Bluetooth connection. If you still can’t hear directions or they stop when the screen is off, [troubleshoot voice directions](@/faq/voice/cant-hear-instructions/index.md).

<details>
<summary>Example Organic Maps voice-test screen</summary>

The screenshot shows the button for testing voice directions. It may look different in your version of the app.

![Organic Maps settings with Test Voice Directions highlighted](tts_test.png)

</details>

## What if Settings crashes when I open Text-to-speech on LineageOS? {#workarounds}

A LineageOS 18.1 user with only one text-to-speech engine installed [reported that Settings crashed when they opened Text-to-speech output](https://gitlab.com/LineageOS/issues/android/-/issues/3678). If this happens with RHVoice, try the following steps.

1. Install a second engine, such as [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), alongside RHVoice.
2. Reopen **Text-to-speech output**, choose eSpeak as the preferred engine, and play a sample.
3. Open RHVoice, download and test a voice for your language, then choose RHVoice as the preferred system engine.
4. Test speech in Android settings and Organic Maps again.

This workaround has helped some users, but it won’t solve every text-to-speech problem. If Settings still crashes, include your device model and system version when you report the problem to LineageOS. If the sample plays in Android settings but Organic Maps stays silent, [check the voice guidance settings](@/faq/voice/cant-hear-instructions/index.md).
