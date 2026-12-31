---
title: "Organic Maps’te konumum neden görünmüyor veya hatalı görünüyor?"
description: "Organic Maps GPS konumunu bulamazsa veya yanlış gösterirse neleri kontrol etmen gerektiğini, haritadaki dairenin ve okun ne anlama geldiğini öğren."
updated: "2026-12-31"
slug: "uygulama-konumumu-haritada-bulamıyor"
aliases:
  - "/tr/faq/map/can-not-find-position/"
taxonomies:
  faq: ["konum-ve-pusula"]
extra:
  order: 10
---

Cihazında konum hizmetlerini aç ve Organic Maps’in tam konumunu kullanmasına izin ver. Dışarıda gökyüzünü net olarak görebileceğin bir yere çık ve cihazının uydu sinyali almasını bekle. Binalar ve arazi sinyali engelleyebilir. İnternet bağlantısı cihazının konumunu daha hızlı bulmasına yardımcı olabilir ancak GPS mobil veri olmadan da çalışır.

Cihazındaki başka bir harita uygulamasında da aynı sorunun olup olmadığını kontrol et. Bazı tabletlerde uydu alıcısı bulunmadığından kendi modelinin teknik özelliklerine bak. [Konumunun etrafındaki dairenin ve okun ne anlama geldiğini](@/faq/map/can-not-find-position/index.tr.md#accuracy-circle) öğren.

## Android konum ayarları {#android-location-settings}

Cihazının uygulama izinlerinde Organic Maps’in konumunu kullanmasına izin ver ve varsa **Tam konum** seçeneğini aç. Android 12 veya sonraki sürümlerde cihazın doğruluk ayarlarını genellikle **Ayarlar → Konum → Konum hizmetleri → Konum Doğruluğu** altında bulabilirsin. Android 9–11 sürümlerinde **Konum → Gelişmiş → Konum Doğruluğu** bölümüne bak. Daha eski sürümlerde **Konum modu** altında **Yüksek doğruluk** seçeneğini ara. Menü adları üreticiye göre değişir.

Konumun güncellenmeyi durdurursa önce Organic Maps’i güncelle. Aralık 2026 sürümü, Google’ın konum hizmeti yanıt vermediğinde GPS ile konumun yeniden belirlenmesini iyileştirdi. Sorun devam ederse uygulamada **Ayarlar → Gizlilik** bölümünü aç. **Google Play Konum Hizmetleri** açıksa kapatmayı dene. Doğruluk azalırsa tekrar aç. F-Droid sürümünde bu seçenek varsayılan olarak kapalıdır ve cihazında uyumlu bir hizmet olmasa bile görünebilir.

Sorun yalnızca ekran kapalıyken ortaya çıkıyorsa [arka planda kayıt ve konum kısıtlamalarını](@/faq/bookmarks/android-track-recording/index.tr.md) kontrol et. Uygulama açıkken de oluyorsa [sorunu bildir](@/faq/app/report-a-bug/index.tr.md) ve cihaz modelini, ayarlarını ve gözlemlerini belirt.

## iPhone ve iPad konum ayarları {#iphone-and-ipad-location-settings}

**Ayarlar → Gizlilik ve Güvenlik → Konum Servisleri → Organic Maps** bölümünü aç. Konum erişimini ve **Tam Konum** seçeneğini etkinleştir. Yalnızca Wi-Fi + Cellular iPad modellerinde yerleşik GPS bulunur.

## Konumumun etrafındaki daire ne anlama geliyor? Neden ok yerine nokta görüyorum? {#accuracy-circle}

Daire, cihazının konumunu ne kadar hassas bir şekilde tahmin edebildiğini gösterir. Daire büyüdükçe hassasiyet azalır. Gerçek konumun yine de dairenin dışında kalabilir.

Ok yerine nokta görünmesi, cihazının konumunu bildiği ancak hangi yöne baktığını belirleyemediği anlamına gelebilir. Nokta tek başına konumun hatalı olduğu anlamına gelmez. Bazı tabletler de dahil olmak üzere kimi cihazlarda pusula yoktur.

Konumun doğru ancak ok yanlış yönü gösteriyorsa [pusula sorunlarını giderme](@/faq/location/compass-and-orientation/index.tr.md) bölümüne bak.
