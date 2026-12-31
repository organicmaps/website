---
title: "Bir hatayı nasıl bildirebilirim veya günlükleri nasıl gönderebilirim?"
description: "Organic Maps hata raporuna neleri eklemen gerektiğini, günlükleri nasıl göndereceğini ve hangi arama komutlarının sorun gidermeye yardımcı olabileceğini öğren."
updated: "2026-12-31"
taxonomies:
  faq: ["uygulama"]
extra:
  order: 80
---

Android’de **Ayarlar → Yardım** bölümünü aç veya iOS’ta alt araç çubuğundaki ilk düğmeye dokun. **Hata bildir** seçeneğini seç. Ayrıca [support@organicmaps.app](mailto:support@organicmaps.app) adresine e-posta gönderebilir veya [GitHub’daki sorunlar](https://github.com/organicmaps/organicmaps/issues) arasında arama yapıp sorun henüz bildirilmemişse yeni bir kayıt açabilirsin.

Cihaz modelini, işletim sistemi sürümünü ve uygulama sürümünü belirt. Ne yaptığını, ne beklediğini ve ne olduğunu açıkla. Harita veya rota sorunları için koordinatları, harita verilerinin tarihini, ulaşım modunu ve ilgili ayarları ekle. Ekran görüntüleri veya kısa bir ekran kaydı yardımcı olabilir. Bir dosyayı içe aktaramıyorsan kişisel veri içermeyen küçük bir örnek ekle.

Günlük göndermen gerekiyorsa Android veya iOS’ta Organic Maps ayarlarından günlük kaydını aç ve sorunu tekrarla. Raporu uygulamadan göndermeden önce incele. Tanılama dosyaları ve ekran görüntüleri konumunu veya başka kişisel bilgilerini içerebilir. Ardından günlük kaydını kapat. Uygulama iOS’ta çöktüyse cihazın Analiz Verileri ayarlarında o ana ait bir Organic Maps çökme raporu ara.

## Sorun gidermeye yönelik özel arama komutları var mı? {#debug-commands}

Evet. Örneğin, yerel OpenStreetMap düzenlemelerinin durumunu kontrol etmek için `?edits` yaz. Bazı komutlar haritanın görünümünü veya uygulamanın tanılama bilgilerini kaydetme şeklini değiştirir. Bunları yalnızca belirli bir sorunu giderirken kullan. Bazı değişiklikler uygulamayı yeniden başlattıktan sonra da geçerli kalabilir.

Komutu [güncel hata ayıklama komutları listesinde](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) ara veya sorununla ilgili aldığın talimatları izle.

Yaygın sorunlar için [uygulama çökmeleri](@/faq/app/crash/index.tr.md), [GPS sorunları](@/faq/map/can-not-find-position/index.tr.md), [harita indirmeleri](@/faq/map/cant-download-maps/index.tr.md) veya [beklenmeyen rotalar](@/faq/navigation/routing-problems/index.tr.md) ile ilgili kılavuzlardan başla.
