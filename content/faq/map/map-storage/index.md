---
title: "Can I store maps on an SD card?"
description: "Move downloaded maps to an SD card on a compatible Android device and learn how to back up your Organic Maps bookmarks separately."
updated: "2026-12-28"
taxonomies:
  faq: ["map"]
extra:
  order: 30
---

On supported Android devices, open **Settings → Save maps to** and choose a storage location. The options depend on your device and Android version. Wait for all downloads to finish before moving your maps in the app.

A slow or unreliable SD card can cause download errors or slow down the app. If that happens, try internal storage. Back up your files before repairing or replacing the SD card. Formatting the card won’t necessarily fix app crashes.

## Where are map and bookmark files stored? Can I copy maps manually? {#map-files}

Organic Maps stores its files in a folder reserved for the app. The folder’s location and access restrictions depend on your device, Android version, and installation source. Moving maps to an SD card doesn’t back up your bookmarks.

Use **Download Maps** to get maps. Export bookmarks and tracks separately. Copying `.mwm` files into the app’s folder may fail if the map files and related data are incompatible with your app version. If you want to build your own maps, see the [map generation guide](https://github.com/organicmaps/organicmaps/blob/master/tools/python/maps_generator/README.md). For normal updates, you don’t need to build maps or install them manually.

To back up your saved data, [export your bookmarks and tracks](@/faq/bookmarks/how-to-export/index.md). If a download fails, [check your connection and storage](@/faq/map/cant-download-maps/index.md).
