# Changelog

Semua perubahan penting pada proyek ini dicatat di file ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), dan versi mengikuti [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- Migrasi library utama dari `@itsliaaa/baileys` ke [`llamabaileys`](https://github.com/glarceny/LlamaBaileys) (`git+https://github.com/glarceny/LlamaBaileys.git`).
- Mengganti seluruh import `@itsliaaa/baileys` di `index.js`, `stenly.js`, `lib/myfunc.js`, dan semua plugin menjadi `llamabaileys`.
- Pairing code sekarang mengikuti standar Baileys: kode 8 karakter dibuat otomatis oleh `sock.requestPairingCode(phoneNumber)` tanpa kode custom hardcoded.
- Socket dibuat dengan `auth: state` standar Baileys dan listener `creds.update` didaftarkan lebih awal agar kredensial pairing langsung tersimpan.
- Pairing code diminta otomatis saat koneksi siap dan hanya sekali per sesi; nomor dibaca dari argumen CLI, `PAIRING_NUMBER`, atau prompt.
- Reconnect setelah koneksi putus diberi jeda 2 detik.
- Menambahkan dependency `ws` untuk kompatibilitas WebSocket di Node.js 20.
- Memperbarui plugin `plugins/main/baileys.js` agar merekomendasikan LlamaBaileys.
- Memperbarui README: requirement Node.js 20.19+, dokumentasi pairing code, daftar command/fitur, permission, dan struktur plugin.

### Removed

- Menghapus pemakaian kode pairing custom `STENLYCL` dan fallback pairing manual.
- Menghapus dependency `@itsliaaa/baileys` dari `package.json` dan `package-lock.json`.

### Documentation

- Menambahkan file `CHANGELOG.md`.
- Melengkapi dokumentasi command `/antilink`, `/hd`, `/uptime`, `/crm`, permission pengguna, serta struktur folder plugin dan `lib/`.

## [1.0.0] - 2026-09-13

### Added

- Base bot WhatsApp dengan Node.js dan Baileys.
- Pairing code WhatsApp dan penyimpanan session di folder `session/`.
- Menu interaktif berbasis kategori plugin.
- Mode public dan self.
- Manajemen owner dan premium dari file JSON.
- Sistem plugin auto-load dan hot-reload tanpa restart.
- Plugin awal: menu, owner, source code, antilink grup, manajemen owner/premium, eksekusi JavaScript/shell owner, mode bot, uptime, relay pesan (`/crm`), dan upscale gambar (`/hd`).
