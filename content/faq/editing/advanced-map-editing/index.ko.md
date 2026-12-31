---
title: "도로, 건물, 오솔길을 어떻게 추가하나요? 장소를 옮길 수 있나요?"
description: "OpenStreetMap에서 도로, 오솔길, 건물을 편집하는 방법과 다른 기여자의 검토 방식, 변경 사항이 충돌할 때 대처하는 방법을 알아보세요."
updated: "2026-12-31"
taxonomies:
  faq: ["지도 편집"]
extra:
  order: 30
---

<span id="openstreetmap-editors"></span><span id="openstreetmap-pyeonjib-dogu"></span><span id="id-editor"></span>기존 장소를 옮기거나 도로, 오솔길, 건물 외곽선을 추가하거나 변경하려면 OpenStreetMap 편집기를 사용하세요. Organic Maps에서는 이런 편집을 지원하지 않습니다. 컴퓨터에서는 브라우저에서 [iD Editor](https://www.openstreetmap.org/edit)를 여세요.

1. [OpenStreetMap.org](https://www.openstreetmap.org/)에서 계정을 만들거나 로그인하세요.
2. 변경할 위치로 이동해 **편집**을 클릭하세요.
3. 편집이 처음이라면 iD Editor의 튜토리얼을 따라 하세요.
4. 변경한 후 내용을 명확하게 설명하는 글을 덧붙여 저장하세요.

휴대전화에서는 iOS용 [Go Map!!](https://apps.apple.com/us/app/go-map/id592990211) 또는 Android용 [Vespucci](https://play.google.com/store/apps/details?id=de.blau.android)를 사용할 수 있습니다. LearnOSM에 [Go Map!!](https://learnosm.org/en/mobile-mapping/gomap/)과 [Vespucci](https://learnosm.org/en/mobile-mapping/vespucci/) 튜토리얼이 있습니다. 간단한 편집에는 [Every Door](https://every-door.app/)나 [StreetComplete](https://streetcomplete.app/)를 사용해 보세요.

## OpenStreetMap 태그는 어떻게 작동하나요? {#tags-how-the-osm-data-model-works}

<span id="taegeuwa-osm-deiteo-gujo"></span>OpenStreetMap은 태그로 지물의 종류, 통행 규칙, 노면, 영업시간 등 세부 정보를 나타냅니다. 각 태그는 키와 값 한 쌍으로 구성됩니다. 예를 들어 식당에는 `amenity=restaurant` 태그를 붙일 수 있고, `cuisine=*`와 `opening_hours=*`로 자세한 정보를 추가할 수 있습니다. 편집기에는 자주 쓰는 태그의 입력 양식이 있습니다. iD Editor에서 지물의 사이드바에 있는 **태그**를 펼쳐 확인하세요.

<span id="community-and-wiki"></span><span id="keomyunitiwa-wiki"></span>지도에 어떻게 표시할지 모르겠다면 [OpenStreetMap 위키](https://wiki.openstreetmap.org/)를 참고하거나 [OpenStreetMap 커뮤니티 포럼](https://community.openstreetmap.org/c/help-and-support)에 물어보세요.

## 누가 내 편집 내용을 검토하나요? 다른 사람이 같은 장소를 바꾸면 어떻게 되나요? {#osm-review}

<span id="what-happens-with-my-edits"></span><span id="sujeong-sahangeun-eoddeohge-banyeongdoenayo"></span>OpenStreetMap 기여 내용은 공개됩니다. 다른 기여자가 검토하고 수정할 수 있지만 모든 편집 내용이 공개 전에 검토되는 것은 아닙니다. 변경 사항을 업로드하면 Organic Maps는 지원되는 편집 내용을 OpenStreetMap에 있는 해당 객체의 현재 버전과 병합하려고 시도합니다. 다른 사람이 객체를 바꾸거나 삭제했다면 업로드가 실패할 수 있습니다. 편집 내용이 보이지 않으면 편집 상태를 확인하세요.

다른 기여자가 보낸 질문이 있는지 OpenStreetMap 메시지를 확인하세요. 사용자 이름과 기여 내용은 공개됩니다. 업로드가 성공한 후 다른 사용자가 변경 내용이 포함된 지도 업데이트를 다운로드하면 그 사람의 Organic Maps에도 변경 사항이 표시됩니다. [지도 업데이트 방식과 지도 데이터 날짜 확인 방법](@/faq/map/update-offline-maps/index.ko.md#map-data-date)을 알아보세요.

## OpenStreetMap에 메모를 추가하려면 어떻게 하나요? {#osm-note}

지도를 직접 편집할 수 없으면 다른 기여자가 조사할 수 있도록 메모를 남기세요.

1. [OpenStreetMap.org](https://www.openstreetmap.org/)를 열고 정확한 위치까지 확대하세요. 답변을 계속 확인하려면 로그인하세요.
2. **지도에 메모 추가**를 선택한 뒤 마커를 정확한 위치에 놓으세요.
3. 무엇이 잘못됐고 실제로 어떤 정보가 있어야 하며 어떻게 알았는지 설명하세요. 업체라면 이름과 제공하는 서비스도 적으세요. **메모 추가**를 선택하세요.

메모는 공개되므로 개인 연락처를 적지 마세요. 자원봉사자가 조사하는 데 시간이 걸릴 수 있습니다. 메모를 추가해도 지도가 바로 바뀌거나 비공개 북마크가 저장되지는 않습니다. [Organic Maps에서 지도 오류를 신고](@/faq/editing/map-errors/index.ko.md)할 수도 있습니다.
