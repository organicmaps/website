---
title: "Jak nahlásit chybu nebo odeslat protokoly?"
description: "Zjistěte, co zahrnout do hlášení o chybě v Organic Maps, jak odeslat protokoly a které vyhledávací příkazy vám mohou pomoci při odstraňování problémů."
updated: "2026-12-31"
taxonomies:
  faq: ["app"]
extra:
  order: 80
---

Otevřete **Nastavení → Nápověda** v systému Android nebo klepněte na první tlačítko na dolní liště v iOS. Vyberte **Nahlásit chybu**. Můžete také odeslat e-mail na [support@organicmaps.app](mailto:support@organicmaps.app) nebo prohledat [hlášení na GitHubu](https://github.com/organicmaps/organicmaps/issues) a vytvořit nové, pokud problém zatím nikdo nenahlásil.

Uveďte model svého zařízení, verzi operačního systému a verzi aplikace. Popište, co jste udělali, co jste očekávali a co se stalo. Při potížích s mapou nebo plánováním trasy uveďte souřadnice, datum vašich mapových dat, způsob dopravy a související nastavení. Snímky obrazovky nebo krátký záznam obrazovky mohou pomoci. Pokud se soubor nepodaří importovat, přiložte malý vzorek bez osobních údajů.

Pokud potřebujete odeslat protokoly, zapněte protokolování v nastavení Organic Maps v systému Android nebo iOS a zopakujte postup, který k problému vedl. Před odesláním z aplikace zkontrolujte hlášení. Diagnostické soubory a snímky obrazovky mohou obsahovat vaši polohu nebo jiné osobní údaje. Po dokončení protokolování vypněte. Pokud aplikace na iOS spadla, hledejte odpovídající hlášení o pádu Organic Maps v nastavení analytických dat zařízení.

## Existují speciální příkazy pro odstraňování problémů? {#debug-commands}

Ano. Například zadejte `?edits` pro kontrolu stavu vašich místních úprav OpenStreetMap. Některé příkazy mění vzhled mapy nebo způsob, jakým aplikace zaznamenává diagnostické informace. Používejte je pouze při odstraňování konkrétního problému. Některé změny mohou přetrvat i po restartu aplikace.

Vyhledejte příkaz v [aktuálním seznamu ladicích příkazů](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) nebo postupujte podle pokynů, které jste obdrželi pro váš problém.

Při běžných potížích začněte návody pro [pády aplikace](@/faq/app/crash/index.cs.md), [problémy s GPS](@/faq/map/can-not-find-position/index.cs.md), [stahování map](@/faq/map/cant-download-maps/index.cs.md) nebo [neočekávané trasy](@/faq/navigation/routing-problems/index.cs.md).
