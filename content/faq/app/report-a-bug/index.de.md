---
title: "Wie melde ich einen Fehler oder sende Protokolle?"
description: "Erfahre, was ein Fehlerbericht bei Organic Maps enthalten sollte, wie du Protokolle sendest und welche Suchbefehle dir bei der Fehlerbehebung helfen können."
updated: "2026-12-31"
taxonomies:
  faq: ["app"]
extra:
  order: 80
---

Öffne unter Android **Einstellungen → Hilfe** oder tippe unter iOS auf die erste Schaltfläche in der unteren Symbolleiste. Wähle **App-Fehler melden**. Du kannst auch eine E-Mail an [support@organicmaps.app](mailto:support@organicmaps.app) senden oder [die GitHub-Issues](https://github.com/organicmaps/organicmaps/issues) durchsuchen und ein neues Issue erstellen, falls das Problem noch nicht gemeldet wurde.

Gib dein Gerätemodell, die Betriebssystemversion und die App-Version an. Beschreibe, was du gemacht hast, was du erwartet hast und was passiert ist. Bei Problemen mit der Karte oder den Routen gib bitte die Koordinaten, das Datum deiner Kartendaten, dein Fortbewegungsmittel und alle relevanten Einstellungen an. Screenshots oder eine kurze Bildschirmaufnahme können hilfreich sein. Wenn sich eine Datei nicht importieren lässt, füge bitte einen kleinen Ausschnitt ohne personenbezogene Daten bei.

Wenn du Protokolle senden musst, aktiviere die Protokollierung in den Organic Maps-Einstellungen unter Android oder iOS und lass das Problem noch einmal auftreten. Überprüfe den Bericht, bevor du ihn über die App sendest. Diagnosedateien und Screenshots können deinen Standort oder andere persönliche Daten enthalten. Deaktiviere die Protokollierung anschließend wieder. Wenn die App unter iOS abgestürzt ist, suche in den Einstellungen für Analysedaten des Geräts nach einem entsprechenden Organic Maps-Absturzbericht.

## Gibt es spezielle Suchbefehle zur Fehlerbehebung? {#debug-commands}

Ja. Gib zum Beispiel `?edits` ein, um den Status deiner lokalen OpenStreetMap-Bearbeitungen zu überprüfen. Manche Befehle verändern die Darstellung der Karte oder die Art und Weise, wie die App Diagnoseinformationen aufzeichnet. Verwende sie nur, wenn du ein bestimmtes Problem beheben möchtest. Manche Änderungen bleiben möglicherweise auch nach einem Neustart der App bestehen.

Schau dir den Befehl in der [aktuellen Liste der Debug-Befehle](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) an oder befolge die Anweisungen, die du zu deinem Problem erhalten hast.

Bei häufigen Problemen schau dir zunächst die Anleitungen zu [App-Abstürzen](@/faq/app/crash/index.de.md), [GPS-Problemen](@/faq/map/can-not-find-position/index.de.md), [Karten-Downloads](@/faq/map/cant-download-maps/index.de.md) oder [unerwarteten Routen](@/faq/navigation/routing-problems/index.de.md) an.
