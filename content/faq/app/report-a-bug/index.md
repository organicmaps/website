---
title: "How do I report a bug or send logs?"
description: "Learn what to include in an Organic Maps bug report, how to send logs, and which search commands can help you troubleshoot."
updated: "2026-11-06"
taxonomies:
  faq: ["app"]
extra:
  order: 80
---

Open **Settings → Help** on Android or tap the first button on the bottom toolbar on iOS. Choose **Report a bug**. You can also email [support@organicmaps.app](mailto:support@organicmaps.app) or search [GitHub issues](https://github.com/organicmaps/organicmaps/issues) and open a new issue if no one has reported the problem yet.

Include your device model, operating system version, and app version. Describe what you did, what you expected, and what happened. For map or routing problems, include the coordinates, the date of your map data, your travel mode, and any relevant settings. Screenshots or a short screen recording can help. If a file won’t import, include a small sample without personal data.

If you need to send logs, turn on logging in Organic Maps settings on Android or iOS and reproduce the problem. Review the report before sending it from the app. Diagnostic files and screenshots can contain your location or other personal details. Turn logging off afterward. If the app crashed on iOS, look for a matching Organic Maps crash report in the device’s Analytics Data settings.

## Are there special search commands for troubleshooting? {#debug-commands}

Yes. For example, enter `?edits` to check the status of your local OpenStreetMap edits. Some commands change how the map appears or how the app records diagnostic information. Use them only when troubleshooting a specific problem. Some changes may persist after you restart the app.

Look up the command in the [current list of debug commands](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) or follow the instructions you received for your issue.

For common problems, start with the guides to [app crashes](@/faq/app/crash/index.md), [GPS issues](@/faq/map/can-not-find-position/index.md), [map downloads](@/faq/map/cant-download-maps/index.md), or [unexpected routes](@/faq/navigation/routing-problems/index.md).
