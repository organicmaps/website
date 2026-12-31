---
title: "Kann eine andere App Organic Maps öffnen, um Orte anzuzeigen oder eine Route zu planen?"
description: "Nutze Deep Links und die externe API, um in Organic Maps von einer anderen Android- oder iOS-App aus Orte anzuzeigen, zu suchen oder eine Route zu planen."
updated: "2026-12-31"
taxonomies:
  faq: ["für-entwickler"]
extra:
  order: 10
---

Ja. Eine andere App kann die externe API nutzen, um Organic Maps zu öffnen und einen oder mehrere Orte anzuzeigen, eine Suche durchzuführen oder eine Route zu planen. Eine Reise-App kann zum Beispiel empfohlene Zwischenstopps auf der Karte anzeigen. Auf Android kann eine App dich auffordern, einen Punkt auf der Karte auszuwählen. Die App erhält dann die Koordinaten.

Probier die interaktiven [API- und Deep-Link-Beispiele unter omaps.app/api](https://omaps.app/api) aus. Integrationscode und Beispiel-Apps findest du unter [organicmaps/api-ios](https://github.com/organicmaps/api-ios) für Swift und Objective-C sowie unter [organicmaps/api-android](https://github.com/organicmaps/api-android) für Java und Kotlin. Diese APIs öffnen die installierte Organic Maps-App. Um Karten in eine Android-App einzubetten, nutze das [SDK](@/faq/developers/sdk/index.de.md).
