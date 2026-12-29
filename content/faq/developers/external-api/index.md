---
title: "Can another app open Organic Maps to show places or plan a route?"
description: "Use deep links and the external API to show places, search, or plan a route in Organic Maps from another Android or iOS app."
updated: "2026-11-06"
taxonomies:
  faq: ["developer-integrations"]
extra:
  order: 10
---

Yes. Another app can use the external API to open Organic Maps and show one or more places, run a search, or plan a route. For example, a travel app can show recommended stops on the map. On Android, an app can ask you to select a point on the map. The app then receives the coordinates.

Try the interactive [API and deep link examples at omaps.app/api](https://omaps.app/api). You’ll find integration code and sample apps in [organicmaps/api-ios](https://github.com/organicmaps/api-ios) for Swift and Objective-C and [organicmaps/api-android](https://github.com/organicmaps/api-android) for Java and Kotlin. These APIs open the installed Organic Maps app. To embed maps in an Android app, use the [SDK](@/faq/developers/sdk/index.md).
