---
title: "Bagaimana cara melaporkan bug atau mengirim log?"
description: "Pelajari informasi yang perlu disertakan dalam laporan bug Organic Maps, cara mengirim log, dan perintah pencarian yang membantu mengatasi masalah."
updated: "2026-12-31"
taxonomies:
  faq: ["app"]
extra:
  order: 80
---

Buka **Pengaturan → Bantuan** di Android atau ketuk tombol pertama di bilah alat bawah di iOS. Pilih **Laporkan gangguan**. Kamu juga bisa mengirim surel ke [support@organicmaps.app](mailto:support@organicmaps.app) atau menelusuri [masalah di GitHub](https://github.com/organicmaps/organicmaps/issues) dan membuat laporan baru jika belum ada yang melaporkannya.

Sertakan model perangkat, versi sistem operasi, dan versi aplikasi. Jelaskan apa yang kamu lakukan, hasil yang diharapkan, dan apa yang terjadi. Untuk masalah peta atau rute, sertakan koordinat, tanggal data peta, moda perjalanan, dan pengaturan yang relevan. Tangkapan layar atau rekaman layar singkat bisa membantu. Jika berkas tidak bisa diimpor, lampirkan contoh kecil tanpa data pribadi.

Jika perlu mengirim log, aktifkan pencatatan log di pengaturan Organic Maps di Android atau iOS, lalu ulangi langkah yang memicu masalah. Tinjau laporan sebelum mengirimkannya dari aplikasi. Berkas diagnostik dan tangkapan layar bisa memuat lokasi atau informasi pribadimu. Setelah itu, nonaktifkan pencatatan log. Jika aplikasi tiba-tiba tertutup di iOS, cari laporan kerusakan Organic Maps yang sesuai di pengaturan Data Analisis perangkat.

## Apakah ada perintah pencarian khusus untuk memecahkan masalah? {#debug-commands}

Ada. Misalnya, masukkan `?edits` untuk memeriksa status suntingan OpenStreetMap lokal. Beberapa perintah mengubah tampilan peta atau cara aplikasi mencatat informasi diagnostik. Gunakan hanya untuk memecahkan masalah tertentu. Beberapa perubahan bisa tetap berlaku setelah aplikasi dimulai ulang.

Cari perintahnya di [daftar perintah debug terkini](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) atau ikuti petunjuk yang kamu terima untuk masalah tersebut.

Untuk masalah umum, mulailah dengan panduan tentang [aplikasi yang tiba-tiba tertutup](@/faq/app/crash/index.id.md), [masalah GPS](@/faq/map/can-not-find-position/index.id.md), [unduhan peta](@/faq/map/cant-download-maps/index.id.md), atau [rute yang tidak sesuai harapan](@/faq/navigation/routing-problems/index.id.md).
