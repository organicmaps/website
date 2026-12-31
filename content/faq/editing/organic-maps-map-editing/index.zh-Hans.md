---
title: "OpenStreetMap 是什么？如何添加或更正地点？"
description: "了解如何在 Organic Maps 中添加或更正地点、向 OpenStreetMap 上传离线编辑，以及排查编辑和上传问题。"
updated: "2026-12-31"
slug: "如何在有机地图中编辑地图"
aliases:
  - "/zh-Hans/faq/editing/organic-maps-map-editing/"
taxonomies:
  faq: ["地图编辑"]
extra:
  order: 20
---

[OpenStreetMap](https://www.openstreetmap.org/) 是由贡献者共同维护的全球地图数据库。Organic Maps 利用这些数据来显示地点、道路和小径，并规划路线。你对 OpenStreetMap 的贡献有助于改进 Organic Maps 和其他使用相同数据的应用。

按以下步骤添加地点或更正地点详情。

1. 更新已下载的当地地图。
2. 如果还没有 [OpenStreetMap 账号](https://www.openstreetmap.org/user/new)，请先注册。然后在 Organic Maps 的 OpenStreetMap 设置中登录。
3. 选择现有地点并点按**编辑地点**，或在主菜单中选择**向 OpenStreetMap 添加地点**，并将新地点放在准确的位置。
4. 如果是新地点，请选择类别。填写或更正名称、营业时间、网站和其他可用信息。在**楼层**字段中，地面层填 0，地下第一层填 −1。
5. 保存修改。连接互联网，以便应用上传修改。

保存私人书签不会向 OpenStreetMap 添加公开地点。内置编辑器可以修改受支持的兴趣点。要移动地点，或添加道路、湖泊或建筑物轮廓，请使用 [OpenStreetMap 编辑器](@/faq/editing/advanced-map-editing/index.zh-Hans.md)。如果找不到所需的类别或字段，请[留下备注，说明如何更正](@/faq/editing/advanced-map-editing/index.zh-Hans.md#osm-note)。

## 为什么无法使用**编辑地点**？ {#editing-disabled}

更新应用，然后下载或更新当地地图。地图过旧可能导致无法编辑。即使使用最新地图，有些要素和字段也无法在 Organic Maps 中编辑。

即使没有**编辑地点**按钮，你的 OpenStreetMap 账号仍可能正常工作。如果应用不支持你要做的修改，请使用 [OpenStreetMap 编辑器](@/faq/editing/advanced-map-editing/index.zh-Hans.md)或[添加备注](@/faq/editing/advanced-map-editing/index.zh-Hans.md#osm-note)。

## 离线编辑的地图内容会在何时上传？上传失败怎么办？ {#upload-edits}

离线时，Organic Maps 会将受支持的编辑内容保存在设备上。要上传这些内容，请连接互联网，登录 OpenStreetMap，并保持应用打开，直到上传完成。上传成功后，你的修改就会公开。

要查看待上传的编辑和错误，请在搜索框中输入 `?edits`。如果上传失败，请检查网络连接和 OpenStreetMap 登录状态，然后[报告错误信息](@/faq/app/report-a-bug/index.zh-Hans.md)。还有未发送的编辑时，请勿卸载应用或清除应用数据。

其他用户下载[包含这些修改的地图更新](@/faq/map/update-offline-maps/index.zh-Hans.md#map-data-date)后，就能在 Organic Maps 中看到你的修改。
