---
title: "Jak skonfigurować syntezę mowy offline w systemie Android?"
description: "Wybierz silnik syntezy mowy w systemie Android, pobierz głos i przetestuj go offline w Organic Maps."
updated: "2026-12-31"
slug: "zamiana-tekstu-na-mowę-na-androidzie"
aliases:
  - "/pl/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["komunikaty-głosowe"]
extra:
  order: 20
---

<span id="summary"></span><span id="podsumowanie"></span><span id="instructions"></span><span id="instrukcje"></span>W ustawieniach systemu Android wyszukaj hasło **Synteza mowy**. Wybierz jeden z zainstalowanych silników syntezy mowy, pobierz głos dla swojego języka i odtwórz próbkę. W Organic Maps wybierz ten sam język wskazówek głosowych i przetestuj głos. Jeśli nowy głos nie działa po zmianie systemowego silnika syntezy mowy, uruchom ponownie Organic Maps.

<details id="screenshots">
<summary><span id="zrzuty-ekranu"></span>Przykładowe ekrany ustawień systemu Android</summary>

Zrzuty ekranu pokazują ustawienie **Dostępność → Wyjście syntezy mowy** na jednym z urządzeń z Androidem. Nazwy i położenie opcji w menu zależą od wersji systemu Android i producenta urządzenia. Zwykle najłatwiej znaleźć tę opcję, wyszukując ustawienia **Syntezy mowy**.

| Ustawienia systemu Android | Ustawienia dostępności |
| --- | --- |
| ![Ustawienia systemu Android z wyróżnioną opcją Dostępność](tts_config_1.png) | ![Ustawienia dostępności z wyróżnioną opcją wyjścia syntezy mowy](tts_config_2.png) |

</details>

## Jakie silniki syntezy mowy obsługują mój język? {#engines}

Dostępność silników syntezy mowy i pakietów językowych do pracy offline zależy od urządzenia. Możesz wypróbować Google Speech Services, silnik producenta urządzenia lub silnik z otwartym kodem źródłowym, taki jak [RHVoice](https://rhvoice.org/). Aplikację RHVoice znajdziesz w [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) i [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). Najpierw [otwórz RHVoice i pobierz głos](https://rhvoice.org/installation/), a następnie wybierz RHVoice jako systemowy silnik syntezy mowy.

W tabeli poniżej znajdziesz silniki syntezy mowy obsługujące Twój język. Przed instalacją sprawdź, jakie głosy są obecnie dostępne i czy działają offline. Obsługa zależy od urządzenia i wersji. Niektóre pozycje opisują funkcje planowane na przyszłe wydania.

<details>
<summary>Porównaj silniki syntezy mowy według języka</summary>

{{ <tts_table lang /> }}

</details>

## Jak przetestować głos offline? {#testing}

<span id="testowanie"></span>Przed podróżą odłącz się od internetu. W Organic Maps otwórz **Ustawienia → Komunikaty głosowe** i włącz wskazówki głosowe. Wybierz pobrany język, sprawdź suwak głośności i wybierz **Testuj wskazówki głosowe (TTS, Text-To-Speech)**. Jeśli nie widzisz opcji testu lub nic nie słyszysz, spróbuj odtworzyć próbkę w ustawieniach systemu Android. Sprawdź pobrany głos, głośność multimediów i połączenie Bluetooth. Jeśli nadal nie słyszysz wskazówek lub milkną one po wyłączeniu ekranu, [sprawdź, jak rozwiązać problemy ze wskazówkami głosowymi](@/faq/voice/cant-hear-instructions/index.pl.md).

<details>
<summary>Przykładowy ekran testu głosu w Organic Maps</summary>

Zrzut ekranu pokazuje przycisk testowania wskazówek głosowych. W Twojej wersji aplikacji może wyglądać inaczej.

![Ustawienia Organic Maps z wyróżnioną opcją testowania wskazówek głosowych](tts_test.png)

</details>

## Co zrobić, jeśli aplikacja Ustawienia zamyka się po otwarciu syntezy mowy w LineageOS? {#workarounds}

<span id="obejscia"></span>Użytkownik LineageOS 18.1, który miał zainstalowany tylko jeden silnik syntezy mowy, [zgłosił, że aplikacja Ustawienia zamykała się przy otwieraniu opcji wyjścia syntezy mowy](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Jeśli ten problem występuje z RHVoice, wypróbuj poniższe rozwiązanie.

1. Obok RHVoice zainstaluj drugi silnik, np. [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/).
2. Ponownie otwórz **Wyjście syntezy mowy**, wybierz eSpeak jako preferowany silnik i odtwórz próbkę.
3. Otwórz RHVoice, pobierz i przetestuj głos dla swojego języka, a następnie wybierz RHVoice jako preferowany silnik systemowy.
4. Ponownie przetestuj mowę w ustawieniach systemu Android i w Organic Maps.

To rozwiązanie pomogło niektórym użytkownikom, ale nie rozwiąże każdego problemu z syntezą mowy. Jeśli aplikacja Ustawienia nadal się zamyka, zgłoś problem twórcom LineageOS, podając model urządzenia i wersję systemu. Jeśli w ustawieniach systemu Android słychać próbkę, ale Organic Maps milczy, [sprawdź ustawienia wskazówek głosowych](@/faq/voice/cant-hear-instructions/index.pl.md).
