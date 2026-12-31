---
title: "如何将书签和 GPX 轨迹导入 Organic Maps？"
description: "在 Android 和 iOS 上导入 KML、KMZ、GPX、GeoJSON 和受支持的 Google Takeout 文件。了解如何将以 KMB 文件保存的列表从 Android 转移到 iPhone。"
updated: "2026-12-31"
slug: "如何导入书签"
aliases:
  - "/zh-Hans/faq/bookmarks/how-to-import/"
taxonomies:
  faq: ["书签和轨迹"]
extra:
  order: 30
---

Organic Maps 可以导入 KML、KMZ、GPX 和 GeoJSON 文件，包括 Google Takeout 导出的 GeoJSON 格式的 **Saved Places.json**。其他 JSON 文件可能需要转换格式。请参阅下文的[如何导入多边形区域](@/faq/bookmarks/how-to-import/index.zh-Hans.md#kml-polygons)。

将文件下载到设备上，然后使用**打开方式**或**分享**，选择 Organic Maps。也可以打开**书签和轨迹**，点按**导入书签和轨迹**。在 Android 上，你可以选择一个文件夹，导入其中及其子文件夹中受支持的文件。Android 会限制对某些文件夹的访问。在 iOS 上，每次只能选择一个文件。一份 KMZ 备份可以包含多个列表。

Android 还支持 KMB 文件，但 iOS 文件选择器不会显示这类文件。如要将列表转移到 iPhone，请先在 Android 上导入 KMB 文件，将列表导出为 KMZ 文件，再在 iPhone 上打开该 KMZ 文件。

在**书签和轨迹**中查找导入的列表。如果文件无法打开，请确认文件已保存在设备上，更新应用，然后尝试从应用内导入。如果仍然失败，请[报告问题](@/faq/app/report-a-bug/index.zh-Hans.md)，并附上文件格式、错误信息和一个不含个人数据的示例文件。再次导入前请检查列表，避免重复导入。

了解[如何从 Google Maps 或 MAPS.ME 转移已保存的地点](@/faq/bookmarks/import-from-google-maps-and-mapsme/index.zh-Hans.md)，或[如何沿导入的 GPX 轨迹导航](@/faq/navigation/navigate-gpx-track/index.zh-Hans.md)。

## 可以导入、显示和导出多边形区域吗？ {#kml-polygons}

可以。你可以从 KML、KMZ 或 GeoJSON 文件中导入多边形，例如公园边界或测绘区域。它们会与已保存的地点和轨迹一起显示，可以带有彩色轮廓、填充色和内部空洞。

如要保留这些区域，请将列表导出为 KMZ 或 GeoJSON。GPX 无法保存多边形，因此只要列表包含区域，**导出为 GPX** 选项就不可用。
