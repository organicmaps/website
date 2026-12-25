---
title: "Christmas update: Manage saved areas, avoid unpaved roads on foot, and follow tracks on Android Auto"
date: 2026-12-25
slug: "christmas-update-saved-areas-walking-options-track-navigation-android-auto"
taxonomies:
  news: ["Releases"]
extra:
  media_alt:
    "01-warsaw-areas.webp": "The Warsaw bookmark list on Android with colored areas and an eye button beside each one"
    "02-walking-options.webp": "Android walking options with Avoid unpaved roads switched on above ferries, stairs and difficult trails"
    "03-search-suggestions.webp": "Large text on iPhone showing search suggestions for “Ca” aligned with results for Canada and Cambodia"
    "04-iphone-duo-search.webp": "Search results for Cupertino appear to the left of the map on an unfolded iPhone Duo"
    "05-iphone-duo-place-details.webp": "The Apple Executive Briefing Center’s details and route buttons appear beside a map of Infinite Loop on iPhone Duo"
---

## Christmas Release 2026

We wish you a Merry Christmas and a Happy New Year! This release adds support for iPhone Duo and new ways to manage saved areas. You can now avoid unpaved roads when walking and follow tracks on Android Auto. We also fixed many bugs and improved translations. [Download or update Organic Maps](https://get.omaps.org) and try the new features on your next trip!

P.S. Apple is still reviewing the iOS update, so it may take a few days before it appears in the App Store.

### Tracks, bookmarks and areas/polygons

- NEW! Tap an imported area/polygon in a bookmark list to see it on the map. Rename it, change its color, hide it, move it to another list, or delete it _(Mikhail Listratsenka, Kiryl Kaveryn)_
- Sort saved areas/polygons by name or date. Sorted lists also update when you rename a bookmark, track, or area _(Mikhail Listratsenka)_
- Map following doesn’t stop when a track is saved during navigation. The saved track no longer covers the directions _(Mikhail Listratsenka)_
- Fixed KML files from Google Earth Pro and other apps that opened empty or lost bookmarks, track colors, or line widths _(Viktor Govako)_
- Fixed imported lists that could disappear after a restart _(Viktor Govako)_

### Routing & navigation

- NEW! Walking routes can now avoid gravel paths and other unpaved roads. Turn on **Avoid unpaved roads** separately for walking, cycling, or driving _(Alexander Borsuk)_
- Fixed route failures and long detours near dead ends and disconnected roads _(Viktor Govako)_

### Maps, search & translations

- OSM data as of December 22, 2026
- Fixed free disk space check for map updates and retries after download failure _(Alexander Borsuk)_
- Fixed a problem saving OpenStreetMap changeset comments containing ampersands or quotation marks _(Leonard Schwier)_
- Search for mountain huts and shelters in Serbian using Cyrillic or Latin letters. **Show track** and **Hide track** are now translated into Serbian _(ssarajo14-hue, Alexander Borsuk)_
- Improved Belarusian translations for maps, opening hours, and cycling _(Dmitry Gribenchuk)_
- Show bomb shelters on the map _(Mikhail Listratsenka, Viktor Govako)_
- Updated Ukrainian translations _(Nnifria)_

### iOS only

- NEW! iPhone Duo support _(Kiryl Kaveryn)_
- Voice guidance resumes automatically after adding or removing a stop _(Alexander Borsuk)_
- Drag along the elevation chart to see the highlighted section and direction arrow move as you choose where to join a track _(Kiryl Kaveryn)_
- Fixed a crash and sudden jumps when dragging a zoomed elevation chart as the screen layout changes _(Alexander Borsuk)_
- Returning to the app while recording a track no longer interrupts you with an alert _(Kiryl Kaveryn)_
- If you tap **Delete**, you can choose **Continue Recording** instead _(Kiryl Kaveryn)_
- Zoom and location buttons don’t cover the compass or the recording button _(Kiryl Kaveryn)_
- Show search results and place details side by side on iPad when the window is wide enough _(Kiryl Kaveryn)_
- Search suggestions are easier to tap and line up with the results below, even with larger text _(Kiryl Kaveryn)_
- Failed map downloads show one alert for the affected region _(Viktor Govako)_
- **Retry** in the maps list now asks for permission to use cellular data when needed _(Viktor Govako)_

### Android only

- NEW! Tap a mapped hiking or cycling route, then tap **Navigate** to follow it _(Mikhail Listratsenka)_
- NEW! Follow a track in driving mode on **Android Auto** _(Mikhail Listratsenka)_
- Start recording a track from the navigation menu. Tap the red recording button to see your progress _(Mikhail Listratsenka)_
- Rotating the screen after tapping **Navigate** keeps **Start** visible. In landscape, the map download button fits beside the route planner _(Alexander Borsuk)_
- Fixed a crash when starting navigation and preserved the route for retry if startup fails _(Alexander Borsuk, Mikhail Listratsenka)_
- Returning to the route planner restores its controls and your **Keep the screen on** setting _(Mikhail Listratsenka)_
- Search results reappear when you close place details, even if you opened them while the search panel was sliding up _(Mikhail Listratsenka)_
- Map buttons stay out of the way on tablets _(Mikhail Listratsenka)_
- The reminder to zoom in for contour lines no longer appears when you switch other map layers _(Aryan Singh)_
- Fixed jagged edges on the **Start** button in dark mode _(Prakamy Awasthi)_
- Map links and shared tracks now open correctly when you tap **Continue on the phone** with **Android Auto**

### Desktop only

- Linux builds now use GeoClue directly. On supported Flatpak systems you can grant location access in the desktop permission dialog _(Vladislav Shadiuk)_
- Fixed a problem saving place names in the OpenStreetMap editor _(Helge Titlestad)_

---

Join the [beta](https://beta.omaps.app) and tell us how the new features work on your routes.

Thanks for using and [supporting](@/contribute/index.md) Organic Maps! Any Christmas gift you [give us](@/donate/index.md) helps keep Organic Maps free and open source for everyone.

Your Organic Maps Team 🎄🎁🎅

{{ <references lang /> }}
