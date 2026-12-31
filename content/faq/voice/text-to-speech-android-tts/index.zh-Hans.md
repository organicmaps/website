---
title: "如何在 Android 上设置离线文字转语音？"
description: "在 Android 上选择文字转语音引擎、下载语音，并在 Organic Maps 中离线测试。"
updated: "2026-12-31"
slug: "android-上的文本转语音"
aliases:
  - "/zh-Hans/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["语音指导"]
extra:
  order: 20
---

<span id="summary"></span><span id="zong-jie"></span><span id="instructions"></span><span id="shuo-ming"></span>打开 Android 设置并搜索**文字转语音**。选择已安装的语音引擎，下载你所用语言的语音并试听。在 Organic Maps 中为语音导航选择相同的语言，然后测试语音。如果更换系统引擎后新语音无法使用，请重启 Organic Maps。

<details id="screenshots">
<summary><span id="jie-tu"></span>Android 设置界面示例</summary>

以下截图展示了某台 Android 设备上的**无障碍 → 文字转语音输出**。菜单名称和位置因 Android 版本和设备厂商而异。查找这项设置最简单的办法通常是直接搜索**文字转语音**。

| Android 设置 | 无障碍设置 |
| --- | --- |
| ![Android 设置中突出显示的无障碍选项](tts_config_1.png) | ![无障碍设置中突出显示的文字转语音输出选项](tts_config_2.png) |

</details>

## 哪些语音引擎支持我使用的语言？ {#engines}

可用的语音引擎和离线语言包因设备而异。你可以尝试 Google Speech Services、设备厂商的语音引擎，或 [RHVoice](https://rhvoice.org/) 等开源引擎。你可以从 [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) 或 [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) 安装 RHVoice。请先[打开 RHVoice 并下载语音](https://rhvoice.org/installation/)，再将它选为系统引擎。

在下表中查找支持你所用语言的引擎。安装前，请查看该引擎当前提供哪些语音、能否离线使用。支持情况因设备和版本而异。部分条目介绍的是计划在未来版本中推出的功能。

<details>
<summary>按语言比较语音引擎</summary>

{{ <tts_table lang /> }}

</details>

## 如何离线测试语音？ {#testing}

<span id="ce-shi"></span>出发前，断开网络连接。在 Organic Maps 中打开**设置 → 语音指导**，开启语音指引。选择已下载的语言，检查音量滑块，然后点按**测试语音指令（TTS，文本转语音系统）**。如果找不到测试选项或听不到声音，请尝试在 Android 设置中试听。检查已下载的语音、媒体音量和蓝牙连接。如果仍然听不到导航指引，或熄屏后播报停止，请[排查语音导航问题](@/faq/voice/cant-hear-instructions/index.zh-Hans.md)。

<details>
<summary>Organic Maps 语音测试界面示例</summary>

截图中显示了测试语音导航的按钮。你使用的应用版本中，按钮外观可能有所不同。

![Organic Maps 设置中突出显示的测试语音导航选项](tts_test.png)

</details>

## 在 LineageOS 上打开文字转语音时，“设置”应用崩溃怎么办？ {#workarounds}

<span id="jie-jue-fang-fa"></span>一位只安装了一个文字转语音引擎的 LineageOS 18.1 用户[报告说，打开文字转语音输出时，“设置”应用崩溃了](https://gitlab.com/LineageOS/issues/android/-/issues/3678)。如果你在使用 RHVoice 时遇到这种情况，请尝试以下步骤。

1. 除了 RHVoice，再安装一个引擎，例如 [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/)。
2. 重新打开**文字转语音输出**，将 eSpeak 设为首选引擎并试听。
3. 打开 RHVoice，下载并测试你所用语言的语音，然后将 RHVoice 设为系统首选引擎。
4. 在 Android 设置和 Organic Maps 中再次测试语音。

这个办法帮助了一些用户，但无法解决所有文字转语音问题。如果“设置”应用仍然崩溃，请在向 LineageOS 报告问题时提供设备型号和系统版本。如果在 Android 设置中可以正常试听，但 Organic Maps 仍然没有声音，请[检查语音导航设置](@/faq/voice/cant-hear-instructions/index.zh-Hans.md)。
