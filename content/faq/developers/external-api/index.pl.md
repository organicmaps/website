---
title: "Czy inna aplikacja może otworzyć Organic Maps, aby pokazać miejsca lub zaplanować trasę?"
description: "Użyj linków bezpośrednich (deep links) i zewnętrznego API, aby wyświetlać miejsca, wyszukiwać je lub planować trasę w Organic Maps z poziomu innej aplikacji na Androida lub iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["dla-programistów"]
extra:
  order: 10
---

Tak. Za pomocą zewnętrznego API inna aplikacja może otworzyć Organic Maps i wyświetlić jedno lub więcej miejsc, wyszukać miejsce lub zaplanować trasę. Na przykład aplikacja podróżnicza może pokazać na mapie proponowane miejsca postoju. W systemie Android aplikacja może poprosić Cię o wybranie punktu na mapie, a następnie otrzymać jego współrzędne.

Wypróbuj interaktywne [przykłady użycia API i linków bezpośrednich na omaps.app/api](https://omaps.app/api). Kod integracji i przykładowe aplikacje znajdziesz w [organicmaps/api-ios](https://github.com/organicmaps/api-ios) dla języków Swift i Objective-C oraz w [organicmaps/api-android](https://github.com/organicmaps/api-android) dla języków Java i Kotlin. Te interfejsy API otwierają zainstalowaną aplikację Organic Maps. Aby osadzić mapy w aplikacji na Androida, użyj [pakietu SDK](@/faq/developers/sdk/index.pl.md).
