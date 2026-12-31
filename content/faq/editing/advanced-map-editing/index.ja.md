---
title: "道路や建物、小道を追加するにはどうすればいいですか？ 場所を移動できますか？"
description: "OpenStreetMap で道路、小道、建物を編集する方法、他の協力者が編集を確認する仕組み、変更が競合したときの対処法を紹介します。"
updated: "2026-12-31"
slug: "高度な地図編集"
aliases:
  - "/ja/faq/editing/advanced-map-editing/"
taxonomies:
  faq: ["地図編集"]
extra:
  order: 30
---

<span id="openstreetmap-editors"></span><span id="openstreetmap-noedeita"></span><span id="id-editor"></span>既存の場所を移動したり、道路や小道、建物の輪郭を追加・変更したりするには、OpenStreetMap のエディターを使います。Organic Maps はこれらの編集に対応していません。パソコンではブラウザで [iD Editor](https://www.openstreetmap.org/edit) を開いてください。

1. [OpenStreetMap.org](https://www.openstreetmap.org/) でアカウントを作成するかログインします。
2. 変更したい場所に移動して**編集**をクリックします。
3. 初めて編集する場合は iD Editor のチュートリアルに沿って操作します。
4. 編集し、変更内容がわかる説明を添えて保存します。

スマートフォンなら、iOS では [Go Map!!](https://apps.apple.com/us/app/go-map/id592990211)、Android では [Vespucci](https://play.google.com/store/apps/details?id=de.blau.android) が使えます。LearnOSM に [Go Map!!](https://learnosm.org/en/mobile-mapping/gomap/) と [Vespucci](https://learnosm.org/en/mobile-mapping/vespucci/) のチュートリアルがあります。簡単な編集には [Every Door](https://every-door.app/) や [StreetComplete](https://streetcomplete.app/) もお試しください。

## OpenStreetMap のタグとは何ですか？ {#tags-how-the-osm-data-model-works}

<span id="tagu-osm-nodetamoderunoshi-zu-mi"></span>OpenStreetMap では、地物の種類、通行条件、路面、営業時間などをタグで表します。各タグはキーと値の組です。たとえばレストランに `amenity=restaurant` というタグを付け、`cuisine=*` や `opening_hours=*` で詳細を示せます。よく使うタグには入力フォームがあります。iD Editor では地物のサイドバーで**タグ**を展開すると確認できます。

<span id="community-and-wiki"></span><span id="komiyuniteito-wiki"></span>何かを地図に登録する方法がわからない場合は [OpenStreetMap Wiki](https://wiki.openstreetmap.org/) を調べるか、[OpenStreetMap のコミュニティフォーラム](https://community.openstreetmap.org/c/help-and-support)で質問してください。

## 誰が編集内容を確認しますか？ 他の人が同じ場所を変更したらどうなりますか？ {#osm-review}

<span id="what-happens-with-my-edits"></span><span id="bian-ji-sitanei-rong-hadounarimasuka"></span>OpenStreetMap への投稿は公開されます。他の協力者が確認、修正できますが、公開前に必ず審査されるわけではありません。変更をアップロードすると、Organic Maps は対応する編集内容を OpenStreetMap 上のオブジェクトの現行版に統合しようとします。他の人がそのオブジェクトを変更または削除した場合は、アップロードに失敗することがあります。反映されない場合は編集状況を確認してください。

他の協力者から質問が届いていないか、OpenStreetMap のメッセージを確認してください。ユーザー名と投稿内容は公開されます。アップロードに成功した後、他のユーザーが変更を含む地図更新をダウンロードすると、その人の Organic Maps にも反映されます。[地図更新の仕組みと地図データの日付の確認方法](@/faq/map/update-offline-maps/index.ja.md#map-data-date)をご覧ください。

## OpenStreetMap にメモを追加するにはどうすればいいですか？ {#osm-note}

自分で地図を編集できない場合は、他の協力者が調査できるようにメモを残せます。

1. [OpenStreetMap.org](https://www.openstreetmap.org/) を開き、正確な場所まで拡大します。返信を追いたい場合はログインしてください。
2. **地図にメモを追加**を選び、マーカーを正しい位置に置きます。
3. 何が間違っているか、実際には何があるはずか、なぜそうわかるのかを説明します。店舗や事業所の場合は名前と提供するサービスも書きます。**メモを追加**を選びます。

メモは公開されるので、個人の連絡先は記載しないでください。ボランティアの調査には時間がかかる場合があります。メモの追加だけで地図がすぐに変わることはなく、非公開のブックマークも保存されません。[Organic Maps で地図の誤りを報告](@/faq/editing/map-errors/index.ja.md)することもできます。
