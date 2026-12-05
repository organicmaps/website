---
title: "2026 年 12 月更新：沿轨迹导航，更快地搜索地点，避开难走的步道、楼梯和未铺装道路"
date: 2026-12-02
slug: "track-navigation-faster-search-avoid-difficult-trails-stairs-unpaved-roads-december-2026"
taxonomies:
  news: ["Releases"]
extra:
  media_alt:
    "03_saved_track_start_picked.webp": "地图上显示前往已保存轨迹上所选位置的步行路线，下方是海拔剖面图"
    "05_osm_route_place_page.webp": "马尔本环线步道的详情，包括距离、海拔剖面图和“导航”按钮"
    "07_osm_route_start_from_chart.webp": "从马尔本环线海拔剖面图上所选位置出发的步行路线"
---

## 12 月更新亮点

- 沿已保存、导入或记录的轨迹导航。在 iOS 上，还可以沿地图上标注的徒步或骑行路线导航
- 地点搜索更快，美国和加拿大可搜索的地址也更多了
- 规划路线时可避开难走的步道、楼梯或未铺装道路

[下载 Organic Maps](https://get.omaps.org)，看看这次更新还有哪些改进！

## 更新说明

### 轨迹和书签

- 新增！打开已保存的轨迹，点按**导航**，即可在地图或海拔剖面图上选择从哪里开始沿轨迹行进。正向、反向都可以选，还能查看前方路段的累计爬升和下降高度 _(Alexander Borsuk, Kiryl Kaveryn, Mikhail Listratsenka)_
- 选中轨迹或步道即可查看方向箭头、起点和终点 _(Alexander Borsuk)_
- 沿海拔剖面图拖动时，地图会始终显示选中的位置，即使轨迹或路线很长也一样 _(Viktor Govako)_
- 点按多条轨迹重叠的地方，即可选择其中一条。如果还没有当地地图，可以在轨迹详情中下载 _(Mikhail Listratsenka)_
- 导入轨迹时，即使部分轨迹点缺少时间戳，仍会保留可用的路段 _(Alexander Borsuk)_
- 修复了记录轨迹时漏记轨迹点或在末尾多出无关点的问题 _(Kiryl Kaveryn)_
- 从地理位置链接添加书签时，会保留链接中的自定义名称 _(Clément Beffa, Alexander Borsuk)_

### 路线规划和导航

- 新增！步行路线会标出难走或不易辨认的步道。点按提醒可查看该路段的长度，也可以在路线选项中开启**避开难走的步道** _(Alexander Borsuk)_
- 规划步行或骑行路线时可以避开楼梯，骑行路线还可以避开未铺装道路 _(Alexander Borsuk)_
- 将路线保存为 KML 或以 KMZ 格式分享时，会保留规划路线时使用的偏好设置 _(Alexander Borsuk)_
- 删除轨迹或其所属的书签列表后，沿该轨迹的导航会随之结束 _(Mikhail Listratsenka, Kiryl Kaveryn, Viktor Govako)_
- 修复了起点或终点位于设有条件限速的路段中途时的路线计算问题 _(Alexander Borsuk)_
- 移除了驾车时不必要的等高线更新提示 _(Viktor Govako)_

### 地图、搜索和下载

- OpenStreetMap 数据更新至 2026 年 12 月 2 日
- 维基百科条目更新至 2026 年 12 月 1 日
- 改进了美国和加拿大的地址搜索，所有地区的搜索速度都有所提升 _(Viktor Govako)_
- 地图动画更快、更流畅 _(Viktor Govako)_
- 修复了在两极附近平移地图，以及双指缩放后立即平移地图时出现的问题 _(Viktor Govako)_
- 地图上新增了车库群的名称 _(Sergiy Kozyr)_
- 下载地图时，如果服务器停止响应，应用会更快切换到另一台服务器 _(Alexander Borsuk)_
- 修复了更新或删除地图时应用崩溃的问题 _(Viktor Govako)_
- 改进了厢式缆车、吊椅式缆车等设施的波斯语、阿拉伯语、俄语和乌克兰语名称 _(Viktor Govako)_

### 仅限 iOS

- 新增！点按地图上标注的徒步或骑行路线，即可沿途获得导航指引 _(Kiryl Kaveryn)_
- 海拔剖面图的距离标注更准确，可正确显示海平面以下的高度，并且在重新计算步行或骑行路线时仍会显示 _(Kiryl Kaveryn, Alexander Borsuk)_
- 每周营业时间从当天开始排列，午休前后的营业时段分开显示 _(Kiryl Kaveryn)_
- 编辑书签后，地点详情中的名称仍然可见 _(Kiryl Kaveryn)_
- 在浅色和深色模式下，提醒文字都更容易阅读 _(Nini Kurshavishvili)_
- OpenStreetMap 编辑器的**楼层**字段现在会说明，地面所在层应填 0 _(Mikhail Listratsenka)_
- 下载失败时，应用会说明是什么原因导致无法重试 _(Kiryl Kaveryn)_
- 修复了添加需要先下载地图的地点时，以及关闭图层面板后打开菜单时应用崩溃的问题 _(Kiryl Kaveryn)_
- 修复了地图放大到最大级别时切换到 CarPlay 导致应用崩溃的问题 _(Alexander Borsuk)_

### 仅限 Android

- 改进了电话号码的编辑功能 _(Sergiy Kozyr)_
- Google 定位服务停止响应后，GPS 定位更容易恢复 _(Alexander Borsuk)_
- 如果无法获取位置，可以在轨迹记录通知中重试 _(Alexander Borsuk)_
- 修复了 Android Auto 的启动问题，断开与汽车的连接后手机也会重新显示地图 _(Alexander Borsuk)_
- 在 OpenStreetMap 编辑器中可以填写地点所在的楼层 _(Mikhail Listratsenka)_
- 切换屏幕时会保留尚未完成的编辑 _(Mikhail Listratsenka)_
- 修复了较短的轨迹记录无法正确保存的问题 _(Alexander Borsuk)_
- 修复了全屏模式下地点详情消失，以及点按**开始**按钮旁边时意外触发路线搜索的问题 _(Mikhail Listratsenka)_
- 打开地点详情时，搜索结果仍显示在地图上 _(Viktor Govako)_

### 仅限桌面版

- 修复了部分地区语言版本的翻译问题，包括巴西葡萄牙语和加拿大法语 _(Joachim Klahr)_
- 修复了在部分图形配置下地图显示为空白的问题 _(Alexander Borsuk)_

---

加入[测试版计划](https://beta.omaps.app)，提前体验即将推出的改进，并告诉我们它们在你的路线上表现如何。

感谢你使用并[支持](@/contribute/index.zh-Hans.md) Organic Maps！

Organic Maps 团队

{{ <references lang /> }}
