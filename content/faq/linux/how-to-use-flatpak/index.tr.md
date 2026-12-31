---
title: "Organic Maps’i Linux’ta Flatpak ile nasıl kurar ve kullanırım?"
description: "Linux’ta Organic Maps’i Flatpak ile yükle, çevrimdışı haritalar indir, masaüstü denetimleriyle rota planla ve yer imlerini yönet."
updated: "2026-12-31"
slug: "uygulamanın-flatpak-sürümünü-nasıl-kullanırım"
aliases:
  - "/tr/faq/linux/how-to-use-flatpak/"
taxonomies:
  faq: ["linux"]
extra:
  order: 10
---

Flatpak ve Flathub’ı ayarladıktan sonra `flatpak install flathub app.organicmaps.desktop` komutunu çalıştır. Uygulamalar menüsünden Organic Maps’i başlat.

Fare tekerleği veya araç çubuğuyla haritayı yakınlaştır ve ihtiyacın olan her bölgenin haritasını indir. Araç çubuğundaki **Harita İndir** düğmesine de tıklayabilirsin. İndirdiğin haritalar çevrimdışı çalışır.

Bir düğmenin ne işe yaradığını görmek için fare imlecini üzerine getir. Son Linux sürümleri konumunu bulmak için GeoClue kullanır. Masaüstü ortamın bu özelliği destekliyorsa ve konumunu haritada görmek istiyorsan istendiğinde konum erişimine izin ver.

Bir rotanın önizlemesini görmek için rota noktası menüsünden **Başlangıç** seçeneğini belirle, ardından Shift tuşunu basılı tutarak haritadaki başlangıç noktasına sol tıkla. **Hedef** seçeneğini belirle (ekran görüntüsünde “Finish point” olarak gösterilir) ve Shift tuşunu basılı tutarak bitiş noktasına tıkla. Mevcut konumundan yol tarifi almak için boş bir rotayla başla ve yalnızca varış noktasını belirle. Uygulama konumunu bulduğunda ve rota hazır olduğunda **Rotayı takip et** düğmesine tıkla.

![Başlangıç, ara ve bitiş noktalarını gösteren rota noktası menüsü](nav_points.png)

Rotayı ve noktalarını kaldırmak için **Rotayı temizle** düğmesine tıkla.

![Araç çubuğundaki rotayı temizle düğmesi](clear_route.png)

Bir yer aramak için büyütece tıkla ve bir ad veya adres gir.

Bir yer imi kaydetmek için Alt tuşunu basılı tut ve bir yere sağ tıkla. Yer imlerini ve izlerini görüntülemek için araç çubuğundaki yıldıza tıkla.

![Yer imlerini ve izleri gösteren yıldız düğmesi](view_bookmarks.png)

Masaüstü uygulaması beta aşamasında. Denetimleri ve özellikleri mobil uygulamalardakilerden farklıdır. Linux arayüzünü geliştirmemize yardımcı olursan seviniriz.
