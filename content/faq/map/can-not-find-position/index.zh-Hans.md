---
title: "为什么 Organic Maps 无法定位或定位不准？"
description: "了解 Organic Maps 无法获取 GPS 位置或定位不准时需要检查哪些设置，以及地图上的圆圈和箭头代表什么。"
updated: "2026-12-31"
slug: "应用无法定位到我的位置"
aliases:
  - "/zh-Hans/faq/map/can-not-find-position/"
taxonomies:
  faq: ["位置和指南针"]
extra:
  order: 10
---

开启设备的定位服务，并允许 Organic Maps 使用你的精确位置。走到室外能看到开阔天空的地方，等待设备接收到卫星信号。建筑物和地形可能会遮挡信号。联网有助于加快定位，但 GPS 在没有移动数据的情况下也能工作。

看看设备上的其他地图应用是否也有同样的问题。部分平板电脑没有卫星接收器，请查看你所用型号的规格。了解[当前位置周围的圆圈和箭头代表什么](@/faq/map/can-not-find-position/index.zh-Hans.md#accuracy-circle)。

## Android 定位设置 {#android-location-settings}

在设备的应用权限中，允许 Organic Maps 访问你的位置，并开启**精确位置**（如果有此选项）。在 Android 12 或更高版本上，通常可以在**设置 → 位置信息 → 定位服务 → 定位精度**中找到设备的定位精度设置。在 Android 9–11 上，请查看**位置信息 → 高级 → 定位精度**。在更早的版本上，请在**定位模式**下查找**高精度**。不同厂商的菜单名称可能不同。

如果位置不再更新，请先更新 Organic Maps。2026 年 12 月的版本改进了 Google 定位服务停止响应时的 GPS 恢复机制。如果问题仍然存在，请在应用中打开**设置 → 隐私**。如果已开启 **Google Play 定位服务**，可以尝试关闭。如果定位精度变差，请重新开启。在 F-Droid 版中，此选项默认关闭，即使设备没有兼容的服务也可能显示。

如果问题只在熄屏时出现，请检查[后台录制和定位限制](@/faq/bookmarks/android-track-recording/index.zh-Hans.md)。如果在应用打开时也会出现，请[报告问题](@/faq/app/report-a-bug/index.zh-Hans.md)，并说明设备型号、相关设置和你观察到的现象。

## iPhone 和 iPad 定位设置 {#iphone-and-ipad-location-settings}

打开**设置 → 隐私与安全性 → 定位服务 → Organic Maps**。允许访问位置信息并开启**精确位置**。只有 Wi-Fi + 蜂窝网络机型的 iPad 内置 GPS。

## 当前位置周围的圆圈是什么意思？为什么看到的是圆点而不是箭头？ {#accuracy-circle}

圆圈表示设备估算位置的精度。圆圈越大，精度越低。你的实际位置仍可能在圆圈之外。

如果只有圆点而没有箭头，可能是设备知道自己的位置，但无法确定朝向。单凭圆点并不能说明定位不准。有些设备（包括部分平板电脑）没有指南针。

如果位置正确但箭头指错方向，请参阅[指南针问题排查](@/faq/location/compass-and-orientation/index.zh-Hans.md)。
