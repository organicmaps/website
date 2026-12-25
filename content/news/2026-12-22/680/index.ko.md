---
title: "크리스마스 업데이트 – 저장한 폴리곤 관리, 도보 경로에서 비포장도로 피하기, Android Auto에서 트랙 따라가기"
date: 2026-12-25
slug: "christmas-update-saved-areas-walking-options-track-navigation-android-auto"
taxonomies:
  news: ["Releases"]
extra:
  media_alt:
    "01-warsaw-areas.webp": "Android의 바르샤바 북마크 목록에 색으로 구분한 폴리곤과 각 폴리곤 옆의 눈 모양 버튼이 보입니다"
    "02-walking-options.webp": "Android 도보 경로 설정에서 페리, 계단, 험한 산길 옵션 위에 있는 비포장 도로 피하기가 켜져 있습니다"
    "03-search-suggestions.webp": "iPhone에서 글자를 크게 해도 ‘Ca’ 검색 제안이 캐나다와 캄보디아 검색 결과에 맞춰 정렬됩니다"
    "04-iphone-duo-search.webp": "펼친 iPhone Duo에서 지도 왼쪽에 쿠퍼티노 검색 결과가 표시됩니다"
    "05-iphone-duo-place-details.webp": "iPhone Duo에서 Infinite Loop 지도 옆에 Apple Executive Briefing Center 정보와 경로 버튼이 표시됩니다"
---

## 2026년 크리스마스 업데이트

즐거운 크리스마스 보내시고 새해 복 많이 받으세요! 이번 버전에서는 iPhone DUO를 지원하고 저장한 폴리곤을 관리하는 기능을 추가했습니다. 걸을 때 비포장도로를 피하고 Android Auto에서 트랙을 따라갈 수도 있습니다. 여러 오류를 수정하고 번역도 개선했습니다. [Organic Maps를 다운로드하거나 업데이트](https://get.omaps.org)하고 다음 여행에서 새 기능을 사용해 보세요!

덧붙임. Apple에서 아직 iOS 업데이트를 심사하고 있어 App Store에 표시되기까지 며칠이 걸릴 수 있습니다.

### 트랙, 북마크, 폴리곤

- 새 기능! 북마크 목록에서 가져온 폴리곤을 탭하면 지도에 표시됩니다. 이름과 색상을 바꾸거나 숨기거나 다른 목록으로 옮기거나 삭제할 수 있습니다 _(Mikhail Listratsenka, Kiryl Kaveryn)_
- 저장한 폴리곤을 이름이나 날짜별로 정렬하세요. 북마크, 트랙 또는 폴리곤의 이름을 바꾸면 정렬된 목록도 갱신됩니다 _(Mikhail Listratsenka)_
- 내비게이션 사용 중 트랙 기록을 저장해도 지도는 계속 경로를 따라가고 길 안내도 화면에 남아 있습니다 _(Mikhail Listratsenka)_
- Google Earth Pro 및 기타 앱에서 KML 파일을 가져올 때 발생하던 문제(빈 목록, 북마크 누락, 트랙 색상 또는 선 두께 손실 등)를 수정했습니다 _(Viktor Govako)_
- 앱을 재시작한 후 가져온 북마크 목록이 사라질 수 있는 버그를 수정했습니다 _(Viktor Govako)_

### 경로 설정 및 내비게이션

- 새 기능! 도보 경로에서도 자갈길 등 비포장 도로를 피할 수 있습니다. **비포장 도로 피하기**를 도보, 자전거, 자동차 모드별로 설정할 수 있습니다 _(Alexander Borsuk)_
- 막다른 길이나 끊어진 도로 근처에서 경로를 찾지 못하거나 너무 멀리 우회하던 문제를 해결했습니다 _(Viktor Govako)_

### 지도, 검색 및 번역

- 2026년 12월 22일 기준 OSM 데이터
- 지도 업데이트 및 다운로드 재시도 시 저장 공간 확인 기능을 수정했습니다 _(Alexander Borsuk)_
- 앰퍼샌드(&)나 따옴표가 들어간 OpenStreetMap 변경 세트 설명을 저장할 때 발생하던 문제를 수정했습니다 _(Leonard Schwier)_
- 키릴 문자나 라틴 문자로 세르비아어를 입력해 산장과 대피소를 검색할 수 있습니다. **경로 표시**와 **경로 숨기기**도 세르비아어로 번역했습니다 _(ssarajo14-hue, Alexander Borsuk)_
- 지도, 영업 시간 및 자전거 관련 벨라루스어 번역이 개선되었습니다 _(Dmitry Gribenchuk)_
- 지도에서 방공호를 찾을 수 있습니다 _(Mikhail Listratsenka, Viktor Govako)_
- 우크라이나어 번역을 업데이트했습니다 _(Nnifria)_

### iOS 전용

- 새 기능! iPhone DUO 지원 _(Kiryl Kaveryn)_
- 경유지를 추가하거나 제거하면 음성 안내가 자동으로 재개됩니다 _(Alexander Borsuk)_
- 고도 차트를 드래그하여 트랙에 합류할 위치를 선택하세요. 드래그하면 강조 표시된 구간과 방향 화살표가 함께 이동합니다 _(Kiryl Kaveryn)_
- 확대한 고도 차트를 드래그하는 도중 화면 배치가 바뀌면 앱이 종료되거나 차트가 갑자기 이동하던 문제를 수정했습니다 _(Alexander Borsuk)_
- 트랙 기록 중에 앱으로 돌아올 때 표시되던 알림을 제거했습니다 _(Kiryl Kaveryn)_
- 트랙을 기록하는 도중에 **삭제하기**를 탭해도 확인 창에서 **기록 계속하기**를 선택할 수 있습니다 _(Kiryl Kaveryn)_
- 확대 및 축소 버튼과 현재 위치 버튼이 나침반이나 트랙 기록 버튼을 가리던 문제를 해결했습니다 _(Kiryl Kaveryn)_
- 창의 너비가 충분히 넓을 경우, iPad에서는 검색 결과와 장소 세부 정보가 나란히 표시됩니다 _(Kiryl Kaveryn)_
- 검색 제안을 더 쉽게 탭할 수 있으며, 글자를 키워도 제안과 그 아래 검색 결과가 가지런히 정렬됩니다 _(Kiryl Kaveryn)_
- 지도 다운로드에 실패할 때마다 해당 지역에 대한 경고가 한 번 표시됩니다 _(Viktor Govako)_
- 지도 목록에서 **반복**을 탭하면 필요한 경우 앱에서 모바일 데이터 사용 권한을 요청합니다 _(Viktor Govako)_

### Android 전용

- 새 기능! 지도에서 등산로나 자전거 경로를 탭한 다음 **길 안내**를 탭해 경로를 따라가세요 _(Mikhail Listratsenka)_
- 새 기능! **Android Auto**에서 운전 모드로 트랙을 따라갈 수 있습니다 _(Mikhail Listratsenka)_
- 내비게이션 메뉴에서 트랙 기록을 시작할 수 있습니다. 빨간색 기록 버튼을 탭하면 진행 상황을 확인할 수 있습니다 _(Mikhail Listratsenka)_
- **길 안내**를 탭한 후 화면을 회전해도 **시작** 버튼이 계속 표시됩니다. 가로 모드에서는 지도 다운로드 버튼이 경로 계획 패널 옆에 표시됩니다 _(Alexander Borsuk)_
- 길 안내를 시작할 때 앱이 종료되던 문제를 해결했습니다. 시작에 실패해도 다시 시도할 수 있도록 경로를 유지합니다 _(Alexander Borsuk, Mikhail Listratsenka)_
- 경로 계획 화면으로 돌아가면 조작 버튼과 **화면 켜짐 유지** 설정이 복원됩니다 _(Mikhail Listratsenka)_
- 검색 패널이 올라오는 동안 장소 정보를 열었더라도 정보를 닫으면 검색 결과가 다시 표시됩니다 _(Mikhail Listratsenka)_
- 태블릿에서 지도 버튼이 화면을 가리지 않도록 했습니다 _(Mikhail Listratsenka)_
- 다른 지도 레이어를 전환할 때 등고선을 보려면 지도를 확대하라는 안내가 더 이상 표시되지 않습니다 _(Aryan Singh)_
- 다크 모드에서 **시작** 버튼 가장자리가 울퉁불퉁하게 보이던 문제를 해결했습니다 _(Prakamy Awasthi)_
- **Android Auto**에서 **전화기에서 계속**을 탭하면 지도 링크와 공유받은 트랙이 올바르게 열립니다

### 데스크톱 전용

- Linux 버전은 이제 GeoClue를 직접 사용합니다. 지원되는 Flatpak 환경에서는 데스크톱 권한 대화 상자에서 위치 접근을 허용할 수 있습니다 _(Vladislav Shadiuk)_
- OpenStreetMap 편집기에서 장소 이름을 저장할 때 발생하던 문제를 해결했습니다 _(Helge Titlestad)_

---

[베타 테스트](https://beta.omaps.app)에 참여해 실제 경로에서 새 기능이 어떻게 작동하는지 알려 주세요.

Organic Maps를 사용하고 [지원해 주셔서](@/contribute/index.ko.md) 감사합니다! 여러분이 [보내 주시는](@/donate/index.ko.md) 크리스마스 선물은 Organic Maps를 누구나 무료로 사용할 수 있는 오픈 소스 앱으로 유지하는 데 도움이 됩니다.

Organic Maps 팀 드림 🎄🎁🎅

{{ <references lang /> }}
