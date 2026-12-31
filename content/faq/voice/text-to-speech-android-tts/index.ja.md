---
title: "Android でオフラインの音声読み上げを設定するにはどうすればいいですか？"
description: "Android で音声合成エンジンを選び、音声をダウンロードして Organic Maps でオフラインで試す方法を紹介します。"
updated: "2026-12-31"
slug: "androidのテキスト読み上げtts"
aliases:
  - "/ja/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["音声案内"]
extra:
  order: 20
---

<span id="summary"></span><span id="gai-yao"></span><span id="instructions"></span><span id="shou-shun"></span>Android の設定を開いて**テキスト読み上げ**を検索します。インストール済みの音声合成エンジンを選び、使いたい言語の音声をダウンロードしてサンプルを再生します。Organic Maps の音声案内で同じ言語を選んで試してみてください。システムのエンジンを変更しても新しい音声が使えない場合は Organic Maps を再起動します。

<details id="screenshots">
<summary><span id="sukurinsiyotuto"></span>Android の設定画面の例</summary>

以下はある Android 端末の**ユーザー補助 → テキスト読み上げの出力**の画面です。メニュー名や場所は Android のバージョンやメーカーによって異なります。通常は**テキスト読み上げ**で検索するのが一番簡単です。

| Android の設定 | ユーザー補助の設定 |
| --- | --- |
| ![ユーザー補助を強調表示した Android の設定](tts_config_1.png) | ![テキスト読み上げの出力を強調表示したユーザー補助の設定](tts_config_2.png) |

</details>

## どの音声合成エンジンが自分の言語に対応していますか？ {#engines}

利用できる音声合成エンジンやオフライン言語パックは端末によって異なります。Google の音声サービス、端末メーカーのエンジン、[RHVoice](https://rhvoice.org/) などのオープンソースのエンジンを試せます。RHVoice は [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) と [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) から入手できます。システムのエンジンに指定する前に、[RHVoice を開いて音声をダウンロード](https://rhvoice.org/installation/)してください。

下の表で使いたい言語のエンジンを探してください。インストール前に、現在提供されている音声の一覧とオフラインで使えるかどうかを確認しましょう。対応状況は端末やバージョンによって異なります。将来のリリースで予定されている機能も一部含まれています。

<details>
<summary>言語別に音声合成エンジンを比較する</summary>

{{ <tts_table lang /> }}

</details>

## オフラインで音声を試すにはどうすればいいですか？ {#testing}

<span id="tesuto"></span>旅行前にインターネット接続を切ります。Organic Maps で**設定 → 音声指示**を開き、音声案内をオンにします。ダウンロードした言語を選び、音量スライダーを確認して、**音声案内をテストする**（TTS、Text-To-Speech）をタップします。テストがない場合や音が出ない場合は Android の設定でサンプルを再生してみてください。ダウンロードした音声、メディアの音量、Bluetooth 接続を確認します。それでも案内が聞こえない、または画面を消すと止まる場合は、[音声案内の問題への対処法](@/faq/voice/cant-hear-instructions/index.ja.md)をご覧ください。

<details>
<summary>Organic Maps の音声テスト画面の例</summary>

画像は音声案内をテストするボタンを示しています。アプリのバージョンによって見た目が違う場合があります。

![音声案内をテストする項目を強調表示した Organic Maps の設定](tts_test.png)

</details>

## LineageOS でテキスト読み上げを開くと設定アプリが異常終了する場合はどうすればいいですか？ {#workarounds}

<span id="hui-bi-ce"></span>音声合成エンジンが 1 つしか入っていない LineageOS 18.1 のユーザーから、[テキスト読み上げの出力を開くと設定アプリが異常終了するとの報告](https://gitlab.com/LineageOS/issues/android/-/issues/3678)がありました。RHVoice で同じ問題が起きたら次の手順を試してください。

1. RHVoice に加えて [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/) など 2 つ目のエンジンをインストールします。
2. **テキスト読み上げの出力**を開き直し、eSpeak を優先エンジンにしてサンプルを再生します。
3. RHVoice を開き、使いたい言語の音声をダウンロードしてテストします。その後、システムの優先エンジンに RHVoice を選びます。
4. Android の設定と Organic Maps でもう一度音声をテストします。

この回避策で直った例もありますが、すべての読み上げの問題が解決するとは限りません。設定アプリがまだ異常終了する場合は、LineageOS に報告するときに端末の機種とシステムのバージョンも含めてください。Android の設定でサンプルを再生できても Organic Maps では音が出ない場合は、[音声案内の設定を確認](@/faq/voice/cant-hear-instructions/index.ja.md)してください。
