---
title: "Czy mogę osadzić Organic Maps we własnej aplikacji? Czy jest dostępny pakiet SDK?"
description: "Użyj pakietu SDK Organic Maps w aplikacji na Androida, zapoznaj się z przykładowym kodem i poznaj warunki licencji oraz plany dotyczące iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["dla-programistów"]
extra:
  order: 20
---

Tak. Dzięki pakietowi SDK dla Androida możesz dodać do swojej aplikacji funkcje Organic Maps, w tym wyświetlanie i pobieranie map, wyszukiwanie offline, zakładki i wyznaczanie tras. [Przykłady w organicmaps/sdk-android](https://github.com/organicmaps/sdk-android) pokazują, jak wyświetlić mapę, pobrać mapy do użytku offline, wyszukać miejsce, zaplanować trasę i rozpocząć nawigację.

Szczegóły konfiguracji i opis API znajdziesz w [instrukcji integracji pakietu SDK dla Androida](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md). Pakiet jest nadal rozwijany, dlatego przy każdej aktualizacji sprawdzaj, co zmieniło się w API. Planujemy też pakiet SDK dla iOS. Na razie aplikacje na iOS mogą korzystać z [zewnętrznego API](@/faq/developers/external-api/index.pl.md), aby otwierać Organic Maps i wymieniać informacje.

## Czy mogę ponownie wykorzystać kod źródłowy Organic Maps? {#license}

Kod źródłowy samego projektu jest udostępniany na licencji Apache License 2.0. Zapoznaj się z [licencją](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) w repozytorium i informacjami dotyczącymi dołączonych komponentów. Licencja na kod źródłowy jest niezależna od licencji na dane mapowe i inne zasoby.
