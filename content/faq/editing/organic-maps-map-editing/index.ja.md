---
title: "OpenStreetMap とは何ですか？ 場所を追加、修正するにはどうすればいいですか？"
description: "Organic Maps で場所を追加、修正し、オフラインで編集した内容を OpenStreetMap にアップロードする方法と、編集やアップロードの問題への対処法を紹介します。"
updated: "2026-12-31"
slug: "organic-mapsでの地図編集"
aliases:
  - "/ja/faq/editing/organic-maps-map-editing/"
taxonomies:
  faq: ["地図編集"]
extra:
  order: 20
---

[OpenStreetMap](https://www.openstreetmap.org/) は世界中の協力者が維持する地図データベースです。Organic Maps はそのデータを使って場所、道路、小道を表示し、ルートを計画します。OpenStreetMap に投稿すると、Organic Maps や同じデータを使う他のアプリの改善に役立ちます。

場所の追加や詳細の修正は次の手順で行います。

1. ダウンロード済みの地域の地図を更新します。
2. [OpenStreetMap アカウント](https://www.openstreetmap.org/user/new)がなければ作成し、Organic Maps の OpenStreetMap 設定からログインします。
3. 既存の場所を選んで**場所を編集**をタップするか、メインメニューで**OpenStreetMap に場所を追加**を選んで新しい場所の位置を正確に指定します。
4. 新しい場所にはカテゴリを選びます。名前、営業時間、ウェブサイトなど、わかる情報を入力または修正します。**階**の欄には地上階なら 0、地下 1 階なら −1 を入力します。
5. 変更を保存します。インターネットに接続するとアプリが変更をアップロードできます。

非公開のブックマークを保存しても、OpenStreetMap に場所が公開されることはありません。内蔵エディターで編集できるのは対応する施設などの地点です。場所を移動したり、道路、湖、建物の輪郭を追加したりするには [OpenStreetMap のエディター](@/faq/editing/advanced-map-editing/index.ja.md)を使ってください。必要なカテゴリや入力欄がない場合は[修正内容をメモに残して](@/faq/editing/advanced-map-editing/index.ja.md#osm-note)ください。

## **場所を編集**が使えないのはなぜですか？ {#editing-disabled}

アプリを更新し、該当地域の地図をダウンロードまたは更新してください。地図が古いと編集できないことがあります。最新の地図でも Organic Maps で編集できない地物や項目があります。

**場所を編集**ボタンがなくても、OpenStreetMap アカウントは正常に機能している場合があります。アプリが対応していない変更には [OpenStreetMap のエディター](@/faq/editing/advanced-map-editing/index.ja.md)を使うか、[メモを追加](@/faq/editing/advanced-map-editing/index.ja.md#osm-note)してください。

## オフラインで編集した地図はいつアップロードされますか？ 失敗したらどうすればいいですか？ {#upload-edits}

オフラインでは、Organic Maps が対応する編集内容を端末に保存します。アップロードするには、インターネットに接続し、OpenStreetMap にログインして、完了までアプリを開いたままにします。アップロードに成功すると変更は公開されます。

保留中の編集やエラーは検索欄に `?edits` と入力して確認できます。アップロードに失敗した場合はインターネット接続と OpenStreetMap のログイン状態を確認し、[エラーメッセージを報告](@/faq/app/report-a-bug/index.ja.md)してください。未送信の編集がある間は、アプリのアンインストールやデータの消去をしないでください。

他のユーザーが[変更を含む地図更新](@/faq/map/update-offline-maps/index.ja.md#map-data-date)をダウンロードすると、その人の Organic Maps にも反映されます。
