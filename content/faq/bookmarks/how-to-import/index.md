---
title: "How do I import bookmarks and GPX tracks into Organic Maps?"
description: "Import KML, KMZ, GPX, GeoJSON, and supported Google Takeout files on Android and iOS. Learn how to transfer a list saved as a KMB file from Android to iPhone."
updated: "2026-12-28"
taxonomies:
  faq: ["bookmarks-and-tracks"]
extra:
  order: 30
---

Organic Maps can import KML, KMZ, GPX, and GeoJSON files, including Google Takeout’s **Saved Places.json** in GeoJSON format. Other JSON files may need conversion. See [how to import polygon areas](@/faq/bookmarks/how-to-import/index.md#kml-polygons) below.

Download the file to your device, then use **Open with** or **Share** and choose Organic Maps. You can also open **Bookmarks and Tracks** and tap **Import Bookmarks and Tracks**. On Android, you can select a folder to import supported files from that folder and its subfolders. Android restricts access to some folders. On iOS, select one file at a time. One KMZ backup can contain several lists.

Android also supports KMB files. The iOS file picker doesn’t show them. To move the list to an iPhone, import the KMB file on Android, export the list as a KMZ file, and open the KMZ file on your iPhone.

Check **Bookmarks and Tracks** for the imported list. If the file won’t open, make sure it’s on your device, update the app, and try importing it from within the app. If that fails, [report the problem](@/faq/app/report-a-bug/index.md). Include the file format, the error message, and a sample file without personal data. Check the list before importing again to avoid duplicates.

Learn [how to transfer saved places from Google Maps or MAPS.ME](@/faq/bookmarks/import-from-google-maps-and-mapsme/index.md) or [how to follow an imported GPX track](@/faq/navigation/navigate-gpx-track/index.md).

## Can I import, display, and export polygon areas? {#kml-polygons}

Yes. You can import polygons such as park boundaries or survey areas from KML, KMZ, or GeoJSON files. They appear alongside your saved places and tracks and can have colored outlines, fills, and holes.

Export the list as KMZ or GeoJSON to keep the areas. GPX cannot store polygons, so **Export GPX** is unavailable for any list that contains an area.
