---
title: "Jak zainstalować Organic Maps w systemie Linux za pomocą narzędzia Flatpak i korzystać z aplikacji?"
description: "Zainstaluj Organic Maps w systemie Linux za pomocą narzędzia Flatpak. Dowiedz się, jak pobierać mapy offline, planować trasy i zarządzać zakładkami na komputerze."
updated: "2026-12-31"
slug: "jak-korzystać-z-wersji-flatpak-aplikacji"
aliases:
  - "/pl/faq/linux/how-to-use-flatpak/"
taxonomies:
  faq: ["linux"]
extra:
  order: 10
---

Po skonfigurowaniu narzędzia Flatpak i repozytorium Flathub wykonaj polecenie `flatpak install flathub app.organicmaps.desktop`. Uruchom Organic Maps z menu aplikacji.

Powiększ mapę za pomocą kółka myszy lub paska narzędzi i pobierz mapy potrzebnych regionów. Możesz też kliknąć **Pobierz mapy** na pasku narzędzi. Po pobraniu mapy działają offline.

Najedź kursorem na przycisk, aby sprawdzić, do czego służy. Najnowsze wersje dla systemu Linux korzystają z GeoClue do ustalania pozycji. Jeśli Twoje środowisko graficzne obsługuje tę funkcję i chcesz widzieć swoją pozycję na mapie, zezwól na dostęp do lokalizacji, gdy pojawi się prośba o zgodę.

Aby zobaczyć podgląd trasy, w menu punktów trasy wybierz opcję **Początek**, przytrzymaj Shift i kliknij lewym przyciskiem myszy punkt startowy na mapie. Wybierz opcję **Meta** (na zrzucie ekranu „Finish point”) i kliknij punkt końcowy, przytrzymując Shift. Aby rozpocząć nawigację z bieżącej pozycji, zacznij od pustej trasy i ustaw tylko cel. Gdy aplikacja ustali Twoją pozycję i wyznaczy trasę, kliknij **Podążaj za trasą**.

![Menu punktów trasy z punktem początkowym, pośrednim i końcowym](nav_points.png)

Kliknij **Wyczyść trasę**, aby usunąć trasę i jej punkty.

![Przycisk Wyczyść trasę na pasku narzędzi](clear_route.png)

Aby wyszukać miejsce, kliknij lupę i wpisz nazwę lub adres.

Aby zapisać zakładkę, przytrzymaj Alt i kliknij wybrane miejsce prawym przyciskiem myszy. Kliknij gwiazdkę na pasku narzędzi, aby wyświetlić zakładki i ślady.

![Przycisk z gwiazdką do wyświetlania zakładek i śladów](view_bookmarks.png)

Aplikacja na komputer jest w wersji beta. Sterowanie i dostępne funkcje różnią się od tych w aplikacjach mobilnych. Chętnie przyjmiemy pomoc w ulepszaniu interfejsu dla systemu Linux.
