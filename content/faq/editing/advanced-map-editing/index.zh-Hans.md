---
title: "如何添加道路、建筑物或小径？可以移动地点吗？"
description: "了解如何在 OpenStreetMap 中编辑道路、小径和建筑物，其他贡献者如何审核编辑，以及发生编辑冲突时该怎么办。"
updated: "2026-12-31"
slug: "如何进行更高级的地图编辑"
aliases:
  - "/zh-Hans/faq/editing/advanced-map-editing/"
taxonomies:
  faq: ["地图编辑"]
extra:
  order: 30
---

<span id="openstreetmap-editors"></span><span id="openstreetmap-bian-ji-qi"></span><span id="id-editor"></span>要移动现有地点，或添加或修改道路、小径及建筑物轮廓，请使用 OpenStreetMap 编辑器。Organic Maps 不支持这些编辑操作。在电脑上，用浏览器打开 [iD Editor](https://www.openstreetmap.org/edit)。

1. 在 [OpenStreetMap.org](https://www.openstreetmap.org/) 上注册账号或登录。
2. 找到要修改的位置，点击**编辑**。
3. 如果你是第一次编辑地图，请跟随 iD Editor 的交互式教程学习。
4. 做出修改并保存，同时清楚地说明修改内容。

在手机上，iOS 用户可以使用 [Go Map!!](https://apps.apple.com/us/app/go-map/id592990211)，Android 用户可以使用 [Vespucci](https://play.google.com/store/apps/details?id=de.blau.android)。LearnOSM 提供了 [Go Map!!](https://learnosm.org/en/mobile-mapping/gomap/) 和 [Vespucci](https://learnosm.org/en/mobile-mapping/vespucci/) 的教程。如要进行更简单的编辑，可以试试 [Every Door](https://every-door.app/) 或 [StreetComplete](https://streetcomplete.app/)。

## OpenStreetMap 标签是如何工作的？ {#tags-how-the-osm-data-model-works}

<span id="biao-qian-osm-shu-ju-mo-xing-ru-he-gong-zuo"></span>OpenStreetMap 使用标签描述地图要素的类型、通行规则、路面材质、营业时间等信息。每个标签由一个键和一个值组成。例如，餐厅可以使用 `amenity=restaurant` 标签，用 `cuisine=*` 和 `opening_hours=*` 提供更多细节。编辑器为常用标签提供了表单。在 iD Editor 中，展开要素侧边栏里的**标签**即可查看。

<span id="community-and-wiki"></span><span id="she-qu-he-wei-ji"></span>如果不确定如何绘制某个要素，请查阅 [OpenStreetMap Wiki](https://wiki.openstreetmap.org/) 或在 [OpenStreetMap 社区论坛](https://community.openstreetmap.org/c/help-and-support)提问。

## 谁会审核我的编辑？如果其他人也修改了同一个地点怎么办？ {#osm-review}

<span id="what-happens-with-my-edits"></span><span id="wo-de-bian-ji-hui-fa-sheng-shen-me-qing-kuang"></span>向 OpenStreetMap 提交的内容是公开的。其他贡献者可以检查并更正这些内容，但并不是每次编辑都会在发布前经过审核。上传修改时，Organic Maps 会尝试将支持的编辑内容合并到 OpenStreetMap 中该对象的当前版本。如果别人修改或删除了该对象，上传可能会失败。如果你的修改没有显示出来，请检查编辑状态。

请查看 OpenStreetMap 消息，看看其他贡献者是否有疑问。你的用户名和贡献内容都是公开的。上传成功后，其他用户下载包含这些修改的地图更新，就能在 Organic Maps 中看到你的修改。了解[地图如何更新以及在哪里查看地图数据日期](@/faq/map/update-offline-maps/index.zh-Hans.md#map-data-date)。

## 如何在 OpenStreetMap 上添加备注？ {#osm-note}

如果无法自行编辑地图，可以留下备注，让其他贡献者调查。

1. 打开 [OpenStreetMap.org](https://www.openstreetmap.org/)，将地图放大到准确的位置。如果想跟进回复，请先登录。
2. 选择**在地图上添加备注**，并将标记放在准确的位置。
3. 说明哪里有误、那里应该有什么，以及你是如何得知的。如果是商家，请提供名称及其提供的服务。选择**添加备注**。

备注是公开的，请勿填写私人联系方式。志愿者可能需要一些时间来核实。添加备注不会立即更改地图，也不会保存私人书签。你也可以[在 Organic Maps 中报告地图错误](@/faq/editing/map-errors/index.zh-Hans.md)。
