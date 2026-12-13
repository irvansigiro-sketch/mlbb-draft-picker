# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Pemain Ranked Solo & Party Mobile Legends: Bang Bang (MLBB)** di HP (mobile web, sering satu tangan dan berpindah antar-aplikasi MLBB) maupun Desktop/PC.
- **Situasi & Pekerjaan Utama:** Membuka alat bantu secara instan di tengah fase draft Ranked 5v5 (timer pick ~30 detik per giliran dan persiapan ~20 detik sebelum masuk pertandingan) untuk mencatat ban/pick, menentukan hero counter terbaik yang tetap selaras dengan komposisi tim sendiri, serta langsung menyalin rekomendasi Emblem, Battle Spell, Boots, dan 3 Core Item adaptif.

## Product Purpose

Membantu pemain Ranked MLBB mengambil keputusan draft yang tepat waktu dan akurat secara meta—bukan sekadar memilih satu counter tunggal secara buta, melainkan menyeimbangkan kebutuhan tim sendiri (frontline, CC, damage balance, sinergi UBE/setter/peel) terhadap ancaman lawan (multi-dash, heavy tank, healer/shield, attack speed, projectile, setter), sekaligus langsung menerjemahkan kondisi draft menjadi setup Emblem, Battle Spell, Boots, dan Item Core.

Keberhasilan berarti pemain dapat menyelesaikan pencatatan draft, menemukan pilihan counter + alasannya, dan melihat persiapan match (Emblem, Spell, Build) dalam hitungan detik di HP maupun Desktop tanpa kehilangan progres saat berpindah tab/aplikasi.

## Positioning

Alat bantu draft MLBB lokal berbasis single-file HTML tanpa latensi jaringan yang menggabungkan dataset lengkap 133 hero Original Server (Season 42, Patch 2.2.23 / 2.2.32) dengan mesin penilaian multi-faktor berbasis fase pick (`B1 → R1,R2 → ... → R5`), sistem anti-dash kontekstual lintas 5 lane yang memperhatikan komposisi kedua tim, serta kalkulasi Emblem, Battle Spell, Boots, dan Item Core yang beradaptasi secara sinkron terhadap rekan tim dan lawan.

## Operating Context

- Digunakan langsung berdampingan dengan aplikasi game MLBB saat fase Ban/Pick Ranked (jendela waktu ketat ~30 detik per giliran, ~20 detik fase persiapan akhir).
- Dijalankan langsung dari file lokal di browser (`mlbb-draft-picker.html`) tanpa membutuhkan server, login, atau koneksi internet; state draft disimpan otomatis di `localStorage`.
- Mendukung input cepat desktop (keyboard shortcuts `/`, `Enter`, `Esc`, `Ctrl+Z`/`Ctrl+Y`, `1/2/3`) dan navigasi satu tangan di mobile web (`390×844`).

## Capabilities and Constraints

- **Fungsionalitas terkonfirmasi:** 133 hero Original Server, urutan snake draft 5v5 + mode Ban opsional, penguncian `Slotku` & `Lane Aku`, rekomendasi per lane + tab panel tengah, analisis komposisi 5 lane & distribusi damage, kartu ringkasan `Persiapan Match Saya`, Adaptive Emblem (Utama & Alternatif), Battle Spell, Boots, 3 Core Item (termasuk rework Dominance Ice & Chastise Pauldron), Undo/Redo, skenario uji cepat, dan autosave `localStorage`.
- **Batasan arsitektur saat ini:** Tetap beroperasi sebagai single-file HTML offline yang dapat dibuka langsung di browser tanpa build step/server, namun tetap terbuka untuk dikembangkan ke struktur multi-halaman atau framework web modern di masa depan bila dibutuhkan.
- **Bahasa & terminologi:** Seluruh UI dan penjelasan menggunakan Bahasa Indonesia yang lugas, sambil mempertahankan istilah in-game MLBB asli yang dikenal pemain (`EXP`, `Jungle`, `Mid`, `Gold`, `Roam`, `Blue Side`, `Red Side`, `Retribution`, `Flicker`, `Purify`, nama Hero/Emblem/Talent/Item).
- **Fakta belum diputuskan:** Belum ada target deployment publik, backend sinkronisasi antar-perangkat, atau integrasi API patch otomatis.

## Brand Commitments

- **Nama produk:** MLBB Draft & Adaptive Emblem.
- **Identitas warna tetap (mengikat):** Mempertahankan palet `#8294C4`, `#ACB1D6`, `#DBDFEA`, `#FFEAD2` dengan teks `#000000` atau `#FFFFFF` yang disesuaikan agar selalu terbaca kontras.
- **Nada komunikasi:** Taktis, ringkas, langsung ke alasan konkret (menyebut nama hero tim & lawan yang memicu rekomendasi), tanpa jargon teknis internal.

## Evidence on Hand

- Aplikasi aktif & dataset tersemat: `mlbb-draft-picker.html` (133 hero Original Server, 7 set Emblem, 26 Talent, 47+ Item termasuk Patch 2.2.23 / 2.2.32, serta 4 skenario uji cepat bawaan).
- Riwayat evaluasi UI/UX: `.impeccable/critique/2026-12-10T10-58-08Z__mlbb-draft-picker-html.md` (ditutup setelah seluruh temuan P0–P3 diselesaikan).
- Tidak ada testimoni pengguna eksternal, metrik analitik produksi, atau aset potret hero berhak cipta di repositori; pengembangan mendatang tidak boleh mengarang angka atau klaim tersebut.

## Product Principles

1. **Kecepatan di bawah timer 30 detik:** Setiap interaksi inti (cari, ban, pick, baca alasan counter, salin build) harus dapat diselesaikan dalam sesedikit mungkin klik/ketukan tanpa kehilangan pandangan ke papan 5v5.
2. **Konteks kedua tim, bukan counter buta:** Setiap saran hero, emblem, spell, dan item harus memperhitungkan komposisi tim sendiri dan lawan sekaligus, serta menjelaskan alasannya secara eksplisit.
3. **Offline-first dan tahan gangguan:** Aplikasi harus selalu instan tanpa ketergantungan jaringan dan menjaga progres draft tetap aman saat pengguna berpindah tab atau aplikasi di HP.
4. **Kejelasan status dan pencegahan salah klik:** Target pick/ban aktif, pembeda Blue Side vs Red Side, serta aksi destruktif (Reset/Hapus) harus selalu jujur, jelas, dan mudah dibatalkan.

## Accessibility & Inclusion

- Memenuhi kontras baca minimal WCAG AA (target AAA pada seluruh pasangan teks hitam/putih di atas palet tetap).
- Mendukung penuh navigasi keyboard (fokus terlihat jelas, dialog modal dengan focus trap & `Esc`, kontrol berlabel ARIA) dan target sentuh ramah satu tangan di layar mobile (`>=40px`).
