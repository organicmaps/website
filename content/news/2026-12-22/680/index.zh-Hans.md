---
title: "圣诞更新：管理已保存的多边形、步行时避开未铺装道路，以及在 Android Auto 上沿轨迹导航"
date: 2026-12-25
slug: "christmas-update-saved-areas-walking-options-track-navigation-android-auto"
taxonomies:
  news: ["Releases"]
extra:
  media_alt:
    "01-warsaw-areas.webp": "Android 上的华沙书签列表，各色多边形旁都有一个眼睛图标按钮"
    "02-walking-options.webp": "Android 步行选项中已开启“避开未铺砌道路”，下方是渡轮、楼梯和高难度小径选项"
    "03-search-suggestions.webp": "iPhone 使用大号字体时，“Ca”的搜索建议与下方的加拿大和柬埔寨搜索结果对齐"
    "04-iphone-duo-search.webp": "在展开的 iPhone Duo 上，Cupertino 的搜索结果显示在地图左侧"
    "05-iphone-duo-place-details.webp": "在 iPhone Duo 上，Apple Executive Briefing Center 的详情和路线按钮显示在 Infinite Loop 地图旁"
---

## 2026 年圣诞版

祝你圣诞快乐，新年快乐！新版支持 iPhone Duo，新增了管理已保存多边形的功能。现在你可以在步行时避开未铺装道路，也可以在 Android Auto 上沿轨迹导航。我们还修复了许多问题，改进了翻译。[下载或更新 Organic Maps](https://get.omaps.org)，下次出行时试试这些新功能吧！

附言：Apple 仍在审核 iOS 更新，可能还要几天才能在 App Store 中看到新版本。

### 轨迹、书签和多边形

- 新功能！在书签列表中轻点导入的多边形，即可在地图上查看。你可以为它重命名、更改颜色、将它隐藏、移至其他列表或删除 _(Mikhail Listratsenka, Kiryl Kaveryn)_
- 按名称或日期对已保存的多边形排序。重命名书签、轨迹或多边形时，已排序的列表也会自动更新 _(Mikhail Listratsenka)_
- 导航时保存轨迹记录后，地图会继续跟随你的路线，导航指引也会留在屏幕上 _(Mikhail Listratsenka)_
- 修复了从 Google Earth Pro 等应用导入 KML 文件时列表为空、书签丢失、轨迹颜色或线宽丢失的问题 _(Viktor Govako)_
- 修复了重启应用后已导入的书签列表可能消失的问题 _(Viktor Govako)_

### 路线规划与导航

- 新功能！步行路线也能避开碎石路等未铺装道路。你可以为步行、骑行和驾车模式分别开启**避开未铺砌道路** _(Alexander Borsuk)_
- 修复了在死胡同和道路中断处附近无法规划路线或绕路过远的问题 _(Viktor Govako)_

### 地图、搜索和翻译

- OSM 数据更新至 2026 年 12 月 22 日
- 修复了更新地图和重试下载时检查可用存储空间出错的问题 _(Alexander Borsuk)_
- 修复了无法保存含有 & 符号或引号的 OpenStreetMap 变更集注释的问题 _(Leonard Schwier)_
- 可使用西里尔字母或拉丁字母以塞尔维亚语搜索山间小屋和避难所。**显示轨迹**和**隐藏轨迹**现已翻译为塞尔维亚语 _(ssarajo14-hue, Alexander Borsuk)_
- 改进了地图、营业时间及骑行功能的白俄罗斯语翻译 _(Dmitry Gribenchuk)_
- 在地图上查找防空洞 _(Mikhail Listratsenka, Viktor Govako)_
- 更新了乌克兰语翻译 _(Nnifria)_

### 仅限 iOS

- 新功能！支持 iPhone Duo _(Kiryl Kaveryn)_
- 添加或删除中途停靠点后，语音导航将自动恢复 _(Alexander Borsuk)_
- 在海拔图上滑动手指，选择从哪里开始沿轨迹导航。高亮显示的路段和方向箭头会随手指移动 _(Kiryl Kaveryn)_
- 修复了在屏幕布局变化时，拖动已放大的海拔图会导致应用崩溃和画面突然跳动的问题 _(Alexander Borsuk)_
- 已移除在轨迹记录过程中返回应用时出现的提示信息 _(Kiryl Kaveryn)_
- 如果在记录轨迹时点击**删除**，你可以在确认对话框中选择**继续记录** _(Kiryl Kaveryn)_
- 修复了缩放和位置按钮可能遮挡指南针或轨迹记录按钮的问题 _(Kiryl Kaveryn)_
- 当窗口足够宽时，iPad 上会并排显示搜索结果和地点详情 _(Kiryl Kaveryn)_
- 搜索建议更容易点选，放大文字后依然与下方的搜索结果对齐 _(Kiryl Kaveryn)_
- 每次地图下载失败时，系统都会针对受影响的区域显示一条提示 _(Viktor Govako)_
- 在地图列表中轻点**重新下载**时，应用会在必要时询问是否允许使用蜂窝数据 _(Viktor Govako)_

### 仅限 Android

- 新功能！轻点地图上的徒步或骑行路线，再轻点**导航**，即可沿该路线前进 _(Mikhail Listratsenka)_
- 新功能！在 **Android Auto** 上使用驾车模式沿轨迹导航 _(Mikhail Listratsenka)_
- 你可以从导航菜单开始记录轨迹。轻点红色记录按钮即可查看进度 _(Mikhail Listratsenka)_
- 轻点**导航**后旋转屏幕，**开始**按钮仍然可见。横屏时，地图下载按钮可以放在路线规划面板旁边 _(Alexander Borsuk)_
- 修复了启动导航时应用崩溃的问题。如果启动失败，系统会保留路线，方便你重试 _(Alexander Borsuk, Mikhail Listratsenka)_
- 返回路线规划界面时，控件和你的**保持屏幕打开**设置会恢复原状 _(Mikhail Listratsenka)_
- 即使你在搜索面板上滑时打开地点详情，关闭详情后也能再次看到搜索结果 _(Mikhail Listratsenka)_
- 在平板电脑上，地图按钮不再遮挡其他内容 _(Mikhail Listratsenka)_
- 切换其他地图图层时，不再提示你放大地图查看等高线 _(Aryan Singh)_
- 修复了深色模式下**开始**按钮边缘的锯齿问题 _(Prakamy Awasthi)_
- 在 **Android Auto** 上轻点**在手机上继续**后，地图链接和分享的轨迹现在都能正常打开

### 仅限桌面版

- Linux 版现在直接使用 GeoClue。在支持此功能的 Flatpak 系统上，你可以在桌面权限对话框中允许访问位置信息 _(Vladislav Shadiuk)_
- 修复了在 OpenStreetMap 编辑器中保存地点名称时出现的问题 _(Helge Titlestad)_

---

欢迎参加[测试](https://beta.omaps.app)，告诉我们新功能在你的路线上表现如何。

感谢你使用并[支持](@/contribute/index.zh-Hans.md) Organic Maps！你[送给我们](@/donate/index.zh-Hans.md)的每一份圣诞礼物，都能帮助 Organic Maps 保持开源，让每个人都能免费使用。

Organic Maps 团队 🎄🎁🎅

{{ <references lang /> }}
