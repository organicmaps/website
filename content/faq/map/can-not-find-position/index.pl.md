---
title: "Dlaczego Organic Maps nie pokazuje mojej pozycji lub wskazuje ją niedokładnie?"
description: "Dowiedz się, co sprawdzić, gdy Organic Maps nie może ustalić Twojej pozycji na podstawie sygnału GPS lub pokazuje ją niedokładnie, oraz co oznaczają kółko i strzałka na mapie."
updated: "2026-12-31"
slug: "aplikacja-nie-może-określić-mojej-lokalizacji"
aliases:
  - "/pl/faq/map/can-not-find-position/"
taxonomies:
  faq: ["lokalizacja-i-kompas"]
extra:
  order: 10
---

Włącz usługi lokalizacyjne na urządzeniu i zezwól aplikacji Organic Maps na dostęp do dokładnej lokalizacji. Wyjdź na otwartą przestrzeń z nieprzesłoniętym widokiem nieba i poczekaj, aż urządzenie odbierze sygnał satelitarny. Budynki i ukształtowanie terenu mogą blokować sygnał. Połączenie z internetem może przyspieszyć ustalanie pozycji, ale GPS działa także bez transmisji danych komórkowych.

Sprawdź, czy problem występuje również w innej aplikacji z mapami na tym samym urządzeniu. Niektóre tablety nie mają odbiornika satelitarnego, więc sprawdź specyfikację swojego modelu. Dowiedz się, [co oznaczają kółko i strzałka wokół Twojej pozycji](@/faq/map/can-not-find-position/index.pl.md#accuracy-circle).

## Ustawienia lokalizacji w systemie Android {#android-location-settings}

W ustawieniach uprawnień aplikacji na urządzeniu zezwól Organic Maps na dostęp do lokalizacji i włącz **Dokładną lokalizację**, jeśli jest dostępna. W systemie Android 12 lub nowszym ustawienia dokładności zwykle znajdziesz w sekcji **Ustawienia → Lokalizacja → Usługi lokalizacji → Dokładność lokalizacji**. W systemie Android 9–11 poszukaj ich w sekcji **Lokalizacja → Zaawansowane → Dokładność lokalizacji**. W starszych wersjach poszukaj opcji **Wysoka dokładność** w sekcji **Tryb lokalizacji**. Nazwy menu zależą od producenta.

Jeśli Twoja pozycja przestała się aktualizować, najpierw zaktualizuj Organic Maps. W wersji z grudnia 2026 roku usprawniliśmy przywracanie działania GPS, gdy usługa lokalizacji Google przestaje odpowiadać. Jeśli problem nie ustępuje, otwórz w aplikacji **Ustawienia → Prywatność**. Jeśli opcja **Usługi lokalizacyjne Google Play** jest włączona, spróbuj ją wyłączyć. Włącz ją ponownie, jeśli dokładność się pogorszy. W wersji z F-Droid ta opcja jest domyślnie wyłączona i może się pojawiać nawet na urządzeniu bez zgodnej usługi.

Jeśli problem występuje tylko przy wyłączonym ekranie, sprawdź [nagrywanie w tle i ograniczenia dostępu do lokalizacji](@/faq/bookmarks/android-track-recording/index.pl.md). Jeśli występuje też przy otwartej aplikacji, [zgłoś problem](@/faq/app/report-a-bug/index.pl.md), podaj model urządzenia i ustawienia oraz opisz objawy.

## Ustawienia lokalizacji na iPhonie i iPadzie {#iphone-and-ipad-location-settings}

Otwórz **Ustawienia → Prywatność i bezpieczeństwo → Usługi lokalizacji → Organic Maps**. Włącz dostęp do lokalizacji i **Dokładną lokalizację**. Tylko modele iPada w wersji Wi-Fi + Cellular mają wbudowany odbiornik GPS.

## Co oznacza kółko wokół mojej pozycji? Dlaczego widzę kropkę zamiast strzałki? {#accuracy-circle}

Kółko pokazuje, z jaką dokładnością urządzenie może oszacować Twoją pozycję. Im większe kółko, tym mniejsza dokładność. Twoja rzeczywista pozycja może się znaleźć nawet poza kółkiem.

Kropka bez strzałki może oznaczać, że urządzenie zna swoją pozycję, ale nie potrafi określić, w którą stronę jest skierowane. Sama kropka nie oznacza, że pozycja jest niedokładna. Niektóre urządzenia, w tym część tabletów, nie mają kompasu.

Jeśli Twoja pozycja jest prawidłowa, ale strzałka wskazuje niewłaściwy kierunek, sprawdź, [jak rozwiązać problemy z kompasem](@/faq/location/compass-and-orientation/index.pl.md).
