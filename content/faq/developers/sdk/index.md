---
title: "Can I embed Organic Maps in my own app? Is there an SDK?"
description: "Use the Organic Maps SDK in an Android app, explore sample code, and learn about licensing and plans for iOS."
updated: "2026-11-06"
taxonomies:
  faq: ["developer-integrations"]
extra:
  order: 20
---

Yes. The Android SDK lets you add Organic Maps features to your Android app, including map display, offline search, map downloads, bookmarks, and routing. The [organicmaps/sdk-android examples](https://github.com/organicmaps/sdk-android) show how to display a map, download maps for offline use, search, plan a route, and navigate.

Follow the [Android SDK integration guide](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md) for setup and API details. The SDK is still evolving, so check for API changes when you update it. An iOS SDK is planned. In the meantime, iOS apps can use the [external API](@/faq/developers/external-api/index.md) to open Organic Maps and exchange information.

## Can I reuse the Organic Maps source code? {#license}

The project’s own source code is distributed under the Apache License 2.0. Consult the repository’s [license](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) and the notices for included components. The source-code license is separate from the licenses for map data and other assets.
