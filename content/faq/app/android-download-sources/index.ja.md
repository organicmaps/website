---
title: "Android 版 Organic Maps はどこからダウンロードできますか？"
description: "Android 版 Organic Maps の入手先、アップデートの仕組み、別のバージョンに切り替えるときに保存した場所を守る方法を紹介します。"
updated: "2026-12-31"
taxonomies:
  faq: ["アプリ"]
extra:
  order: 50
---

[ダウンロードページ](@/_index.ja.md#install)に Google Play、F-Droid、Huawei AppGallery、Accrescent へのリンクがあります。[GitHub Releases](https://github.com/organicmaps/organicmaps/releases) から公式の Web 版 APK をダウンロードし、Obtainium で最新の状態に保つこともできます。

Google Play 版と Huawei AppGallery 版には世界の概略地図が含まれます。他のバージョンでは、初回起動時にダウンロードする場合があります。Web 版 APK とストア版は同時にインストールできます。保存した場所や設定はそれぞれ別に管理されます。ストアによってはアプリ ID が同じでも署名証明書が異なります。別のバージョンを入れるためにアンインストールが必要な場合は、先に[ブックマークとトラックをエクスポート](@/faq/bookmarks/how-to-export/index.ja.md)してください。

F-Droid 版は microG のオープンソースの位置情報クライアントを、Web 版と Google Play 版は Google のクライアントを使います。どちらのクライアントも、端末に Google Play 開発者サービスや microG のシステムサービスをインストールしません。F-Droid 版は衛星や端末で使える他の測位手段を利用できます。特に Google Play 開発者サービスのない端末やカスタム版 Android では、バージョンによって測位の精度や安定性が異なる場合があります。現在地が表示されない、または更新されなくなった場合は、[位置情報の設定を確認](@/faq/map/can-not-find-position/index.ja.md)してください。

F-Droid は独自にアプリをビルドして公開します。通常、GitHub で Web 版 APK が公開されてから 3～7 日で F-Droid にも更新が届きますが、さらに時間がかかることもあります。
