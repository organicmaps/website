---
title: "Bagaimana cara menyiapkan pengubah teks menjadi ucapan secara luring di Android?"
description: "Pilih mesin pengubah teks menjadi ucapan di Android, unduh suara, dan uji secara luring di Organic Maps."
updated: "2026-12-31"
slug: "teks-ke-ucapan-di-android"
aliases:
  - "/id/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="ringkasan"></span><span id="instructions"></span><span id="petunjuk"></span>Buka pengaturan Android dan cari **Teks ke ucapan**. Pilih mesin suara yang terpasang, unduh suara untuk bahasamu, dan putar contohnya. Di Organic Maps, pilih bahasa yang sama untuk panduan suara lalu uji suaranya. Jika suara baru tidak berfungsi setelah kamu mengganti mesin sistem, mulai ulang Organic Maps.

<details id="screenshots">
<summary><span id="tangkapan-layar"></span>Contoh layar pengaturan Android</summary>

Tangkapan layar ini menunjukkan **Aksesibilitas → Output teks ke ucapan** di salah satu perangkat Android. Nama dan lokasi menu berbeda menurut versi Android dan produsen. Cara termudah untuk menemukan pengaturan biasanya dengan mencari **Teks ke ucapan**.

| Pengaturan Android | Pengaturan aksesibilitas |
| --- | --- |
| ![Pengaturan Android dengan Aksesibilitas disorot](tts_config_1.png) | ![Pengaturan aksesibilitas dengan Output teks ke ucapan disorot](tts_config_2.png) |

</details>

## Mesin suara mana yang mendukung bahasa saya? {#engines}

Mesin suara dan paket bahasa luring yang tersedia berbeda menurut perangkat. Kamu bisa mencoba Google Speech Services, mesin dari produsen perangkat, atau mesin sumber terbuka seperti [RHVoice](https://rhvoice.org/). RHVoice tersedia di [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) dan [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Buka RHVoice dan unduh suara](https://rhvoice.org/installation/) sebelum memilihnya sebagai mesin sistem.

Gunakan tabel di bawah untuk menemukan mesin yang mendukung bahasamu. Sebelum memasangnya, periksa daftar suara terbaru dan apakah suara tersebut berfungsi saat luring. Dukungan berbeda menurut perangkat dan versi. Beberapa entri menjelaskan fitur yang direncanakan untuk rilis mendatang.

<details>
<summary>Bandingkan mesin suara berdasarkan bahasa</summary>

{{ <tts_table lang /> }}

</details>

## Bagaimana cara menguji suara saat luring? {#testing}

<span id="pengujian"></span>Sebelum bepergian, putuskan koneksi internet. Di Organic Maps, buka **Pengaturan → Petunjuk Suara** dan aktifkan petunjuk suara. Pilih bahasa yang sudah diunduh, periksa penggeser volume, lalu ketuk **Menguji petunjuk suara (TTS, Text-To-Speech)**. Jika pengujian tidak ada atau tidak terdengar suara, coba putar contoh suara di pengaturan Android. Periksa suara yang diunduh, volume media, dan koneksi Bluetooth. Jika panduan tetap tidak terdengar atau berhenti saat layar mati, [atasi masalah panduan suara](@/faq/voice/cant-hear-instructions/index.id.md).

<details>
<summary>Contoh layar pengujian suara Organic Maps</summary>

Tangkapan layar ini menunjukkan tombol untuk menguji panduan suara. Tampilannya mungkin berbeda di versi aplikasimu.

![Pengaturan Organic Maps dengan Uji petunjuk suara disorot](tts_test.png)

</details>

## Apa yang harus saya lakukan jika Pengaturan tiba-tiba tertutup saat membuka Teks ke ucapan di LineageOS? {#workarounds}

<span id="solusi"></span>Seorang pengguna LineageOS 18.1 yang hanya memasang satu mesin pengubah teks menjadi ucapan [melaporkan bahwa Pengaturan tiba-tiba tertutup saat membuka Output teks ke ucapan](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Jika ini terjadi dengan RHVoice, coba langkah berikut.

1. Pasang mesin kedua, seperti [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), bersama RHVoice.
2. Buka kembali **Output teks ke ucapan**, pilih eSpeak sebagai mesin pilihan, lalu putar contoh suara.
3. Buka RHVoice, unduh dan uji suara untuk bahasamu, lalu pilih RHVoice sebagai mesin pilihan sistem.
4. Uji lagi suara di pengaturan Android dan Organic Maps.

Solusi ini telah membantu beberapa pengguna, tetapi tidak akan mengatasi semua masalah pengubahan teks menjadi ucapan. Jika Pengaturan masih tiba-tiba tertutup, sertakan model perangkat dan versi sistem saat melaporkan masalah ke LineageOS. Jika contoh suara terdengar di pengaturan Android tetapi Organic Maps tetap tidak bersuara, [periksa pengaturan panduan suara](@/faq/voice/cant-hear-instructions/index.id.md).
