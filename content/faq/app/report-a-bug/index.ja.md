---
title: "バグを報告したりログを送ったりするにはどうすればいいですか？"
description: "Organic Maps のバグ報告に必要な情報、ログの送信方法、問題の調査に役立つ検索コマンドを紹介します。"
updated: "2026-12-31"
taxonomies:
  faq: ["アプリ"]
extra:
  order: 80
---

Android では**設定 → ヘルプ**を開き、iOS では画面下のツールバーの最初のボタンをタップします。**バグを報告**を選びます。[support@organicmaps.app](mailto:support@organicmaps.app) にメールを送ることもできます。[GitHub の課題](https://github.com/organicmaps/organicmaps/issues)を検索し、まだ報告されていない場合は新しい課題を作成することもできます。

端末の機種、OS のバージョン、アプリのバージョンをお知らせください。どんな操作をして、何が起こると期待し、実際には何が起きたかを説明してください。地図やルート検索の問題では、座標、地図データの日付、移動手段、関連する設定も含めてください。スクリーンショットや短い画面録画も役立ちます。ファイルをインポートできない場合は、個人情報を含まない小さなサンプルを添付してください。

ログの送信が必要な場合は、Android または iOS の Organic Maps の設定でログ記録をオンにして問題を再現します。アプリから送信する前に報告内容を確認してください。診断ファイルやスクリーンショットに現在地などの個人情報が含まれる場合があります。送信後はログ記録をオフにします。iOS でアプリが異常終了した場合は、端末の設定の「解析データ」から該当する Organic Maps のクラッシュレポートを探してください。

## 問題を調べるための特別な検索コマンドはありますか？ {#debug-commands}

はい。たとえば `?edits` と入力すると、端末上の OpenStreetMap の編集状況を確認できます。コマンドによっては地図の表示や診断情報の記録方法が変わります。特定の問題の調査に限って使用してください。アプリを再起動しても変更が残ることがあります。

[最新のデバッグコマンド一覧](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md)でコマンドを調べるか、問題について受け取った指示に従ってください。

よくある問題については、まず[アプリの異常終了](@/faq/app/crash/index.ja.md)、[GPS の問題](@/faq/map/can-not-find-position/index.ja.md)、[地図のダウンロード](@/faq/map/cant-download-maps/index.ja.md)、[予想外のルート](@/faq/navigation/routing-problems/index.ja.md)のガイドをご覧ください。
