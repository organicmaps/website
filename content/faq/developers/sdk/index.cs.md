---
title: "Mohu vložit Organic Maps do vlastní aplikace? Existuje SDK?"
description: "V aplikaci pro Android použijte Organic Maps SDK, prozkoumejte ukázkový kód a seznámte se s licencováním a plány pro iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["pro-vývojáře"]
extra:
  order: 20
---

Ano. Android SDK vám umožňuje přidat funkce Organic Maps do vaší aplikace pro Android, včetně zobrazení mapy, offline vyhledávání, stahování map, záložek a trasování. V [příkladech v organicmaps/sdk-android](https://github.com/organicmaps/sdk-android) uvidíte, jak zobrazit mapu, stáhnout mapy pro offline použití, vyhledávat, plánovat trasu a navigovat.

Pokyny k nastavení a podrobnosti o API najdete v [průvodci integrací Android SDK](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md). SDK se stále vyvíjí, proto při aktualizaci zkontrolujte, zda se API nezměnilo. V plánu je také SDK pro iOS. Mezitím mohou aplikace iOS používat [externí API](@/faq/developers/external-api/index.cs.md) k otevření Organic Maps a výměně informací.

## Mohu znovu využít zdrojový kód Organic Maps? {#license}

Vlastní zdrojový kód projektu je distribuován pod licencí Apache License 2.0. Projděte si [licenci](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) a oznámení pro zahrnuté komponenty v repozitáři. Licence zdrojového kódu je oddělena od licencí pro mapová data a další součásti.
