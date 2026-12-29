---
title: "Why is my location missing or inaccurate in Organic Maps?"
description: "Learn what to check if Organic Maps can’t find your GPS position or shows it inaccurately, and what the circle and arrow on the map mean."
updated: "2026-12-28"
taxonomies:
  faq: ["location-and-compass"]
extra:
  order: 10
---

Turn on location services on your device and allow Organic Maps to use your precise location. Go outside where you have a clear view of the sky and wait for your device to pick up a satellite signal. Buildings and terrain can block the signal. An internet connection can help your device find its position faster, but GPS works without mobile data.

Check whether another map app on your device has the same problem. Some tablets lack a satellite receiver, so check the specifications for your model. Learn [what the circle and arrow around your position mean](@/faq/map/can-not-find-position/index.md#accuracy-circle).

## Android location settings {#android-location-settings}

In your device’s app permissions, allow Organic Maps to use your location and turn on **Precise location** if available. On Android 12 or later, you’ll usually find the device’s accuracy settings under **Settings → Location → Location services → Location Accuracy**. On Android 9–11, look under **Location → Advanced → Location Accuracy**. On older versions, look for **High accuracy** under **Location mode**. Menu names vary by manufacturer.

If your position stops updating, first update Organic Maps. The December 2026 release improved GPS recovery when Google’s location service stops responding. If the problem persists, open **Settings → Privacy** in the app. If **Google Play Location Services** is on, try turning it off. Turn it back on if accuracy gets worse. In the F-Droid build, this option is off by default and may appear even if your device has no compatible service.

If the problem occurs only when the screen is off, check [background recording and location restrictions](@/faq/bookmarks/android-track-recording/index.md). If it also happens with the app open, [report the problem](@/faq/app/report-a-bug/index.md) and include your device model, settings, and what you observed.

## iPhone and iPad location settings {#iphone-and-ipad-location-settings}

Open **Settings → Privacy & Security → Location Services → Organic Maps**. Enable location access and **Precise Location**. Only Wi-Fi + Cellular iPad models have built-in GPS.

## What does the circle around my position mean? Why do I see a dot instead of an arrow? {#accuracy-circle}

The circle shows how precisely your device can estimate your position. A larger circle means less precision. Your actual position can still fall outside the circle.

A dot without an arrow can mean your device knows its position but can’t tell which way it’s facing. The dot alone doesn’t mean the position is inaccurate. Some devices, including some tablets, have no compass.

If your position is correct but the arrow points the wrong way, see [compass troubleshooting](@/faq/location/compass-and-orientation/index.md).
