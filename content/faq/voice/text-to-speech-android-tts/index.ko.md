---
title: "Android에서 오프라인 텍스트 음성 변환을 어떻게 설정하나요?"
description: "Android에서 텍스트 음성 변환 엔진을 선택하고 음성을 다운로드한 뒤 Organic Maps에서 오프라인으로 테스트하세요."
updated: "2026-12-31"
slug: "text-to-speech-tts-and-voice-directions-on-android"
aliases:
  - "/ko/faq/voice/text-to-speech-android-tts/"
  - "/ko/faq/text-to-speech-android-tts/"
taxonomies:
  faq: ["음성 안내"]
extra:
  order: 20
---

<span id="summary"></span><span id="yoyag"></span><span id="instructions"></span><span id="seoljeong-bangbeob"></span>Android 설정에서 **텍스트 음성 변환**을 검색하세요. 설치된 음성 엔진을 선택하고 원하는 언어의 음성을 다운로드한 후 샘플을 재생하세요. Organic Maps의 음성 안내에서 같은 언어를 선택하고 음성을 테스트하세요. 시스템 엔진을 바꾼 뒤 새 음성이 작동하지 않으면 Organic Maps를 다시 시작하세요.

<details id="screenshots">
<summary><span id="seoljeong-hwamyeon"></span>Android 설정 화면 예시</summary>

이 스크린샷은 한 Android 기기의 **접근성 → 텍스트 음성 변환 출력** 화면입니다. 메뉴 이름과 위치는 Android 버전과 제조사에 따라 다릅니다. 보통 **텍스트 음성 변환**을 검색하는 것이 설정을 찾는 가장 쉬운 방법입니다.

| Android 설정 | 접근성 설정 |
| --- | --- |
| ![접근성이 강조 표시된 Android 설정](tts_config_1.png) | ![텍스트 음성 변환 출력이 강조 표시된 접근성 설정](tts_config_2.png) |

</details>

## 어떤 음성 엔진이 내 언어를 지원하나요? {#engines}

사용할 수 있는 음성 엔진과 오프라인 언어 팩은 기기마다 다릅니다. Google 음성 서비스, 기기 제조사의 엔진, [RHVoice](https://rhvoice.org/) 같은 오픈 소스 엔진을 사용해 볼 수 있습니다. RHVoice는 [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android)와 [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/)에서 받을 수 있습니다. 시스템 엔진으로 선택하기 전에 [RHVoice를 열고 음성을 다운로드하세요](https://rhvoice.org/installation/).

아래 표에서 원하는 언어를 지원하는 엔진을 찾으세요. 설치 전에 최신 음성 목록과 오프라인 작동 여부를 확인하세요. 기기와 버전에 따라 지원 범위가 다릅니다. 일부 항목은 향후 출시가 예정된 기능을 설명합니다.

<details>
<summary>언어별 음성 엔진 비교</summary>

{{ <tts_table lang /> }}

</details>

## 오프라인에서 음성을 어떻게 테스트하나요? {#testing}

<span id="eumseong-annae-teseuteu"></span>여행 전에 인터넷 연결을 끊으세요. Organic Maps에서 **설정 → 음성 지침**을 열고 음성 안내를 켜세요. 다운로드한 언어를 선택하고 음량 슬라이더를 확인한 후 **음성 길 안내 테스트**(TTS, 텍스트 음성 변환)를 누르세요. 테스트가 없거나 소리가 들리지 않으면 Android 설정에서 샘플을 재생해 보세요. 다운로드한 음성, 미디어 음량, Bluetooth 연결을 확인하세요. 계속 안내가 안 들리거나 화면이 꺼지면 안내가 멈추는 경우 [음성 안내 문제 해결 방법](@/faq/voice/cant-hear-instructions/index.ko.md)을 참고하세요.

<details>
<summary>Organic Maps 음성 테스트 화면 예시</summary>

스크린샷에 음성 안내를 테스트하는 버튼이 표시되어 있습니다. 사용 중인 앱 버전에서는 다르게 보일 수 있습니다.

![음성 안내 테스트가 강조 표시된 Organic Maps 설정](tts_test.png)

</details>

## LineageOS에서 텍스트 음성 변환을 열 때 설정 앱이 비정상 종료되면 어떻게 하나요? {#workarounds}

<span id="munjega-balsaenghal-ddae"></span>텍스트 음성 변환 엔진을 하나만 설치한 LineageOS 18.1 사용자가 [텍스트 음성 변환 출력을 열 때 설정 앱이 비정상 종료됐다고 보고했습니다](https://gitlab.com/LineageOS/issues/android/-/issues/3678). RHVoice에서 이 문제가 발생하면 다음 단계를 시도하세요.

1. RHVoice 외에 [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/) 등의 두 번째 엔진을 설치하세요.
2. **텍스트 음성 변환 출력**을 다시 열고 eSpeak을 기본 엔진으로 선택한 뒤 샘플을 재생하세요.
3. RHVoice를 열고 원하는 언어의 음성을 다운로드해 테스트한 후 RHVoice를 시스템 기본 엔진으로 선택하세요.
4. Android 설정과 Organic Maps에서 음성을 다시 테스트하세요.

이 해결 방법이 일부 사용자에게 도움이 되었지만 모든 텍스트 음성 변환 문제가 해결되지는 않습니다. 설정 앱이 계속 종료된다면 LineageOS에 신고할 때 기기 모델과 시스템 버전을 포함하세요. Android 설정에서는 샘플이 들리는데 Organic Maps에서 소리가 나지 않으면 [음성 안내 설정을 확인하세요](@/faq/voice/cant-hear-instructions/index.ko.md).
