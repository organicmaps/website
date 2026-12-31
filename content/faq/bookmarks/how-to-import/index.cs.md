---
title: "Jak importuji záložky a stopy GPX do Organic Maps?"
description: "Importujte soubory KML, KMZ, GPX, GeoJSON a podporované soubory Google Takeout v systémech Android a iOS. Zjistěte, jak přenést seznam uložený jako soubor KMB ze zařízení s Androidem do iPhonu."
updated: "2026-12-31"
slug: "jak-importovat-záložky-a-stopy-ve-formátu-kml-kmz-kmb-geojson-json-nebo-gpx"
aliases:
  - "/cs/faq/bookmarks/how-to-import/"
  - "/cs/faq/bookmarks/jak-importovat-záložky-a-stopy-ve-formátu-kml-kmz-kmb-nebo-gpx/"
taxonomies:
  faq: ["bookmarks-and-tracks"]
extra:
  order: 30
---

Organic Maps umí importovat soubory KML, KMZ, GPX a GeoJSON, včetně **Saved Places.json** ze služby Google Takeout ve formátu GeoJSON. Ostatní soubory JSON mohou vyžadovat konverzi. Níže se dozvíte, [jak importovat polygonální oblasti](@/faq/bookmarks/how-to-import/index.cs.md#kml-polygons).

Stáhněte si soubor do zařízení, poté použijte **Otevřít v** nebo **Sdílet** a vyberte Organic Maps. Můžete také otevřít **Záložky a stopy** a klepnout na **Import záložek a stop**. V systému Android můžete vybrat složku a importovat podporované soubory z ní i z jejích podsložek. Android omezuje přístup k některým složkám. V iOS vybírejte soubory po jednom. Jedna záloha KMZ může obsahovat více seznamů.

Android také podporuje soubory KMB. Výběr souborů v iOS je nezobrazuje. Chcete-li přenést seznam do iPhonu, importujte soubor KMB v systému Android, exportujte seznam jako soubor KMZ a otevřete soubor KMZ na vašem iPhonu.

V části **Záložky a stopy** vyhledejte importovaný seznam. Pokud se soubor nedá otevřít, ujistěte se, že je na vašem zařízení, aktualizujte aplikaci a zkuste ho importovat přímo z aplikace. Pokud to selže, [nahlaste problém](@/faq/app/report-a-bug/index.cs.md). Uveďte formát souboru, chybovou zprávu a ukázkový soubor bez osobních údajů. Před opětovným importem zkontrolujte seznam, abyste předešli duplicitám.

Zjistěte, [jak přenést uložená místa z Google Maps nebo MAPS.ME](@/faq/bookmarks/import-from-google-maps-and-mapsme/index.cs.md) nebo [jak sledovat importovanou GPX stopu](@/faq/navigation/navigate-gpx-track/index.cs.md).

## Mohu importovat, zobrazit a exportovat polygonální oblasti? {#kml-polygons}

Ano. Můžete importovat polygony, jako jsou hranice parků nebo oblasti průzkumu, ze souborů KML, KMZ nebo GeoJSON. Zobrazí se vedle vašich uložených míst a stop a mohou mít barevné obrysy, výplně a díry.

Exportujte seznam jako KMZ nebo GeoJSON, abyste si oblasti zachovali. GPX nemůže polygony ukládat, takže **Export GPX** není k dispozici pro žádný seznam obsahující oblast.
