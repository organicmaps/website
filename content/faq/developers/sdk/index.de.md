---
title: "Kann ich Organic Maps in meine eigene App einbinden? Gibt es ein SDK?"
description: "Nutze das Organic Maps SDK in einer Android-App, schau dir Beispielcode an und informiere dich über Lizenzen und Tarife für iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["für-entwickler"]
extra:
  order: 20
---

Ja. Mit dem Android SDK kannst du deiner Android-App Funktionen von Organic Maps hinzufügen, darunter Kartenanzeige, Offline-Suche, Kartendownloads, Lesezeichen und Routenplanung. Die [Beispiele unter organicmaps/sdk-android](https://github.com/organicmaps/sdk-android) zeigen, wie man eine Karte anzeigt, Karten für die Offline-Nutzung herunterlädt, sucht, eine Route plant und navigiert.

Befolge die [Anleitung zur Integration des Android-SDK](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md) für die Einrichtung und Details zur API. Das SDK wird ständig weiterentwickelt, daher solltest du bei Updates auf Änderungen an der API achten. Ein iOS-SDK ist geplant. Bis dahin können iOS-Apps die [externe API](@/faq/developers/external-api/index.de.md) nutzen, um Organic Maps zu öffnen und Informationen auszutauschen.

## Darf ich den Quellcode von Organic Maps weiterverwenden? {#license}

Der Quellcode des Projekts wird unter der Apache-Lizenz 2.0 verbreitet. Lies dir die [Lizenz](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) des Repositorys und die Hinweise zu den enthaltenen Komponenten durch. Die Lizenz für den Quellcode gilt unabhängig von den Lizenzen für Kartendaten und andere Inhalte.
