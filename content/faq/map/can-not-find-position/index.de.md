---
title: "Warum fehlt mein Standort in Organic Maps oder ist er ungenau?"
description: "Erfahre, was du überprüfen solltest, wenn Organic Maps deinen GPS-Standort nicht finden kann oder ihn ungenau anzeigt, und was der Kreis und der Pfeil auf der Karte bedeuten."
updated: "2026-12-31"
slug: "die-app-kann-meinen-standort-nicht-bestimmen-oder-zeigt-einen-falschen-standort-an"
aliases:
  - "/de/faq/map/can-not-find-position/"
  - "/de/faq/map/die-app-kann-meinen-standort-nicht-bestimmen/"
taxonomies:
  faq: ["standort-und-kompass"]
extra:
  order: 10
---

Aktiviere die Ortungsdienste auf deinem Gerät und erlaube Organic Maps, deinen genauen Standort zu nutzen. Geh nach draußen, wo du freie Sicht auf den Himmel hast, und warte, bis dein Gerät ein Satellitensignal empfängt. Gebäude und Gelände können das Signal blockieren. Eine Internetverbindung kann deinem Gerät helfen, seine Position schneller zu bestimmen, aber GPS funktioniert auch ohne mobile Daten.

Prüfe, ob eine andere Karten-App auf deinem Gerät das gleiche Problem hat. Manche Tablets haben keinen Satellitenempfänger – schau dir also die technischen Daten deines Modells an. Erfahre, [was der Kreis und der Pfeil um deinen Standort herum bedeuten](@/faq/map/can-not-find-position/index.de.md#accuracy-circle).

## Standort-Einstellungen bei Android {#android-location-settings}

Erlaube Organic Maps in den App-Berechtigungen deines Geräts, deinen Standort zu nutzen, und aktiviere **Präziser Standort**, falls verfügbar. Unter Android 12 oder höher findest du die Genauigkeitseinstellungen des Geräts in der Regel unter **Einstellungen → Standort → Standortdienste → Standortgenauigkeit**. Bei Android 9–11 suchst du unter **Standort → Erweitert → Standortgenauigkeit**. Bei älteren Versionen suchst du unter **Standortmodus** nach **Hohe Genauigkeit**. Die Menünamen variieren je nach Hersteller.

Wenn sich dein Standort auf der Karte nicht mehr ändert, bring zunächst Organic Maps auf den neuesten Stand. Mit der Version vom Dezember 2026 wurde die GPS-Wiederherstellung verbessert, wenn der Standortdienst von Google nicht mehr reagiert. Wenn das Problem weiterhin besteht, öffne in der App **Einstellungen → Privatsphäre**. Wenn **Google Play-Standortdienste** aktiviert ist, versuche, diese Funktion zu deaktivieren. Schalte sie wieder ein, falls die Genauigkeit nachlässt. In der F-Droid-Version ist diese Option standardmäßig deaktiviert und wird möglicherweise auch dann angezeigt, wenn dein Gerät keinen kompatiblen Dienst hat.

Wenn das Problem nur auftritt, wenn der Bildschirm ausgeschaltet ist, überprüfe [die Hintergrundaufzeichnung und die Standortbeschränkungen](@/faq/bookmarks/android-track-recording/index.de.md). Wenn es auch bei geöffneter App auftritt, [melde das Problem](@/faq/app/report-a-bug/index.de.md) und gib dabei dein Gerätemodell, die Einstellungen und deine Beobachtungen an.

## Standort-Einstellungen für iPhone und iPad {#iphone-and-ipad-location-settings}

Öffne **Einstellungen → Datenschutz & Sicherheit → Ortungsdienste → Organic Maps**. Aktiviere den Zugriff auf den Standort und **Präziser Standort**. Nur iPad-Modelle mit WLAN und Mobilfunk verfügen über ein integriertes GPS.

## Was bedeutet der Kreis um meinen Standort? Warum sehe ich einen Punkt statt eines Pfeils? {#accuracy-circle}

Der Kreis zeigt an, wie genau dein Gerät deinen Standort schätzen kann. Ein größerer Kreis bedeutet geringere Genauigkeit. Dein tatsächlicher Standort kann trotzdem außerhalb des Kreises liegen.

Ein Punkt ohne Pfeil kann bedeuten, dass dein Gerät zwar seine Position kennt, aber nicht erkennen kann, in welche Richtung es zeigt. Der Punkt allein bedeutet nicht, dass die Position ungenau ist. Manche Geräte, darunter auch einige Tablets, haben keinen Kompass.

Wenn deine Position stimmt, der Pfeil aber in die falsche Richtung zeigt, lies dir die Tipps [zur Fehlerbehebung beim Kompass](@/faq/location/compass-and-orientation/index.de.md) durch.
