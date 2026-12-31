---
title: "如何报告问题或发送日志？"
description: "了解提交 Organic Maps 问题报告时需要提供哪些信息、如何发送日志，以及哪些搜索命令有助于排查问题。"
updated: "2026-12-31"
taxonomies:
  faq: ["应用"]
extra:
  order: 80
---

在 Android 上打开**设置 → 帮助**，或在 iOS 上轻点底部工具栏中的第一个按钮。选择**报告问题**。你也可以发邮件到 [support@organicmaps.app](mailto:support@organicmaps.app)，或搜索 [GitHub 上的问题](https://github.com/organicmaps/organicmaps/issues)。如果还没人报告过这个问题，可以新建一条。

请附上设备型号、操作系统版本和应用版本。说明你做了什么、预期会发生什么，以及实际发生了什么。如果是地图或路线规划问题，请提供坐标、地图数据日期、出行方式和相关设置。截图或一段简短的录屏也会有帮助。如果文件无法导入，请提供一个不含个人数据的小样本文件。

如果需要发送日志，请在 Android 或 iOS 上打开 Organic Maps 设置，启用日志记录并复现问题。通过应用发送前请先检查报告内容。诊断文件和截图可能包含你的位置或其他个人信息。完成后请关闭日志记录。如果应用在 iOS 上崩溃，请在设备设置的“分析数据”中查找对应的 Organic Maps 崩溃报告。

## 有没有排查问题专用的搜索命令？ {#debug-commands}

有。例如，输入 `?edits` 可以查看本地 OpenStreetMap 编辑的状态。某些命令会改变地图的显示方式或应用记录诊断信息的方式。请仅在排查特定问题时使用。部分更改在重启应用后仍可能保留。

请在[最新的调试命令列表](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md)中查找命令，或按照针对你的问题收到的说明操作。

遇到常见问题时，可以先查看有关[应用崩溃](@/faq/app/crash/index.zh-Hans.md)、[GPS 问题](@/faq/map/can-not-find-position/index.zh-Hans.md)、[地图下载](@/faq/map/cant-download-maps/index.zh-Hans.md)或[路线不符合预期](@/faq/navigation/routing-problems/index.zh-Hans.md)的指南。
