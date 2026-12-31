---
title: "다른 앱에서 Organic Maps를 열어 장소를 표시하거나 경로를 계획할 수 있나요?"
description: "딥 링크와 외부 API를 이용해 다른 Android 또는 iOS 앱에서 Organic Maps로 장소를 표시하거나 검색하고 경로를 계획할 수 있습니다."
updated: "2026-12-31"
taxonomies:
  faq: ["개발자용"]
extra:
  order: 10
---

네. 다른 앱에서 외부 API를 사용해 Organic Maps를 열고 한 곳 이상의 장소를 표시하거나 검색을 실행하거나 경로를 계획할 수 있습니다. 예를 들어 여행 앱에서 추천 경유지를 지도에 표시할 수 있습니다. Android에서는 앱이 사용자에게 지도에서 지점을 선택하도록 요청한 후 해당 좌표를 받을 수 있습니다.

[omaps.app/api의 API 및 딥 링크 예제](https://omaps.app/api)를 직접 실행해 보세요. 연동 코드와 예제 앱은 Swift와 Objective-C의 경우 [organicmaps/api-ios](https://github.com/organicmaps/api-ios)에, Java와 Kotlin의 경우 [organicmaps/api-android](https://github.com/organicmaps/api-android)에 있습니다. 이 API는 기기에 설치된 Organic Maps 앱을 엽니다. Android 앱에 지도를 삽입하려면 [SDK](@/faq/developers/sdk/index.ko.md)를 사용하세요.
