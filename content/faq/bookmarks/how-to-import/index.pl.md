---
title: "Jak importować zakładki i ślady GPX do Organic Maps?"
description: "Importuj pliki KML, KMZ, GPX, GeoJSON oraz obsługiwane pliki Google Takeout w systemach Android i iOS. Dowiedz się, jak przenieść listę zapisaną jako plik KMB z urządzenia z Androidem na iPhone’a."
updated: "2026-12-31"
slug: "jak-importować-zakładki"
aliases:
  - "/pl/faq/bookmarks/how-to-import/"
taxonomies:
  faq: ["zakładki-i-trasy"]
extra:
  order: 30
---

Organic Maps może importować pliki KML, KMZ, GPX i GeoJSON, w tym plik **Saved Places.json** z Google Takeout w formacie GeoJSON. Inne pliki JSON mogą wymagać konwersji. Poniżej znajdziesz instrukcję [importowania obszarów w formie wielokątów](@/faq/bookmarks/how-to-import/index.pl.md#kml-polygons).

Pobierz plik na urządzenie, użyj opcji **Otwórz za pomocą** lub **Udostępnij** i wybierz Organic Maps. Możesz też otworzyć sekcję **Zakładki i trasy** i wybrać **Importuj zakładki i trasy**. W systemie Android możesz wybrać folder, aby zaimportować obsługiwane pliki z niego i jego podfolderów. Android ogranicza dostęp do niektórych folderów. W iOS wybieraj po jednym pliku. Jedna kopia zapasowa KMZ może zawierać kilka list.

Android obsługuje również pliki KMB. W systemie iOS nie są one widoczne w oknie wyboru pliku. Aby przenieść listę na iPhone’a, zaimportuj plik KMB w systemie Android, wyeksportuj listę jako plik KMZ i otwórz go na iPhonie.

Poszukaj zaimportowanej listy w sekcji **Zakładki i trasy**. Jeśli nie możesz otworzyć pliku, upewnij się, że znajduje się on na urządzeniu, zaktualizuj aplikację i spróbuj zaimportować go z jej poziomu. Jeśli to nie pomoże, [zgłoś problem](@/faq/app/report-a-bug/index.pl.md). Podaj format pliku i komunikat o błędzie oraz dołącz przykładowy plik bez danych osobowych. Przed ponownym importem sprawdź listę, aby uniknąć duplikatów.

Sprawdź, [jak przenieść zapisane miejsca z Google Maps lub MAPS.ME](@/faq/bookmarks/import-from-google-maps-and-mapsme/index.pl.md) albo [jak podążać za zaimportowanym śladem GPX](@/faq/navigation/navigate-gpx-track/index.pl.md).

## Czy mogę importować, wyświetlać i eksportować obszary w formie wielokątów? {#kml-polygons}

Tak. Z plików KML, KMZ lub GeoJSON możesz importować wielokąty, na przykład granice parków lub obszary pomiarowe. Są widoczne obok zapisanych miejsc i śladów. Mogą mieć kolorowe obrysy, wypełnienia oraz otwory.

Aby zachować obszary, wyeksportuj listę w formacie KMZ lub GeoJSON. Format GPX nie obsługuje wielokątów, więc opcja **Eksport GPX** jest niedostępna dla list zawierających choć jeden obszar.
