---
title: "Může jiná aplikace otevřít Organic Maps a zobrazit místa nebo naplánovat trasu?"
description: "Použijte přímé odkazy a externí API k zobrazení míst, vyhledávání nebo plánování trasy v Organic Maps z jiné aplikace pro Android nebo iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["pro-vývojáře"]
extra:
  order: 10
---

Ano. Jiná aplikace může pomocí externího API otevřít Organic Maps a zobrazit jedno nebo více míst, spustit vyhledávání nebo naplánovat trasu. Například cestovní aplikace může zobrazit doporučené zastávky na mapě. V systému Android může aplikace požádat o výběr bodu na mapě. Aplikace pak obdrží souřadnice.

Vyzkoušejte interaktivní [příklady API a přímých odkazů na omaps.app/api](https://omaps.app/api). Integrační kód a ukázkové aplikace najdete v [organicmaps/api-ios](https://github.com/organicmaps/api-ios) pro Swift a Objective-C a v [organicmaps/api-android](https://github.com/organicmaps/api-android) pro jazyky Java a Kotlin. Tato rozhraní API otevřou nainstalovanou aplikaci Organic Maps. K vložení map do aplikace pro Android použijte [SDK](@/faq/developers/sdk/index.cs.md).
