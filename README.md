# StenlyBotBase

Base bot WhatsApp yang saya pakai untuk mulai mengembangkan bot dengan Node.js dan Baileys.

Fitur yang sudah ada:

- Pairing code WhatsApp standar Baileys (kode 8 karakter otomatis).
- Menu interaktif dengan tombol kategori.
- Mode public dan self.
- Manajemen owner dan premium lewat file JSON.
- Sistem plugin dengan auto-load dan hot-reload tanpa restart bot.
- Antilink grup WhatsApp.
- Relay pesan dan snippet kode (`/crm`).
- Upscale gambar via API (`/hd`, khusus premium).
- Utilitas owner: evaluasi JavaScript (`=>`), eksekusi shell (`$`), dan uptime bot.

## Install

Butuh Node.js 20.19 atau lebih baru (disarankan Node 22+).

```bash
git clone https://github.com/glarceny/StenlyBotBase.git
cd StenlyBotBase
npm install
npm start
```

Saat pertama kali dijalankan, masukkan nomor WhatsApp dengan format seperti ini:

```text
628xxxxxxxxxx
```

Nomor juga bisa langsung diberikan lewat command:

```bash
node index.js 628xxxxxxxxxx
```

atau:

```bash
PAIRING_NUMBER=628xxxxxxxxxx node index.js
```

Setelah berhasil terhubung, session akan tersimpan di folder `session/`. Folder tersebut tidak ikut masuk repository.

Pairing code memakai mekanisme standar Baileys: kode 8 karakter dibuat otomatis oleh `sock.requestPairingCode(phoneNumber)` tanpa kode custom.

## Command

Prefix default: `/`

**Umum & tools**

```text
/menu
/allmenu
/menu <kategori>
/owner
/sc
/script
/getsc
/crm
/crm -snipp
/hd [2|4]
/hd <url-gambar>
```

- `/crm` dan `/crm -snipp`: khusus premium/owner, harus dipakai sambil reply pesan. `/crm` mengirim file kode relay ke folder `debug/`, sedangkan `-snipp` mengirim snippet kode relay.
- `/hd`: khusus user premium, harus reply gambar atau sertakan URL gambar. Scale bisa `2` (default) atau `4`.

**Grup**

```text
/antilink on
/antilink off
```

- Khusus owner dan hanya bisa dipakai di grup.
- Bot harus menjadi admin grup agar antilink bisa aktif dan menghapus link `chat.whatsapp.com` otomatis.

**Manajemen akses & mode**

```text
/addowner 628xxx
/addown 628xxx
/delowner 628xxx
/delown 628xxx
/addprem 628xxx
/delprem 628xxx
/public
/self
/uptime
```

- `/addowner`, `/delowner`, `/addprem`, `/delprem`, `/public`, dan `/self` hanya untuk creator/bot.
- Target bisa berupa nomor atau mention anggota grup, dan diverifikasi lewat `onWhatsApp`.
- `/uptime` bisa dipakai owner.
- Mode public/self berlaku untuk sesi berjalan dan tidak tersimpan permanen setelah restart.

**Command owner tambahan**

```text
=> kode-javascript
$ perintah-shell
```

- Hanya untuk creator. Gunakan dengan hati-hati karena bisa mengeksekusi kode/shell secara langsung.

Pengaturan utama ada di `control/settings.js`, daftar owner di `lib/database/owner.json`, dan daftar premium di `lib/database/premium.json`.

## Plugin

Plugin ada di folder `plugins/`. Saat ini strukturnya:

```text
plugins/
├── grup/
│   └── antilink.js
├── main/
│   ├── baileys.js   auto-reply info LlamaBaileys
│   ├── menu.js
│   ├── owner.js
│   └── sc.js
├── owner/
│   ├── addown.js
│   ├── addprem.js
│   ├── exec.js
│   ├── modebot.js
│   └── uptime.js
└── tools/
    ├── crm.js
    └── hd.js
```

Plugin dengan `before` hook (seperti `antilink` dan `baileys`) berjalan sebelum pencarian command. Flag permission yang didukung: `owner`, `premium`, `group`, dan `admin`.

Contoh plugin sederhana:

```javascript
module.exports = {
    name: "contoh",
    category: "info",
    command: ["contoh"],
    run: async ({ reply, args }) => {
        await reply(args.join(" ") || "Halo");
    }
};
```

Simpan file tersebut sebagai `plugins/info/contoh.js`. Plugin akan terdeteksi otomatis, dan kategori `Info Menu` akan muncul di `/menu`.

Kalau file plugin diedit atau dihapus, perubahan akan diproses oleh plugin watcher tanpa restart bot.

Kalau plugin baru belum muncul, cek log bot dan pastikan file tersebut berekstensi `.js` serta berada di dalam subfolder `plugins/`.

## Kalau Pairing Gagal

Hapus folder `session/` hanya jika ingin melakukan pairing ulang, lalu jalankan bot lagi. Kalau session masih ada, bot akan langsung mencoba memakai session tersebut dan tidak akan meminta nomor baru.

## Struktur Singkat

```text
control/settings.js  konfigurasi bot
index.js             koneksi WhatsApp dan pairing code
stenly.js            handler pesan dan permission
lib/plugins.js       loader dan watcher plugin
lib/myfunc.js        utilitas umum
lib/target.js        resolusi target nomor/JID
lib/converter.js     utilitas konversi media (FFmpeg)
lib/menu.js          helper section menu
plugins/             fitur-fitur bot
lib/database/        owner.json, premium.json, antilink.json
lib/media/           gambar menu
```

Lihat riwayat perubahan di [CHANGELOG.md](CHANGELOG.md).

## PM2

Kalau ingin menjalankan bot di background:

```bash
pm2 start index.js --name stenly-bot -- 628xxxxxxxxxx
pm2 save
```

Lihat log dengan:

```bash
pm2 logs stenly-bot
```

## Catatan

Ini masih berupa base bot, bukan bot dengan banyak fitur siap pakai. Beberapa utilitas media membutuhkan FFmpeg. Dependency utama Baileys menggunakan [LlamaBaileys](https://github.com/glarceny/LlamaBaileys) (`llamabaileys`).

## Kontribusi

Simpan fitur baru sebagai plugin di dalam `plugins/`, jalankan pengecekan syntax sebelum push, dan sertakan penjelasan singkat di pull request.

```bash
node --check plugins/path/fitur.js
```

Lisensi proyek: MIT.
