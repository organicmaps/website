---
title: "Comment importer des signets et des traces GPX dans Organic Maps ?"
description: "Importe des fichiers KML, KMZ, GPX, GeoJSON et les fichiers Google Takeout pris en charge sur Android et iOS. Découvre comment transférer une liste enregistrée au format KMB d'un Android vers un iPhone."
updated: "2026-12-31"
slug: "comment-importer-des-signets"
aliases:
  - "/fr/faq/bookmarks/how-to-import/"
taxonomies:
  faq: ["signets-et-parcours"]
extra:
  order: 30
---

Organic Maps peut importer des fichiers KML, KMZ, GPX et GeoJSON, y compris le fichier **Saved Places.json** de Google Takeout au format GeoJSON. D'autres fichiers JSON peuvent nécessiter une conversion. Découvre ci-dessous [comment importer des zones polygonales](@/faq/bookmarks/how-to-import/index.fr.md#kml-polygons).

Télécharge le fichier sur ton appareil, puis utilise **Ouvrir avec** ou **Partager** et choisis Organic Maps. Tu peux aussi ouvrir **Signets et parcours** et appuyer sur **Importer des signets et des parcours**. Sur Android, tu peux sélectionner un dossier pour importer les fichiers pris en charge à partir de ce dossier et de ses sous-dossiers. Android limite l'accès à certains dossiers. Sur iOS, sélectionne un fichier à la fois. Une sauvegarde KMZ peut contenir plusieurs listes.

Android prend également en charge les fichiers KMB. Le sélecteur de fichiers iOS ne les affiche pas. Pour transférer la liste sur un iPhone, importe le fichier KMB sur Android, exporte la liste au format KMZ, puis ouvre le fichier KMZ sur ton iPhone.

Vérifie **Signets et parcours** de la liste importée. Si le fichier ne s'ouvre pas, assure-toi qu'il se trouve bien sur ton appareil, mets l'appli à jour, puis essaie de l'importer depuis l'appli. Si ça ne marche toujours pas, [signale le problème](@/faq/app/report-a-bug/index.fr.md). Indique le format du fichier, le message d'erreur et joins un exemple de fichier ne contenant pas de données personnelles. Vérifie la liste avant de relancer l'importation pour éviter les doublons.

Découvre [comment transférer des lieux enregistrés depuis Google Maps ou MAPS.ME](@/faq/bookmarks/import-from-google-maps-and-mapsme/index.fr.md), ou [comment suivre une trace GPX importée](@/faq/navigation/navigate-gpx-track/index.fr.md).

## Puis-je importer, afficher et exporter des zones polygonales ? {#kml-polygons}

Oui. Tu peux importer des polygones, comme les limites d'un parc ou des zones d'arpentage, à partir de fichiers KML, KMZ ou GeoJSON. Ils s'affichent à côté de tes lieux et traces enregistrés et peuvent comporter des contours colorés, des remplissages et des trous.

Exporte la liste au format KMZ ou GeoJSON pour conserver les zones. Le format GPX ne permet pas de stocker des polygones ; l’option **Exporter GPX** n'est donc pas disponible pour les listes contenant une zone.
