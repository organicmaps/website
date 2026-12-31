---
title: "如何在 Linux 上用 Flatpak 安装和使用 Organic Maps？"
description: "在 Linux 上用 Flatpak 安装 Organic Maps，下载离线地图，并使用桌面版控件规划路线和管理书签。"
updated: "2026-12-31"
slug: "如何使用应用程序的-flatpak-版本"
aliases:
  - "/zh-Hans/faq/linux/how-to-use-flatpak/"
taxonomies:
  faq: ["linux"]
extra:
  order: 10
---

配置好 Flatpak 和 Flathub 后，运行 `flatpak install flathub app.organicmaps.desktop`。然后从应用程序菜单中启动 Organic Maps。

使用鼠标滚轮或工具栏放大地图，逐个下载所需地区的地图。你也可以点击工具栏上的**下载地图**。下载完成后，地图即可离线使用。

将鼠标指针悬停在按钮上，即可查看其功能。较新的 Linux 版使用 GeoClue 定位。如果你的桌面环境支持这项功能，且你想在地图上查看自己的位置，请在出现提示时允许访问位置信息。

如要预览路线，请在路线点菜单中选择**起点**，然后按住 Shift 键，用鼠标左键点击地图上的出发位置。选择**目的地**（截图中显示为“Finish point”），再按住 Shift 键点击终点。如要从当前位置开始导航，请先清空路线，只设置目的地。应用确定你的位置并规划好路线后，点击**沿路线导航**。

![路线点菜单，显示起点、途经点和终点](nav_points.png)

点击**清除路线**，移除路线及其所有路线点。

![工具栏上的清除路线按钮](clear_route.png)

如要搜索地点，请点击放大镜图标，输入名称或地址。

如要保存书签，请按住 Alt 键并右键点击地点。点击工具栏上的星形图标，可以查看书签和轨迹。

![用于显示书签和轨迹的星形按钮](view_bookmarks.png)

桌面应用目前处于测试阶段，控件和功能与移动应用有所不同。欢迎你帮助改进 Linux 版界面。
