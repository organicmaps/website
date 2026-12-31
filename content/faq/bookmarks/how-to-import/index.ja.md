---
title: "ブックマークや GPX トラックを Organic Maps にインポートするにはどうすればいいですか？"
description: "Android と iOS に KML、KMZ、GPX、GeoJSON、対応する Google Takeout ファイルをインポートする方法と、Android で KMB ファイルに保存したリストを iPhone に移す方法を紹介します。"
updated: "2026-12-31"
slug: "ブックマークとトラックのインポート"
aliases:
  - "/ja/faq/bookmarks/how-to-import/"
taxonomies:
  faq: ["ブックマークとトラック"]
extra:
  order: 30
---

Organic Maps は KML、KMZ、GPX、GeoJSON ファイルをインポートできます。Google Takeout の GeoJSON 形式の **Saved Places.json** にも対応します。他の JSON ファイルは変換が必要な場合があります。下の[ポリゴン領域をインポートする方法](@/faq/bookmarks/how-to-import/index.ja.md#kml-polygons)もご覧ください。

ファイルを端末にダウンロードし、**アプリで開く**または**共有**から Organic Maps を選びます。**ブックマークとトラック**を開いて**ブックマークとトラックをインポートする**をタップすることもできます。Android ではフォルダを選ぶと、その中とサブフォルダの対応ファイルをインポートできます。一部のフォルダは Android によってアクセスが制限されます。iOS ではファイルを 1 つずつ選びます。1 つの KMZ バックアップに複数のリストが含まれることもあります。

Android は KMB ファイルにも対応しています。iOS のファイル選択画面には表示されません。リストを iPhone に移すには、Android で KMB ファイルをインポートしてリストを KMZ ファイルとしてエクスポートし、iPhone でその KMZ ファイルを開きます。

インポートしたリストを**ブックマークとトラック**で確認してください。ファイルが開かない場合は、端末内に保存されていることを確認し、アプリを更新してアプリ内からインポートしてみてください。失敗した場合は、[問題を報告](@/faq/app/report-a-bug/index.ja.md)してください。ファイル形式、エラーメッセージ、個人情報を含まないサンプルファイルを添えてください。重複を防ぐため、もう一度インポートする前にリストを確認してください。

[Google Maps や MAPS.ME から保存した場所を移す方法](@/faq/bookmarks/import-from-google-maps-and-mapsme/index.ja.md)や[インポートした GPX トラックに沿って進む方法](@/faq/navigation/navigate-gpx-track/index.ja.md)をご覧ください。

## ポリゴン領域のインポート、表示、エクスポートはできますか？ {#kml-polygons}

はい。公園の境界や調査範囲などのポリゴンを KML、KMZ、GeoJSON ファイルからインポートできます。保存した場所やトラックと一緒に表示され、色付きの輪郭線や塗りつぶし、内部の穴にも対応しています。

領域を残すにはリストを KMZ または GeoJSON としてエクスポートします。GPX はポリゴンを保存できないため、領域が 1 つでもあるリストでは**GPXをエクスポートする**は使えません。
