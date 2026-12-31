---
title: "可以把 Organic Maps 嵌入自己的应用吗？有 SDK 吗？"
description: "了解如何在 Android 应用中使用 Organic Maps SDK，查看示例代码、许可信息和 iOS 版开发计划。"
updated: "2026-12-31"
taxonomies:
  faq: ["开发者集成"]
extra:
  order: 20
---

可以。通过 Android SDK，你可以为 Android 应用添加 Organic Maps 的地图显示、离线搜索、地图下载、书签和路线规划等功能。[organicmaps/sdk-android 中的示例](https://github.com/organicmaps/sdk-android)展示了如何显示地图、下载离线地图、搜索、规划路线和导航。

请按照 [Android SDK 集成指南](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md)进行配置并了解 API 详情。SDK 仍在不断完善，更新时请检查 API 是否有变动。我们计划推出 iOS SDK。在此之前，iOS 应用可以使用[外部 API](@/faq/developers/external-api/index.zh-Hans.md) 打开 Organic Maps 并交换信息。

## 可以复用 Organic Maps 的源代码吗？ {#license}

项目自身的源代码根据 Apache License 2.0 发布。请查阅代码仓库中的[许可证](https://github.com/organicmaps/organicmaps/blob/master/LICENSE)和所包含组件的声明。源代码的许可证与地图数据和其他资源的许可证相互独立。
