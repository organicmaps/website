---
title: "其他应用能否打开 Organic Maps 显示地点或规划路线？"
description: "使用深层链接和外部 API，从其他 Android 或 iOS 应用在 Organic Maps 中显示地点、搜索或规划路线。"
updated: "2026-12-31"
taxonomies:
  faq: ["开发者集成"]
extra:
  order: 10
---

可以。其他应用可通过外部 API 打开 Organic Maps，显示一个或多个地点、执行搜索或规划路线。例如，旅行应用可以在地图上显示推荐停靠的地点。在 Android 上，应用可以请你在地图上选择一个点，随后接收该点的坐标。

试试 [omaps.app/api 上的 API 和深层链接交互示例](https://omaps.app/api)。Swift 和 Objective-C 的集成代码及示例应用见 [organicmaps/api-ios](https://github.com/organicmaps/api-ios)，Java 和 Kotlin 的见 [organicmaps/api-android](https://github.com/organicmaps/api-android)。这些 API 会打开已安装的 Organic Maps 应用。如需将地图嵌入 Android 应用，请使用 [SDK](@/faq/developers/sdk/index.zh-Hans.md)。
