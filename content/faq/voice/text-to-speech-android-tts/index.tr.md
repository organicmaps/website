---
title: "Android’de çevrimdışı metin okuma özelliğini nasıl ayarlarım?"
description: "Android’de bir metin okuma motoru seç, bir ses indir ve Organic Maps’te çevrimdışı olarak test et."
updated: "2026-12-31"
slug: "androidde-metinden-konuşmaya"
aliases:
  - "/tr/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["sesli-yönlendirme"]
extra:
  order: 20
---

<span id="summary"></span><span id="ozet"></span><span id="instructions"></span><span id="talimatlar"></span>Android ayarlarını aç ve **Metin okuma** seçeneğini ara. Yüklü bir metin okuma motoru seç, kendi dilinde bir ses indir ve bir örnek dinle. Organic Maps’te sesli yönlendirme için aynı dili seç ve sesi test et. Sistem motorunu değiştirdikten sonra yeni ses çalışmazsa Organic Maps’i yeniden başlat.

<details id="screenshots">
<summary><span id="ekran-goruntuleri"></span>Örnek Android ayar ekranları</summary>

Bu ekran görüntüleri bir Android cihazda **Erişilebilirlik → Metin okuma çıkışı** bölümünü gösteriyor. Menü adları ve konumları Android sürümüne ve üreticiye göre değişir. Ayarı bulmanın en kolay yolu genellikle **Metin okuma** araması yapmaktır.

| Android ayarları | Erişilebilirlik ayarları |
| --- | --- |
| ![Erişilebilirlik seçeneğinin vurgulandığı Android ayarları](tts_config_1.png) | ![Metin okuma çıkışının vurgulandığı erişilebilirlik ayarları](tts_config_2.png) |

</details>

## Hangi metin okuma motorları dilimi destekliyor? {#engines}

Kullanılabilir metin okuma motorları ve çevrimdışı dil paketleri cihaza göre değişir. Google Speech Services’ı, cihazının üreticisinin sunduğu motoru veya [RHVoice](https://rhvoice.org/) gibi açık kaynaklı bir motoru deneyebilirsin. RHVoice’a [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) ve [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) üzerinden ulaşabilirsin. Sistem motoru olarak seçmeden önce [RHVoice’u aç ve bir ses indir](https://rhvoice.org/installation/).

Dilin için uygun motorları bulmak üzere aşağıdaki tabloyu kullan. Motoru yüklemeden önce güncel ses listesine ve seslerin çevrimdışı çalışıp çalışmadığına bak. Destek cihaza ve sürüme göre değişir. Bazı satırlarda gelecek bir sürüm için planlanan özellikler açıklanır.

<details>
<summary>Metin okuma motorlarını dile göre karşılaştır</summary>

{{ <tts_table lang /> }}

</details>

## Sesi çevrimdışı nasıl test ederim? {#testing}

<span id="test-etme"></span>Yolculuktan önce internet bağlantını kes. Organic Maps’te **Ayarlar → Sesli Yönlendirme** bölümünü aç ve sesli yönlendirmeyi etkinleştir. İndirdiğin bir dili seç, ses düzeyi kaydırıcısını kontrol et ve **Sesli Yönlendirmeleri Sına (TTS, Text-To-Speech)** düğmesine dokun. Test seçeneği yoksa veya hiçbir şey duymuyorsan Android ayarlarında bir örnek dinlemeyi dene. İndirdiğin sesi, medya ses düzeyini ve Bluetooth bağlantısını kontrol et. Yol tariflerini hâlâ duyamıyorsan veya ekran kapandığında ses kesiliyorsa [sesli yönlendirme sorunlarını giderme adımlarını izle](@/faq/voice/cant-hear-instructions/index.tr.md).

<details>
<summary>Örnek Organic Maps ses testi ekranı</summary>

Ekran görüntüsünde sesli yönlendirmeyi test etme düğmesi gösteriliyor. Kullandığın uygulama sürümünde farklı görünebilir.

![Sesli yönlendirme testinin vurgulandığı Organic Maps ayarları](tts_test.png)

</details>

## LineageOS’ta Metin okuma özelliğini açtığımda Ayarlar çökerse ne yapmalıyım? {#workarounds}

<span id="gecici-cozumler"></span>Yalnızca bir metin okuma motoru yüklü olan bir LineageOS 18.1 kullanıcısı [Metin okuma çıkışını açtığında Ayarlar’ın çöktüğünü bildirdi](https://gitlab.com/LineageOS/issues/android/-/issues/3678). RHVoice ile bu sorun yaşanıyorsa aşağıdaki adımları dene.

1. RHVoice’un yanına [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/) gibi ikinci bir motor yükle.
2. **Metin okuma çıkışı** bölümünü yeniden aç, tercih edilen motor olarak eSpeak’i seç ve bir örnek dinle.
3. RHVoice’u aç, diline uygun bir ses indirip test et, ardından tercih edilen sistem motoru olarak RHVoice’u seç.
4. Android ayarlarında ve Organic Maps’te metin okumayı yeniden test et.

Bu geçici çözüm bazı kullanıcılara yardımcı oldu ancak her metin okuma sorununu çözmez. Ayarlar hâlâ çöküyorsa sorunu LineageOS’a bildirirken cihaz modelini ve sistem sürümünü belirt. Android ayarlarında örnek ses çalıyor ama Organic Maps sessiz kalıyorsa [sesli yönlendirme ayarlarını kontrol et](@/faq/voice/cant-hear-instructions/index.tr.md).
