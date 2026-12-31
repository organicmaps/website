---
title: "他のアプリから Organic Maps を開いて場所を表示したりルートを計画したりできますか？"
description: "ディープリンクと外部 API を使って、他の Android や iOS アプリから Organic Maps で場所の表示、検索、ルートの計画ができます。"
updated: "2026-12-31"
taxonomies:
  faq: ["開発者向け"]
extra:
  order: 10
---

はい。外部 API を使うと、別のアプリから Organic Maps を開いて 1 か所以上の場所を表示したり、検索やルートの計画をしたりできます。たとえば旅行アプリでおすすめの立ち寄り先を地図上に表示できます。Android では、アプリがユーザーに地図上の地点を選ぶよう求め、その座標を受け取ることもできます。

[omaps.app/api にある API とディープリンクの動作例](https://omaps.app/api)を試してみてください。連携用コードとサンプルアプリは、Swift と Objective-C なら [organicmaps/api-ios](https://github.com/organicmaps/api-ios)、Java と Kotlin なら [organicmaps/api-android](https://github.com/organicmaps/api-android) にあります。これらの API はインストール済みの Organic Maps アプリを開きます。Android アプリに地図を組み込むには [SDK](@/faq/developers/sdk/index.ja.md) を使います。
