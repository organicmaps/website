---
title: "Mengapa lokasi saya hilang atau tidak akurat di Organic Maps?"
description: "Pelajari apa yang perlu diperiksa jika Organic Maps tidak menemukan posisi GPS atau menampilkannya secara tidak akurat, serta arti lingkaran dan panah di peta."
updated: "2026-12-31"
slug: "aplikasi-tidak-dapat-menemukan-posisi-saya-di-peta"
aliases:
  - "/id/faq/map/can-not-find-position/"
taxonomies:
  faq: ["lokasi-dan-kompas"]
extra:
  order: 10
---

Aktifkan layanan lokasi di perangkat dan izinkan Organic Maps menggunakan lokasi presisimu. Pergilah ke luar ruangan dengan pandangan jelas ke langit dan tunggu sampai perangkat menerima sinyal satelit. Bangunan dan kondisi medan bisa menghalangi sinyal. Koneksi internet bisa membantu perangkat menemukan posisi lebih cepat, tetapi GPS berfungsi tanpa data seluler.

Periksa apakah aplikasi peta lain di perangkat mengalami masalah yang sama. Beberapa tablet tidak memiliki penerima sinyal satelit, jadi periksa spesifikasi modelmu. Pelajari [arti lingkaran dan panah di sekitar posisimu](@/faq/map/can-not-find-position/index.id.md#accuracy-circle).

## Pengaturan lokasi Android {#android-location-settings}

Di izin aplikasi pada perangkat, izinkan Organic Maps menggunakan lokasimu dan aktifkan **Lokasi presisi** jika tersedia. Di Android 12 atau lebih baru, pengaturan akurasi perangkat biasanya ada di **Pengaturan → Lokasi → Layanan lokasi → Akurasi Lokasi**. Di Android 9–11, cari di **Lokasi → Lanjutan → Akurasi Lokasi**. Pada versi lama, cari **Akurasi tinggi** di **Mode lokasi**. Nama menu berbeda menurut produsen.

Jika posisimu berhenti diperbarui, perbarui Organic Maps terlebih dahulu. Rilis Desember 2026 meningkatkan pemulihan GPS saat layanan lokasi Google berhenti merespons. Jika masalah terus terjadi, buka **Pengaturan → Privasi** di aplikasi. Jika **Layanan Lokasi Google Play** aktif, coba nonaktifkan. Aktifkan kembali jika akurasi memburuk. Di versi F-Droid, opsi ini nonaktif secara default dan mungkin muncul meski perangkat tidak memiliki layanan yang kompatibel.

Jika masalah hanya terjadi saat layar mati, periksa [pembatasan perekaman latar belakang dan lokasi](@/faq/bookmarks/android-track-recording/index.id.md). Jika juga terjadi saat aplikasi terbuka, [laporkan masalahnya](@/faq/app/report-a-bug/index.id.md) dan sertakan model perangkat, pengaturan, dan apa yang kamu amati.

## Pengaturan lokasi iPhone dan iPad {#iphone-and-ipad-location-settings}

Buka **Pengaturan → Privasi & Keamanan → Layanan Lokasi → Organic Maps**. Aktifkan akses lokasi dan **Lokasi Tepat**. Hanya model iPad Wi-Fi + Cellular yang memiliki GPS bawaan.

## Apa arti lingkaran di sekitar posisi saya? Mengapa saya melihat titik, bukan panah? {#accuracy-circle}

Lingkaran menunjukkan tingkat ketelitian perangkat dalam memperkirakan posisimu. Lingkaran yang lebih besar berarti akurasi lebih rendah. Posisi sebenarnya masih mungkin berada di luar lingkaran.

Titik tanpa panah bisa berarti perangkat mengetahui posisinya tetapi tidak bisa menentukan arah hadapnya. Titik saja tidak berarti posisi tidak akurat. Beberapa perangkat, termasuk sejumlah tablet, tidak memiliki kompas.

Jika posisimu benar tetapi panah menunjuk ke arah yang salah, lihat [pemecahan masalah kompas](@/faq/location/compass-and-orientation/index.id.md).
