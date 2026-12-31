---
title: "Başka bir uygulama yerleri göstermek veya rota planlamak için Organic Maps’i açabilir mi?"
description: "Başka bir Android veya iOS uygulamasından Organic Maps’te yer göstermek, arama yapmak veya rota planlamak için derin bağlantıları ve harici API’yi kullan."
updated: "2026-12-31"
taxonomies:
  faq: ["geliştiriciler-için"]
extra:
  order: 10
---

Evet. Başka bir uygulama, harici API ile Organic Maps’i açarak bir veya daha fazla yeri gösterebilir, arama yapabilir veya rota planlayabilir. Örneğin bir seyahat uygulaması haritada önerilen durakları gösterebilir. Android’de bir uygulama senden haritada bir nokta seçmeni isteyebilir. Ardından uygulama o noktanın koordinatlarını alır.

[omaps.app/api adresindeki etkileşimli API ve derin bağlantı örneklerini](https://omaps.app/api) dene. Entegrasyon kodunu ve örnek uygulamaları Swift ve Objective-C için [organicmaps/api-ios](https://github.com/organicmaps/api-ios), Java ve Kotlin için [organicmaps/api-android](https://github.com/organicmaps/api-android) deposunda bulabilirsin. Bu API’ler cihazda yüklü Organic Maps uygulamasını açar. Haritaları bir Android uygulamasına entegre etmek için [SDK’yı](@/faq/developers/sdk/index.tr.md) kullan.
