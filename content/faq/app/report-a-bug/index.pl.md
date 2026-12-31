---
title: "Jak zgłosić błąd lub wysłać logi?"
description: "Dowiedz się, co podać w zgłoszeniu błędu w Organic Maps, jak wysłać logi i które polecenia wyszukiwania mogą pomóc w rozwiązaniu problemu."
updated: "2026-12-31"
taxonomies:
  faq: ["aplikacja"]
extra:
  order: 80
---

W systemie Android otwórz **Ustawienia → Pomoc**, a w iOS stuknij pierwszy przycisk na dolnym pasku narzędzi. Wybierz **Zgłoś błąd**. Możesz też napisać na adres [support@organicmaps.app](mailto:support@organicmaps.app) lub przeszukać [zgłoszenia w serwisie GitHub](https://github.com/organicmaps/organicmaps/issues) i dodać nowe, jeśli nikt jeszcze nie zgłosił tego problemu.

Podaj model urządzenia, wersję systemu operacyjnego i wersję aplikacji. Opisz wykonane czynności, oczekiwany wynik i to, co się stało. W przypadku problemów z mapą lub wyznaczaniem trasy podaj współrzędne, datę danych mapy, sposób przemieszczania się i istotne ustawienia. Pomocne mogą być zrzuty ekranu lub krótkie nagranie ekranu. Jeśli nie możesz zaimportować pliku, dołącz mały plik przykładowy bez danych osobowych.

Jeśli musisz wysłać logi, włącz zapisywanie logów w ustawieniach Organic Maps w systemie Android lub iOS i odtwórz problem. Przejrzyj raport przed wysłaniem go z aplikacji. Pliki diagnostyczne i zrzuty ekranu mogą zawierać Twoją lokalizację lub inne dane osobowe. Po zakończeniu wyłącz zapisywanie logów. Jeśli aplikacja uległa awarii na iOS, poszukaj pasującego raportu awarii Organic Maps w ustawieniach danych analitycznych urządzenia.

## Czy są specjalne polecenia wyszukiwania ułatwiające rozwiązywanie problemów? {#debug-commands}

Tak. Na przykład wpisz `?edits`, aby sprawdzić stan lokalnych zmian w OpenStreetMap. Niektóre polecenia zmieniają wygląd mapy lub sposób, w jaki aplikacja zapisuje informacje diagnostyczne. Używaj ich tylko przy rozwiązywaniu konkretnego problemu. Niektóre zmiany mogą się utrzymać po ponownym uruchomieniu aplikacji.

Znajdź polecenie na [aktualnej liście poleceń diagnostycznych](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) lub postępuj zgodnie z otrzymanymi wskazówkami dotyczącymi Twojego problemu.

W przypadku częstych problemów zacznij od poradników dotyczących [awarii aplikacji](@/faq/app/crash/index.pl.md), [problemów z GPS](@/faq/map/can-not-find-position/index.pl.md), [pobierania map](@/faq/map/cant-download-maps/index.pl.md) lub [niespodziewanych tras](@/faq/navigation/routing-problems/index.pl.md).
