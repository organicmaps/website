---
title: "自分のアプリに Organic Maps を組み込めますか？ SDK はありますか？"
description: "Android アプリで Organic Maps SDK を使う方法、サンプルコード、ライセンス、iOS 版の計画を紹介します。"
updated: "2026-12-31"
taxonomies:
  faq: ["開発者向け"]
extra:
  order: 20
---

はい。Android SDK で地図の表示、オフライン検索、地図のダウンロード、ブックマーク、ルート検索といった Organic Maps の機能を Android アプリに追加できます。[organicmaps/sdk-android のサンプル](https://github.com/organicmaps/sdk-android)で、地図の表示、オフライン用地図のダウンロード、検索、ルートの計画、ナビゲーションの方法がわかります。

設定や API の詳細については [Android SDK 組み込みガイド](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md)をご覧ください。SDK は開発中なので、更新時には API の変更を確認してください。iOS SDK も計画しています。それまでは iOS アプリから[外部 API](@/faq/developers/external-api/index.ja.md) を使って Organic Maps を開き、情報をやり取りできます。

## Organic Maps のソースコードを再利用できますか？ {#license}

プロジェクト独自のソースコードは Apache License 2.0 で配布されています。リポジトリの[ライセンス](https://github.com/organicmaps/organicmaps/blob/master/LICENSE)と同梱コンポーネントの注意書きを確認してください。ソースコードと地図データなどの素材には別々のライセンスが適用されます。
