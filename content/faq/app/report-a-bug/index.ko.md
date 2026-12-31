---
title: "오류를 신고하거나 로그를 보내려면 어떻게 하나요?"
description: "Organic Maps 오류 신고에 포함할 내용, 로그를 보내는 방법, 문제 해결에 유용한 검색 명령어를 알아보세요."
updated: "2026-12-31"
taxonomies:
  faq: ["앱"]
extra:
  order: 80
---

Android에서는 **설정 → 도움말**을 열고, iOS에서는 하단 도구 모음의 첫 번째 버튼을 누르세요. **오류 신고**를 선택하세요. [support@organicmaps.app](mailto:support@organicmaps.app)으로 이메일을 보내거나 [GitHub 이슈](https://github.com/organicmaps/organicmaps/issues)를 검색한 뒤 아직 보고되지 않은 문제라면 새 이슈를 등록할 수도 있습니다.

기기 모델, 운영 체제 버전, 앱 버전을 포함하세요. 어떤 작업을 했고 어떤 결과를 예상했으며 실제로 어떤 일이 일어났는지 설명해 주세요. 지도나 경로 문제라면 좌표, 지도 데이터 날짜, 이동 수단, 관련 설정을 알려 주세요. 스크린샷이나 짧은 화면 녹화도 도움이 됩니다. 파일을 가져올 수 없다면 개인정보가 없는 작은 예시 파일을 첨부하세요.

로그를 보내야 한다면 Android나 iOS에서 Organic Maps 설정을 열어 로그 기록을 켜고 문제를 재현하세요. 앱에서 전송하기 전에 신고 내용을 검토하세요. 진단 파일과 스크린샷에는 현재 위치 등 개인정보가 포함될 수 있습니다. 전송한 뒤에는 로그 기록을 끄세요. iOS에서 앱이 비정상 종료됐다면 기기 설정의 분석 데이터에서 해당 Organic Maps 충돌 보고서를 찾아보세요.

## 문제 해결에 쓰는 특별한 검색 명령어가 있나요? {#debug-commands}

네. 예를 들어 `?edits`를 입력하면 기기에 저장된 OpenStreetMap 편집 내용의 상태를 확인할 수 있습니다. 일부 명령은 지도 표시 방식이나 앱의 진단 정보 기록 방식을 변경합니다. 특정 문제를 해결할 때만 사용하세요. 앱을 다시 시작해도 일부 변경 사항이 유지될 수 있습니다.

[최신 디버그 명령어 목록](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md)에서 명령어를 찾거나 해당 문제에 대해 받은 지침을 따르세요.

흔히 발생하는 문제는 먼저 [앱 비정상 종료](@/faq/app/crash/index.ko.md), [GPS 문제](@/faq/map/can-not-find-position/index.ko.md), [지도 다운로드](@/faq/map/cant-download-maps/index.ko.md), [예상과 다른 경로](@/faq/navigation/routing-problems/index.ko.md)에 관한 안내를 참고하세요.
