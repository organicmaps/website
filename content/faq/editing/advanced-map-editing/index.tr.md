---
title: "Yolları, binaları veya patikaları nasıl eklerim? Bir yerin konumunu değiştirebilir miyim?"
description: "Yolları, patikaları ve binaları OpenStreetMap’te düzenle. Diğer katkıcıların düzenlemeleri nasıl incelediğini ve değişiklikler çakışırsa ne yapman gerektiğini öğren."
updated: "2026-12-31"
slug: "daha-gelişmiş-harita-düzenlemeyi-nasıl-yapabilirim"
aliases:
  - "/tr/faq/editing/advanced-map-editing/"
taxonomies:
  faq: ["harita-düzenleme"]
extra:
  order: 30
---

<span id="openstreetmap-editors"></span><span id="openstreetmap-duzenleyicileri"></span><span id="id-editor"></span>Mevcut bir yerin konumunu değiştirmek ya da yol, patika ve bina sınırlarını eklemek veya değiştirmek için bir OpenStreetMap düzenleyicisi kullan. Organic Maps bu düzenlemeleri desteklemez. Bilgisayarda tarayıcından [iD Editor](https://www.openstreetmap.org/edit) uygulamasını aç.

1. [OpenStreetMap.org](https://www.openstreetmap.org/) adresinde hesap oluştur veya oturum aç.
2. Değiştirmek istediğin konuma git ve **Düzenle** düğmesine tıkla.
3. Düzenleme yapmaya yeni başlıyorsan iD Editor’ın adım adım kılavuzunu izle.
4. Değişikliklerini yap ve anlaşılır bir açıklamayla kaydet.

Telefonda iOS için [Go Map!!](https://apps.apple.com/us/app/go-map/id592990211) veya Android için [Vespucci](https://play.google.com/store/apps/details?id=de.blau.android) kullanabilirsin. LearnOSM’de [Go Map!!](https://learnosm.org/en/mobile-mapping/gomap/) ve [Vespucci](https://learnosm.org/en/mobile-mapping/vespucci/) için eğitimler var. Daha basit düzenlemeler için [Every Door](https://every-door.app/) veya [StreetComplete](https://streetcomplete.app/) uygulamasını dene.

## OpenStreetMap etiketleri nasıl çalışır? {#tags-how-the-osm-data-model-works}

<span id="etiketler-osm-veri-modeli-nasil-calisir"></span>OpenStreetMap bir öğenin türünü, erişim kurallarını, yüzeyini, çalışma saatlerini ve diğer ayrıntılarını tanımlamak için etiketler kullanır. Her etiket bir anahtarı bir değerle eşleştirir. Örneğin bir restoranda `amenity=restaurant` etiketi bulunabilir. `cuisine=*` ve `opening_hours=*` etiketleri daha fazla ayrıntı sağlar. Düzenleyici, yaygın etiketler için formlar sunar. iD Editor’da etiketleri incelemek için öğenin kenar çubuğundaki **Etiketler** bölümünü genişlet.

<span id="community-and-wiki"></span><span id="topluluk-ve-wiki"></span>Bir şeyi nasıl haritalayacağından emin değilsen [OpenStreetMap Wiki](https://wiki.openstreetmap.org/) sayfasına bak veya [OpenStreetMap topluluk forumunda](https://community.openstreetmap.org/c/help-and-support) sor.

## Düzenlemelerimi kim inceliyor? Başka biri aynı yeri değiştirirse ne olur? {#osm-review}

<span id="what-happens-with-my-edits"></span><span id="duzenlemelerime-ne-olacak"></span>OpenStreetMap’e yapılan katkılar herkese açıktır. Diğer katkıcılar bunları inceleyip düzeltebilir ancak düzenlemeler her zaman yayımlanmadan önce incelemeden geçmez. Değişikliklerini gönderdiğinde Organic Maps, desteklenen düzenlemeleri nesnenin OpenStreetMap’teki güncel sürümüyle birleştirmeye çalışır. Başka biri nesneyi değiştirmiş veya silmişse gönderme işlemi başarısız olabilir. Düzenlemen görünmüyorsa durumunu kontrol et.

Diğer katkıcılardan soru gelip gelmediğini görmek için OpenStreetMap mesajlarını kontrol et. Kullanıcı adın ve katkıların herkese açıktır. Gönderme işlemi başarılı olursa diğer kullanıcılar, değişikliklerini içeren bir harita güncellemesini indirdiklerinde bu değişiklikleri Organic Maps’te görebilir. [Harita güncellemelerinin nasıl işlediğini ve harita verilerinin tarihini nerede bulacağını](@/faq/map/update-offline-maps/index.tr.md#map-data-date) öğren.

## OpenStreetMap’e nasıl not eklerim? {#osm-note}

Haritayı kendin düzenleyemiyorsan başka bir katkıcının incelemesi için not bırakabilirsin.

1. [OpenStreetMap.org](https://www.openstreetmap.org/) sitesini aç ve haritayı tam konuma yakınlaştır. Yanıtları takip etmek istiyorsan oturum aç.
2. **Haritaya not ekle** seçeneğini belirle ve işaretçiyi doğru konuma yerleştir.
3. Hatayı, orada ne olması gerektiğini ve bunu nereden bildiğini açıkla. Bir işletmeyse adını ve sunduğu hizmetleri belirt. **Not Ekle** seçeneğini seç.

Notlar herkese açıktır, bu yüzden özel iletişim bilgilerini ekleme. Bir gönüllünün konuyu incelemesi zaman alabilir. Not eklediğinde harita hemen değişmez ve özel bir yer imi kaydedilmez. Ayrıca [Organic Maps’te bir harita hatası bildirebilirsin](@/faq/editing/map-errors/index.tr.md).
