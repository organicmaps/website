---
title: "북마크와 GPX 트랙을 Organic Maps로 가져오려면 어떻게 하나요?"
description: "Android와 iOS에서 KML, KMZ, GPX, GeoJSON 및 지원되는 Google Takeout 파일을 가져오는 방법과 Android에서 KMB 파일로 저장한 목록을 iPhone으로 옮기는 방법을 알아보세요."
updated: "2026-12-31"
taxonomies:
  faq: ["북마크 및 트랙"]
extra:
  order: 30
---

Organic Maps는 KML, KMZ, GPX, GeoJSON 파일과 Google Takeout에서 제공하는 GeoJSON 형식의 **Saved Places.json** 파일을 가져올 수 있습니다. 다른 JSON 파일은 변환해야 할 수도 있습니다. 아래 [다각형 구역을 가져오는 방법](@/faq/bookmarks/how-to-import/index.ko.md#kml-polygons)을 확인하세요.

파일을 기기에 다운로드한 다음 **다른 앱으로 열기** 또는 **공유**를 누르고 Organic Maps를 선택하세요. **북마크 및 트랙**을 열고 **북마크 및 트랙 가져오기**를 눌러도 됩니다. Android에서는 폴더를 선택해 해당 폴더와 하위 폴더의 지원 파일을 가져올 수 있습니다. 일부 폴더는 Android에서 접근을 제한합니다. iOS에서는 한 번에 파일 하나만 선택하세요. KMZ 백업 하나에 여러 목록이 들어 있을 수 있습니다.

Android에서는 KMB 파일도 지원합니다. iOS의 파일 선택 화면에는 표시되지 않습니다. 목록을 iPhone으로 옮기려면 Android에서 KMB 파일을 가져온 다음 목록을 KMZ 파일로 내보내고 iPhone에서 KMZ 파일을 여세요.

**북마크 및 트랙**에서 가져온 목록을 확인하세요. 파일이 열리지 않으면 기기에 저장되어 있는지 확인하고 앱을 업데이트한 다음 앱 안에서 가져와 보세요. 그래도 안 되면 [문제를 신고하세요](@/faq/app/report-a-bug/index.ko.md). 파일 형식과 오류 메시지, 개인정보가 없는 예시 파일을 포함해 주세요. 중복을 방지하려면 다시 가져오기 전에 목록을 확인하세요.

[Google Maps나 MAPS.ME에서 저장한 장소를 옮기는 방법](@/faq/bookmarks/import-from-google-maps-and-mapsme/index.ko.md)과 [가져온 GPX 트랙을 따라가는 방법](@/faq/navigation/navigate-gpx-track/index.ko.md)을 알아보세요.

## 다각형 구역을 가져오고 표시하고 내보낼 수 있나요? {#kml-polygons}

네. 공원 경계나 조사 구역 등의 다각형을 KML, KMZ 또는 GeoJSON 파일에서 가져올 수 있습니다. 다각형은 저장한 장소와 트랙 옆에 표시되며 색상이 있는 윤곽선과 채우기, 내부가 빈 부분을 포함할 수 있습니다.

구역을 유지하려면 목록을 KMZ나 GeoJSON으로 내보내세요. GPX는 다각형을 저장할 수 없으므로 구역이 포함된 목록에서는 **GPX 내보내기**를 사용할 수 없습니다.
