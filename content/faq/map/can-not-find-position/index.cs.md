---
title: "Proč se má poloha v Organic Maps nezobrazuje nebo je nepřesná?"
description: "Zjistěte, co je třeba zkontrolovat, pokud Organic Maps nenajde vaši GPS polohu nebo ji zobrazuje nepřesně, a co znamenají kruh a šipka na mapě."
updated: "2026-12-31"
slug: "aplikace-nemůže-najít-moji-polohu-na-mapě"
aliases:
  - "/cs/faq/map/can-not-find-position/"
taxonomies:
  faq: ["poloha-a-kompas"]
extra:
  order: 10
---

Zapněte služby pro určení polohy na svém zařízení a povolte Organic Maps používání vaší přesné polohy. Vyjděte ven, kde máte volný výhled na oblohu, a počkejte, až vaše zařízení zachytí signál satelitů. Budovy a terén mohou signál blokovat. Připojení k internetu může pomoci vašemu zařízení najít polohu rychleji, ale GPS funguje i bez mobilních dat.

Zkontrolujte, zda má jiná mapová aplikace na vašem zařízení stejný problém. Některé tablety nemají vestavěný satelitní přijímač, proto si zkontrolujte specifikace vašeho modelu. Zjistěte, [co znamenají kruh a šipka kolem vaší polohy](@/faq/map/can-not-find-position/index.cs.md#accuracy-circle).

## Nastavení polohy v systému Android {#android-location-settings}

V oprávněních aplikací vašeho zařízení povolte Organic Maps používání vaší polohy a zapněte **Přesná poloha**, pokud je tato možnost k dispozici. V systému Android 12 a novějších verzích obvykle najdete nastavení přesnosti zařízení v sekci **Nastavení → Poloha → Služby pro určení polohy → Přesnost polohy**. V systému Android 9–11 hledejte v sekci **Poloha → Rozšířená nastavení → Přesnost polohy**. Ve starších verzích hledejte **Vysoká přesnost** v sekci **Režim polohy**. Názvy položek v menu se liší podle výrobce.

Pokud se vaše poloha přestane aktualizovat, nejprve aktualizujte Organic Maps. Aktualizace z prosince 2026 zlepšila obnovení určování polohy pomocí GPS, když služba pro určení polohy Google přestane reagovat. Pokud problém přetrvává, otevřete v aplikaci **Nastavení → Soukromí**. Pokud jsou **Služby určování polohy Google Play** zapnuté, zkuste je vypnout. Pokud se přesnost zhorší, zapněte je znovu. Ve verzi z F-Droid je tato možnost ve výchozím nastavení vypnutá a může se zobrazit i v případě, že vaše zařízení nemá kompatibilní službu.

Pokud se problém objevuje pouze při vypnuté obrazovce, zkontrolujte [záznam na pozadí a omezení polohy](@/faq/bookmarks/android-track-recording/index.cs.md). Pokud se to děje i při otevřené aplikaci, [nahlaste problém](@/faq/app/report-a-bug/index.cs.md) a uveďte model svého zařízení, nastavení a to, co jste pozorovali.

## Nastavení polohy na iPhonu a iPadu {#iphone-and-ipad-location-settings}

Otevřete **Nastavení → Soukromí a zabezpečení → Služby pro určení polohy → Organic Maps**. Povolte přístup k poloze a zapněte možnost **Přesná poloha**. Vestavěný přijímač GPS mají pouze modely iPad Wi-Fi + Cellular.

## Co znamená kruh kolem mé polohy? Proč vidím tečku místo šipky? {#accuracy-circle}

Kruh ukazuje, jak přesně vaše zařízení dokáže odhadnout vaši polohu. Větší kruh znamená nižší přesnost. Vaše skutečná poloha může stále ležet mimo kruh.

Tečka bez šipky může znamenat, že vaše zařízení zná svou polohu, ale nedokáže určit, kterým směrem je orientováno. Samotná tečka neznamená, že poloha je nepřesná. Některá zařízení, včetně některých tabletů, nemají kompas.

Pokud je vaše poloha správná, ale šipka ukazuje špatným směrem, viz [odstraňování problémů s kompasem](@/faq/location/compass-and-orientation/index.cs.md).
