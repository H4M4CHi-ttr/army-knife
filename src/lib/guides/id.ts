import { atlasGuide } from "../atlas-bleed-guide.ts";
import { spriteGuide } from "../sprite-grid-guide.ts";
import { gltfGuide } from "../gltf-accessor-guide.ts";
import { mipGuide } from "../mipmap-guide.ts";
import { dibGuide } from "../dib-stride-guide.ts";
import { pcmGuide } from "../pcm-offset-guide.ts";
import { sectorGuide } from "../sector-boundary-guide.ts";
import type { ToolId } from "../catalog.ts";
import type { GuideLabels, ToolGuide } from "../guide-schema.ts";

export const guideLabelsId = {
  "usage": "Cara menggunakan",
  "example": "Contoh dan penjelasan",
  "exampleInput": "Contoh input",
  "exampleResult": "Arti hasil",
  "limitations": "Input yang didukung dan batasan",
  "languages": "Bahasa halaman",
  "allTools": "Semua alat",
  "useTool": "Gunakan alat di halaman ini",
  "javascript": "Anda dapat membaca panduan dan contoh tanpa JavaScript. Aktifkan JavaScript untuk menjalankan alat.",
  "availability": "Panduan ini tersedia baik alat diaktifkan maupun dinonaktifkan. Ruang kerja interaktif mengikuti preferensi yang disimpan di peramban ini.",
  "disabledTitle": "Alat ini dinonaktifkan",
  "disabled": "Alat ini dinonaktifkan di peramban ini. Aktifkan di Pengaturan untuk menggunakannya. Membuka panduan tidak mengubah preferensi Anda.",
  "privacy": "Input alat tetap berada di memori browser; tidak pernah dikirim, disimpan, atau ditambahkan ke URL halaman. Aplikasi ini hanya menyimpan preferensi. Tidak ada analitik atau telemetri yang digunakan."
} satisfies GuideLabels;

export const toolGuidesId = {
  "sqlite-varint": {
    "introduction": "rowid negatif memakai sembilan bita. Delapan bit pada bita kesembilan berisi data.",
    "steps": [
      "Ubah salah satu kolom untuk memperbarui kolom lainnya.",
      "Masukkan bilangan bulat bertanda 64 bit (maksimal 20 karakter).",
      "Masukkan varint SQLite terpendek (1–9 pasang digit heksadesimal, boleh dipisahkan satu spasi)."
    ],
    "exampleInput": "300",
    "exampleResult": "300 memakai dua bita, 82 2C.",
    "limitations": [
      "Satu nilai. Masukan di atas 26 karakter akan dihapus."
    ]
  },
  "iso-week": {
    "introduction": "Minggu dimulai hari Senin (1). Minggu pertama mencakup Kamis pertama tahun itu.",
    "steps": [
      "Masukkan YYYY-MM-DD atau YYYY-Www-D.",
      "Pilih hari untuk melihat tanggal minggunya."
    ],
    "exampleInput": "2021-01-01",
    "exampleResult": "2020-W53-5 adalah Jumat minggu ke-53 tahun 2020.",
    "limitations": [
      "Masukan di atas 10 karakter akan dihapus.",
      "Tanda pisah menunjukkan tanggal di luar 0001–9999."
    ]
  },
  "a1-range": {
    "introduction": "Indeks dimulai dari nol. Awal disertakan dan akhir dikecualikan.",
    "steps": [
      "Masukkan B2:D5 atau $A$1 tanpa nama lembar.",
      "Periksa jumlah sel dan salin JSON."
    ],
    "exampleInput": "B2:D5",
    "exampleResult": "4 baris × 3 kolom = 12 sel.",
    "limitations": [
      "Masukan di atas 25 karakter akan dihapus.",
      "Hanya indeks. Tambahkan sheetId dan periksa ukuran lembar sebelum digunakan."
    ]
  },
  "atlas-bleed": atlasGuide("id"),
  "sprite-grid": spriteGuide("id"),
  "gltf-accessor": gltfGuide("id"),
  "mipmap": mipGuide("id"),
  "dib-stride": dibGuide("id"),
  "pcm-offset": pcmGuide("id"),
  "sector-boundary": sectorGuide("id"),
  "cpu-affinity": {
    "introduction": "Bit 0 memilih CPU 0. Rentang tumpang tindih dihitung sekali.",
    "steps": [
      "Masukkan 0-3,8 atau 0x10. Angka 10 berarti CPU 10.",
      "Periksa jumlah dan salin masker atau daftar."
    ],
    "exampleInput": "0-3,8,10-11",
    "exampleResult": "0xd0f memilih tujuh CPU.",
    "limitations": [
      "Masukan di atas 1024 karakter akan dihapus.",
      "Tidak mendeteksi perangkat keras atau mengubah afinitas."
    ]
  },
  "css-width": {
    "introduction": "Jika min-width melebihi max-width, min-width diutamakan.",
    "steps": [
      "Masukkan 1–4 digit (0–9999 px). max-width juga menerima none.",
      "Atur padding dan lebar garis tepi solid per sisi.",
      "Bandingkan lebar konten dan lebar total kedua kotak."
    ],
    "exampleInput": "width: 400px; min-width: 320px; max-width: 280px; padding: 16px; border: 2px solid;",
    "exampleResult": "Minimum 320 px berlaku. Lebar total content-box 356 px dan border-box 320 px.",
    "limitations": [
      "Ukuran piksel tetap untuk blok biasa. Skala batang sama dan tidak mencakup margin.",
      "Lebar kotak tidak bisa kurang dari jumlah padding dan garis tepi."
    ]
  },
  "stacking-context": {
    "introduction": "A membentuk konteks tumpukan. A dan B dibandingkan sebagai satu grup dengan C. B digambar di atas latar A.",
    "steps": [
      "A berisi B. C berada setelah A pada tingkat yang sama.",
      "Masukkan auto atau 1–4 digit dengan tanda minus opsional.",
      "Alihkan A antara 0 dan auto lalu bandingkan tumpang tindihnya."
    ],
    "exampleInput": "A: 0, B: 999, C: 1",
    "exampleResult": "C paling depan. Jika A diubah ke auto, B menjadi paling depan.",
    "limitations": [
      "Hanya tiga kotak berposisi absolut ini yang dimodelkan. Tingkat yang sama dalam satu konteks mengikuti urutan pohon."
    ]
  },
  "object-fit": {
    "introduction": "Coba tata letak thumbnail dengan lanskap sintetis. Tidak memerlukan berkas gambar.",
    "steps": [
      "Masukkan dimensi asli gambar dan kotak konten dalam piksel CSS.",
      "Pilih mode penyesuaian dan geser pengatur horizontal serta vertikal.",
      "Bandingkan kedua tampilan lalu salin deklarasi CSS ke aturan gambar Anda."
    ],
    "exampleInput": "1600 × 900 → 600 × 600 · cover · 50% 50%",
    "exampleResult": "cover terpusat menampilkan 900 × 900 piksel di tengah, mulai dari x = 350.",
    "limitations": [
      "Setiap sumbu menerima 0–100% dalam langkah 1%. Atur ukuran elemen secara terpisah.",
      "Nilai dibulatkan ke 3 desimal. Area yang sangat tipis mungkin tidak terlihat pada skala pratinjau."
    ]
  },
  "dns-serial": {
    "introduction": "Periksa perubahan SOA yang diusulkan sebelum menerbitkan zona.",
    "steps": [
      "Masukkan serial SOA saat ini.",
      "Masukkan serial usulan dalam format desimal.",
      "Periksa urutan dan rentang serial yang lebih baru."
    ],
    "exampleInput": "4294967294 → 1",
    "exampleResult": "1 lebih baru sebanyak 3 langkah karena 0 mengikuti 4294967295.",
    "limitations": [
      "Hanya dua angka yang diberikan yang dibandingkan. Tidak ada kueri DNS yang dikirim.",
      "RFC 1982 menganggap jarak maju dari 1 hingga 2147483647 lebih baru. Pada 2147483648 urutannya tidak terdefinisi."
    ]
  },
  "pg-numeric": {
    "introduction": "Periksa kolom PostgreSQL NUMERIC(p,s) atau DECIMAL(p,s) sebelum mengimpor data atau mempersempit presisinya.",
    "steps": [
      "Masukkan satu bilangan desimal bertanda atau tak bertanda menggunakan digit ASCII dan titik desimal bila perlu.",
      "Atur presisi p dan skala s. Jika s melebihi p, hanya nilai pecahan yang dekat dengan nol yang muat.",
      "Bandingkan kandidat hasil pembulatan dengan batas kolom. Salin hanya tersedia jika nilainya muat."
    ],
    "exampleInput": "NUMERIC(5, 2)\n999.995",
    "exampleResult": "999.995 dibulatkan menjadi 1000.00, melampaui batas 999.99. Naikkan p menjadi 6 untuk menyimpannya pada skala yang sama.",
    "limitations": [
      "Maksimal 2.048 karakter. Tidak mendukung notasi eksponen, nilai khusus, SQL, koneksi basis data, atau batasan kolom lainnya.",
      "PostgreSQL 15+ membulatkan ke skala terlebih dahulu, memutus seri menjauhi nol. Skala negatif membulatkan ke sebelah kiri titik desimal."
    ]
  },
  "frame-timecode": {
    "introduction": "Temukan titik potong yang sama di editor atau rangkaian gambar bernomor. Gambar pertama memiliki indeks 0 dan nomor frame 1.",
    "steps": [
      "Pilih laju frame video. Pada 29.97 atau 59.94, pilih DF untuk drop-frame atau NDF untuk non-drop-frame.",
      "Masukkan indeks 1–7 digit mulai dari 0, atau gunakan HH:MM:SS:FF (HH:MM:SS;FF untuk DF).",
      "Geser satu frame per langkah untuk memeriksa potongan. Salin hanya mengambil indeks atau timecode hasil konversi."
    ],
    "exampleInput": "29.97 DF\n1799",
    "exampleResult": "Indeks 1799 adalah 00:00:59;29. Maju satu frame untuk mencapai indeks 1800 di 00:01:00;02.",
    "limitations": [
      "Hanya untuk laju konstan, mulai dari nol, dan satu siklus timecode 24 jam. Tidak membaca berkas video atau trek timecode.",
      "Waktu berlalu adalah waktu mulai frame yang dibulatkan ke milidetik. Label timecode bukan stopwatch.",
      "DF melewatkan label, bukan gambar. Kecuali setiap menit kesepuluh, frame pertama tiap menit bernomor 02 (29.97 DF) / 04 (59.94 DF)."
    ]
  },
  "cidr-aggregate": {
    "introduction": "Gabungkan daftar prefiks yang tercatat menjadi himpunan setara terkecil tanpa memperluas cakupan alamatnya.",
    "steps": [
      "Masukkan CIDR IPv4 atau IPv6 yang selaras sebagai array string JSON. Gunakan satu keluarga alamat dan prefiks desimal eksplisit; bit host akan ditolak.",
      "Duplikat dan blok yang tercakup di dalamnya hanya dihitung sekali. Penggabungan hanya dilakukan jika gabungan persisnya tidak berubah; jangan pernah mengisi celah atau menutupi bit host secara diam-diam. Hasil diurutkan secara numerik dan minimal. IPv6 yang dipetakan dari IPv4 tetap menjadi IPv6 dan mempertahankan notasi campuran yang ada.",
      "Salin atau unduh secara eksplisit daftar CIDR lengkap berakhiran baris baru (newline) atau laporan JSON lengkap. JSON mencakup keluarga alamat, jumlah input, setiap prefiks dan titik akhir, serta jumlah alamat desimal yang tepat."
    ],
    "exampleInput": "[\n  \"192.0.2.0/25\",\n  \"192.0.2.128/25\",\n  \"192.0.2.64/26\",\n  \"192.0.2.0/25\",\n  \"198.51.100.0/24\"\n]",
    "exampleResult": "Lima input IPv4 digabungkan menjadi 192.0.2.0/24 dan 198.51.100.0/24, dengan total 512 alamat berbeda. Contoh IPv6 digabungkan menjadi 2001:db8::/64 dengan tepat 18446744073709551616 alamat.",
    "limitations": [
      "Hanya gabungan himpunan alamat, bukan kebijakan perutean atau firewall. Penghitungan mencakup setiap alamat, bukan hanya host yang dapat digunakan. Tidak ada validasi keterjangkauan, kepemilikan, urutan ACL, izin, atau deployment. Interval mentah, pengurangan, dan irisan berada di luar alat ini; keluarga alamat campuran ditolak.",
      "1–128 string JSON; input UTF-8 mentah 8.192 byte; setiap CIDR 64 karakter ASCII. Memerlukan prefiks desimal eksplisit, tanpa spasi, zona, tanda kurung siku, netmask, atau angka nol di depan pada IPv4. Item yang salah akan mencegah seluruh output; posisi pertamanya ditampilkan. Hingga 2.048 unit UTF-16 diperbarui seketika; input lebih besar menunggu 800 ms atau penerapan manual, dengan pembatalan. Maksimal 128 prefiks lengkap, 128 KiB JSON, dan 8 KiB teks biasa; tanpa pemotongan. Impor dan tempelan CR/CRLF menyimpan byte asli dalam pratinjau baca-saja; ganti isi untuk mengedit lagi.",
      "Input, file, dan hasil tetap di memori dan terhapus saat navigasi alat/bahasa atau muat ulang. Tidak ada API, pencarian jaringan, telemetri, font eksternal, status input di URL, atau penyimpanan input persisten. Salin/unduh hanya berdasarkan permintaan."
    ]
  },
  "git-status": {
    "introduction": "Tempel hasil dari git status --porcelain=v1. Tambahkan --ignored untuk menyertakan entri yang diabaikan.",
    "steps": [
      "Gunakan porcelain v1 berbasis baris tanpa header branch atau stash. Git tidak mencetak apa pun jika tidak ada entri yang dilaporkan.",
      "Tanda kutip dan escape backslash dipertahankan persis seperti yang dicetak Git. Panah memisahkan path asli dari tujuan.",
      "Sebuah entri dapat dihitung sebagai staged sekaligus unstaged. Konflik dihitung terpisah, dan setiap direktori dihitung sebagai satu entri."
    ],
    "exampleInput": "MM src/app.ts\nA  tests/app.test.ts\nR  \"old -> notes.md\" -> \"release notes.md\"\nUU src/config.ts\n?? scratch/\n!! build/",
    "exampleResult": "Enam entri, termasuk tiga staged, satu unstaged, satu belum dilacak (untracked), satu diabaikan (ignored), dan satu konflik.",
    "limitations": [
      "Hingga 32 KiB teks UTF-8 dan 200 entri. LF dan CRLF didukung."
    ]
  },
  "git-branch": {
    "introduction": "Periksa nama branch literal dan jelaskan sintaks yang tidak valid tanpa menghubungi repositori.",
    "steps": [
      "Masukkan array string JSON. Spasi, huruf besar/kecil, dan ejaan Unicode dipertahankan persis.",
      "Branch literal mengizinkan nama satu tingkat dan U+0040, tetapi menolak HEAD dan tanda hubung di awal. Menolak komponen kosong/berawalan titik/berakhiran .lock, titik berurutan, titik di akhir, sintaks reflog, karakter kontrol ASCII/spasi/DEL, serta ~ ^ : ? * [ atau backslash. Tidak ada pemangkasan, perbaikan, atau normalisasi.",
      "Salin atau unduh secara eksplisit JSON lengkap: nama asli, jumlah byte UTF-8, validitas, ref lengkap (null jika tidak valid), kode masalah yang stabil, dan jumlah seluruh input."
    ],
    "exampleInput": "[\n  \"feature/checkout\",\n  \"release/v2.1\",\n  \"HEAD\",\n  \"topic..draft\",\n  \"build.lock/job\",\n  \"@\",\n  \"refs/heads/main\"\n]",
    "exampleResult": "Tujuh nama: empat valid, tiga tidak valid. HEAD dicadangkan; topic..draft dan build.lock/job melanggar sintaks. U+0040 adalah branch literal yang valid. Nama yang tampak lengkap menerima awalan refs/heads/ lagi.",
    "limitations": [
      "Hanya pemeriksaan sintaks: tidak ada pemeriksaan keberadaan, izin, aturan hosting jarak jauh, tabrakan prefiks, portabilitas sistem file, atau keamanan shell. Tidak ada ekspansi riwayat atau eksekusi perintah. Ref yang tampak lengkap diperlakukan sebagai nama literal: refs/heads/main menjadi refs/heads/refs/heads/main. Nama yang valid tidak membuktikan pembuatan branch akan berhasil.",
      "1–128 string JSON, input mentah 8.192 byte UTF-8, setiap nama 512 byte; ini adalah batas alat, bukan batas Git. Lone surrogate, BOM, JSON rusak, non-string, dan pelanggaran batas gagal tanpa output parsial. Hingga 2.048 unit UTF-16 diperbarui seketika; input lebih besar menunggu 800 ms atau penerapan manual dan dapat dibatalkan. Tabel menampilkan pratinjau 32 baris; JSON lengkap dibatasi hingga 128 KiB. Tempel/impor CR/CRLF mempertahankan byte asli dalam pratinjau baca-saja; ganti isi untuk melanjutkan pengeditan.",
      "Input/hasil tetap di memori dan terhapus saat navigasi alat/bahasa atau muat ulang. File dibaca secara lokal. Tidak ada repositori, API, telemetri, atau font eksternal yang dihubungi. Input/hasil tidak pernah masuk ke URL atau penyimpanan persisten. Salin/unduh hanya berdasarkan permintaan."
    ]
  },
  "csv-key-diff": {
    "introduction": "Gunakan alat ini untuk mengaudit dua hasil ekspor setelah migrasi atau impor. Baca ringkasan skema terlebih dahulu, lalu periksa baris-barisnya untuk melihat nilai mana yang berubah.",
    "steps": [
      "Tempel atau impor kedua tabel. Atur format masing-masing, lalu pilih satu atau beberapa kolom yang sama sebagai kunci.",
      "File unduhan mencakup semua perubahan. Teks menyerupai rumus dan nilai yang diawali tanda kutip tunggal (apostrophe) diberi tanda kutip tunggal pelindung. Impor kolom sebagai teks untuk menjaga keutuhan ID di spreadsheet."
    ],
    "exampleInput": "Before\nid,name,legacy\n001,Ada,x\n002,Lin,y\n\nAfter\nid,name,region\n003,Jo,EU\n001,Ada Lovelace,UK",
    "exampleResult": "Nilai name untuk 001 berubah, 002 dihapus, dan 003 ditambahkan. Kolom legacy dihapus dan kolom region ditambahkan.",
    "limitations": [
      "Urutan baris dan kolom tidak memengaruhi pencocokan. Kolom yang ditambahkan dan dihapus dicantumkan secara terpisah dan selnya dihitung sebagai perubahan pada baris yang cocok.",
      "Setiap input mengizinkan hingga 256 KiB, 5.000 baris data, 32 kolom, dan 20.000 sel data. Perbandingan yang lebih besar menunggu 800 ms atau dapat diterapkan secara manual dan dibatalkan.",
      "Data tetap berada di memori browser. Hanya unduhan CSV eksplisit yang menulis hasil ke file."
    ]
  },
  "binary-hex": {
    "introduction": "Periksa byte persis dalam suatu file tanpa membukanya sebagai teks atau mengirimkannya ke mana pun. Salin halaman saat ini sebagai hex dump teks biasa, dan pilih offset yang cocok untuk langsung melompat ke posisi tersebut.",
    "steps": [
      "Buka file biner lokal atau tempel pasangan byte heksadesimal yang lengkap. Hanya spasi ASCII, tab, CR, dan LF yang dapat memisahkan pasangan.",
      "Gunakan angka desimal atau heksadesimal 0x. Setiap halaman dimulai tepat pada offset tersebut dan menampilkan hingga 512 byte.",
      "Pilih posisi awal dan panjang dalam byte menggunakan desimal atau heksadesimal 0x. Pencarian hanya mencakup rentang tersebut, hingga 4 MiB, dan menyertakan kecocokan yang tumpang tindih."
    ],
    "exampleInput": "41 72 6D 79 20 4B 6E 69 66 65 00 FF 20 E6 97 A5 E6 9C AC 0A C2 A9",
    "exampleResult": "Byte ke-10 adalah NUL (00). Byte ke-11 adalah FF, yang merupakan UTF-8 tidak valid. Pencarian E6 mulai dari byte 0 sepanjang 22 byte menemukan 0x0000000d dan 0x00000010.",
    "limitations": [
      "File hingga 1 TiB. Teks heksadesimal hingga 65.536 karakter termasuk pemisah.",
      "Masukkan 1–256 pasangan byte lengkap, hingga 1.024 karakter termasuk pemisah.",
      "Setiap halaman didekodekan secara terpisah. Urutan yang rusak atau terpotong menghasilkan . Karakter kontrol dan format ditampilkan sebagai escape. Byte ASCII yang tidak dapat dicetak muncul sebagai titik pada dump.",
      "Tampilan hanya membaca potongan yang diminta, maksimal 512 byte. Pencarian hingga 4 KiB berjalan seketika. Pencarian yang lebih besar menggunakan jeda otomatis 800 ms atau penerapan manual, dengan opsi pembatalan dan batas waktu 5 detik. 64 offset cocok pertama ditampilkan dan jumlah total mencakup seluruh rentang yang diminta.",
      "Input dan hasil tetap berada di memori browser. Penyalinan eksplisit hanya menyertakan halaman hex/ASCII yang sedang aktif."
    ]
  },
  "gitignore": {
    "introduction": "Pratinjau path yang belum dilacak (untracked) mana saja yang akan diabaikan oleh Git. Gunakan nomor aturan yang dilaporkan untuk menemukan kecocokan tak terduga atau melihat direktori induk mana yang mencegah aturan negasi berlaku.",
    "steps": [
      "Tempel file .gitignore root dan satu path relatif per baris. Gunakan / di antara komponen dan akhiri path direktori dengan /.",
      "Perlakukan backslash pada path kandidat sebagai pemisah Windows",
      "Unduh laporan JSON"
    ],
    "exampleInput": "Root .gitignore rules\n# Build artifacts\nbuild/\n!build/keep.txt\n*.log\n!keep.log\n/docs/**/draft?.md\n\nCandidate paths\nbuild/keep.txt\nlogs/run.log\nlogs/keep.log\ndocs/notes/draft1.md\ndocs/guide.md",
    "exampleResult": "build/keep.txt diabaikan karena build/ diabaikan pada baris 2. logs/keep.log disertakan oleh baris 5, dan docs/notes/draft1.md diabaikan oleh baris 6.",
    "limitations": [
      "Aturan cocok terakhir yang menang untuk setiap path. Jika direktori induk diabaikan, direktori yang diabaikan paling dekat dengan root menentukan hasilnya. Pengujian peka huruf besar/kecil (case-sensitive) ini menerapkan satu file aturan root ke path yang belum dilacak. Aturan bersarang dan global, file yang sudah dilacak, serta symlink berada di luar cakupannya.",
      "Path memiliki hingga 32 komponen dan tidak boleh berisi komponen kosong, \".\" atau \"..\". Spasi bersifat signifikan. Untuk path Windows, aktifkan konversi pemisah hanya untuk kandidat dan hilangkan huruf drive serta awalan UNC.",
      "Kedua input menerima UTF-8 dengan LF atau CRLF. BOM di awal file aturan dilewati. Eksekusi besar menggunakan worker yang dapat dibatalkan dengan jeda otomatis 800 ms, penerapan manual, dan batas waktu 5 detik. Melebihi batas kerja tidak menghasilkan laporan.",
      "Input dan hasil tetap berada di memori browser. Gunakan unduhan JSON untuk menyimpan salinan secara lokal."
    ]
  },
  "hreflang": {
    "introduction": "Gunakan alat ini sebelum memublikasikan halaman terlokalisasi atau saat men-debug tautan balik (return link) yang hilang. Salin bagian head aktual dari setiap versi yang ingin dibandingkan.",
    "steps": [
      "Masukkan URL HTTP(S) absolut setiap halaman dan tempel bagian head HTML atau dokumen lengkapnya.",
      "Kedua sumber tidak dapat memverifikasi tautan balik dari tujuan di luar pasangan ini."
    ],
    "exampleInput": "Page A\nhttps://example.test/ja/\n<head>\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">\n</head>\n\nPage B\nhttps://en.example.test/guide/?edition=2&view=full\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">",
    "exampleResult": "Kedua halaman mencantumkan tujuan bahasa Jepang dan bahasa Inggris yang sama. Halaman fallback berbagi URL bahasa Inggris. Tujuan bahasa Korea belum terverifikasi.",
    "limitations": [
      "Format bahasa, aksara (script), dan wilayah diperiksa. Penetapan kode, halaman langsung (live), header, sitemap, dan pengindeksan berada di luar pemeriksaan.",
      "Setiap sumber HTML dibatasi hingga 64 KiB dan 64 deklarasi. URL dan nilai bahasa masing-masing dibatasi hingga 2.048 dan 64 byte UTF-8. Di atas total 4.096 unit UTF-16, pemeriksaan menunggu 800 ms atau dapat diterapkan secara manual dan dibatalkan.",
      "Input dan hasil tetap berada di memori browser. Tidak ada HTML yang dirender atau sumber daya yang diminta darinya."
    ]
  },
  "icalendar": {
    "introduction": "Periksa acara, pengidentifikasi zona waktu, dan definisi pengulangan dari file iCalendar (.ics) lokal atau teks yang ditempel.",
    "steps": [
      "Buka file .ics UTF-8 atau tempel isinya. Luaskan acara untuk melihat bidang dan instans pengulangan aslinya.",
      "Ini adalah inspektur acara RFC 5545. Alat ini menampilkan tanggal yang tercatat dan definisi pengulangan tanpa mengonversi zona waktu atau menjabarkan instans. Diagnostik mencakup bidang terpilih. Periksa file asli untuk properti dan komponen lainnya.",
      "Salin atau unduh laporan inspeksi lengkap. Batas pratinjau dan diagnostik yang dilewati ditampilkan di atas."
    ],
    "exampleInput": "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Army Knife//Synthetic Calendar//EN\nBEGIN:VTIMEZONE\nTZID:Example/Office\nBEGIN:STANDARD\nDTSTART:20260101T000000\nTZOFFSETFROM:+0900\nTZOFFSETTO:+0900\nEND:STANDARD\nEND:VTIMEZONE\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;TZID=Example/Office:20261125T090000\nSUMMARY:Planning\\,\n  review\nRRULE:FREQ=WEEKLY;COUNT=4\nEXDATE;TZID=Example/Office:20261202T090000\nEND:VEVENT\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nRECURRENCE-ID;TZID=Example/Office:20261209T090000\nDTSTART;TZID=Example/Office:20261209T110000\nSUMMARY:Moved planning\nEND:VEVENT\nBEGIN:VEVENT\nUID:all-day@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;VALUE=DATE:20261126\nDTEND;VALUE=DATE:20261127\nSUMMARY:Office closure\nEND:VEVENT\nEND:VCALENDAR",
    "exampleResult": "Contoh tersebut berisi acara mingguan, satu kemunculan yang dipindahkan, penutupan sepanjang hari, dan zona waktu Example/Office.",
    "limitations": [
      "Batasannya adalah input 256 KiB, 8.192 baris fisik, 8.192 unit UTF-16 per baris terurai (unfolded), 512 komponen, kedalaman bersarang 8, dan 1 MiB JSON. Input di atas 4.096 unit UTF-16 menunggu 800 ms atau dapat diterapkan secara manual. Eksekusi worker habis waktu setelah 5 detik dan dapat dibatalkan.",
      "Input dan hasil tetap di memori dan terhapus saat berpindah halaman atau memuat ulang. File dibaca secara lokal. Tidak ada sumber daya jarak jauh atau layanan kalender yang diakses."
    ]
  },
  "redis-slots": {
    "introduction": "Hitung slot dan hash tag dari key UTF-8 yang tercatat, serta bandingkan penempatannya tanpa terhubung ke Redis.",
    "steps": [
      "Masukkan array string JSON. Gunakan string kosong untuk key kosong; spasi dan karakter kontrol yang di-escape adalah bagian dari key.",
      "Hash teks tidak kosong di antara kurung kurawal buka pertama dan kurung kurawal tutup berikutnya; jika tidak ada, hash seluruh key. Pasangan pertama yang kosong menghentikan pencarian tag berikutnya. CRC16/XMODEM modulo 16384 menghasilkan slot 0–16383. Teks tidak pernah dipangkas atau dinormalisasi.",
      "Salin atau unduh secara eksplisit laporan JSON lengkap, termasuk key asli, tag yang dipilih, jumlah byte, CRC16 heksadesimal empat digit, slot bilangan bulat, dan total slot seluruh input."
    ],
    "exampleInput": "[\"{user1000}.following\", \"{user1000}.followers\", \"foo{}{bar}\", \"foo{{bar}}zap\", \"\"]",
    "exampleResult": "Dua key contoh pertama memilih user1000 dan berbagi slot 3443. Pasangan kurung kurawal pertama yang kosong me-hash seluruh key; kurung kurawal bersarang memilih bagian dalam yang pertama. Key kosong di-hash ke slot 0.",
    "limitations": [
      "Hanya aritmetika slot lokal. Slot yang sama dapat bertabrakan (collide) dan tidak membuktikan key yang sama, keberadaan key, penempatan node, ketersediaan, atau keberhasilan perintah. Hanya key teks UTF-8; key biner sembarang dan optimasi slot pola glob berada di luar alat ini.",
      "1–128 string JSON; input mentah 8.192 byte UTF-8; setiap key terdekode 1.024 byte. Key kosong dan NUL/CR/LF yang di-escape didukung. Lone surrogate, BOM, JSON rusak, dan non-string ditolak tanpa output parsial. Hingga 2.048 unit UTF-16 diterapkan seketika; input lebih besar menunggu 800 ms atau penerapan manual, dengan pembatalan. Tabel berlabel menampilkan 32 baris; JSON lengkap dibatasi hingga 64 KiB. Tempelan dan impor CR/CRLF mempertahankan byte asli dalam pratinjau baca-saja yang terlindungi; gunakan penggantian isi untuk melanjutkan pengeditan.",
      "Input dan hasil tetap di memori dan terhapus saat navigasi alat/bahasa atau muat ulang. File dibaca secara lokal; BOM dipertahankan agar dapat ditolak. Tidak ada server, analitik, atau telemetri yang dihubungi. Tidak ada input atau hasil yang disimpan di URL atau penyimpanan persisten. Salin/unduh hanya terjadi atas permintaan."
    ]
  },
  "websocket-accept": {
    "introduction": "Hitung nilai Sec-WebSocket-Accept yang diharapkan dari key klien yang tercatat dan bandingkan responsnya secara lokal, tanpa membuka koneksi.",
    "steps": [
      "Tempel nilai bidang tanpa nama header. Biarkan respons benar-benar kosong jika hanya ingin menghitung. Suntingan kecil diterapkan seketika.",
      "Salin atau unduh laporan JSON lengkap dan header respons yang diharapkan secara terpisah. Header saja bukan merupakan respons HTTP yang lengkap."
    ],
    "exampleInput": "Sec-WebSocket-Key → dGhlIHNhbXBsZSBub25jZQ==\nSec-WebSocket-Accept → s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
    "exampleResult": "Key contoh publik RFC 6455 dGhlIHNhbXBsZSBub25jZQ== menghasilkan s3pPLMBiTxaQ9kYGzzhZRbK+xOo=. Contoh respons yang tercatat cocok; tidak ada permintaan jaringan yang dibuat.",
    "limitations": [
      "Accept = Base64(SHA-1(Key terenkode + GUID)). Lakukan hash pada teks key Base64 ASCII, bukan nonce yang sudah didekodekan. SHA-1 adalah langkah protokol tetap RFC 6455.",
      "Hanya kedua nilai bidang yang tercatat ini yang diperiksa. Kecocokan tidak memvalidasi handshake lengkap, identitas peer, keacakan nonce, TLS, HTTP/2 extended CONNECT, konektivitas, atau frame. Tidak ada soket yang dibuka dan tidak ada key yang dibuat.",
      "Setiap input mentah: 128 byte UTF-8. Key: Base64 standar kanonik dengan padding untuk 16 byte (24 karakter). Respons: 20 byte (28 karakter). Hanya spasi/tab ASCII di bagian luar yang dihapus. Bit padding bukan nol, Base64URL, padding yang hilang, jeda baris, nama header, daftar, dan spasi putih lainnya ditolak. Respons yang hanya berisi spasi putih tidak valid; hanya bidang yang benar-benar kosong yang melewati perbandingan.",
      "Pembatalan menghentikan penungguan dan membuang hasil yang terlambat; proses ini tidak dapat menginterupsi fungsi digest asli itu sendiri.",
      "Input dan laporan tetap di memori dan terhapus saat navigasi alat/bahasa atau muat ulang. File UTF-8 yang dijatuhkan secara eksplisit dibaca secara lokal; BOM dipertahankan dan ditolak. Tidak ada permintaan, log, URL, atau penyimpanan persisten untuk input/hasil. Salin dan unduh memerlukan tindakan eksplisit."
    ]
  },
  "http-accept": {
    "introduction": "Bandingkan rentang Accept yang tercatat dengan Content-Type yang ditawarkan: bobot q yang tepat, prioritas wildcard, dan pengecualian, tanpa mengirim permintaan.",
    "steps": [
      "Masukkan nilai Accept dan satu Content-Type yang ditawarkan per baris. Field yang ada tetapi kosong berbeda dengan field yang tidak ada.",
      "Spesifisitas menentukan q sebelum memeringkat penawaran. Nilai q=0 yang tepat mengesampingkan wildcard positif; q yang hilang berarti 1. Bobot menggunakan perseribuan yang tepat.",
      "Bandingkan rentang yang berlaku dan nilai q yang tepat, lalu salin/unduh laporan JSON lengkap secara eksplisit jika diperlukan."
    ],
    "exampleInput": "text/*;q=0.5, text/html;q=0, application/json, application/*;q=0.8, */*;q=0.1\n\ntext/html\ntext/plain; charset=utf-8\napplication/problem+json\napplication/json\nimage/png",
    "exampleResult": "application/json berada di urutan pertama dengan q=1. text/html dikecualikan oleh q=0 spesifiknya meskipun ada text/*;q=0.5.",
    "limitations": [
      "Model parameter ASCII literal: nama/type/subtype dan nilai charset mengabaikan huruf besar/kecil; nilai lain dicocokkan persis setelah tanda kutip dihapus. Tidak ada parameter default, semantik registri, alias suffix/charset, maupun negosiasi bahasa atau encoding. Hanya wildcard */* dan type/* yang didukung. Nilai q yang bertentangan dengan spesifisitas yang sama menghapus laporan karena dianggap ambigu.",
      "Penawaran positif diperingkat berdasarkan q, dengan urutan penawaran sebagai penentu jika seri pada pratinjau ini. Ini bukan jaminan pilihan server.",
      "Tidak ada kecocokan bukan jaminan HTTP 406: server dapat mengabaikan Accept. Tidak ada server yang dihubungi atau diuji.",
      "Setiap input mentah: 8 KiB UTF-8. Maksimal 32 rentang / 64 slot koma, 32 penawaran / 64 slot baris LF atau CRLF, 16 parameter unik / 32 slot titik koma per entri. Slot kosong dihitung. Di atas 2,048 karakter gabungan: jeda 800ms, terapkan manual, atau batalkan penantian. Tidak ada hasil parsial.",
      "Input dan laporan tetap berada di memori dan dihapus saat navigasi, perubahan bahasa, atau muat ulang. Hanya salin/unduh eksplisit yang mengekspor JSON. Tidak ada input di permintaan, URL, penyimpanan, atau log."
    ]
  },
  "http-link": {
    "introduction": "Periksa target paginasi, relasi, dan parameter Link yang tercatat secara berurutan di lokal, tanpa mengambil URL.",
    "steps": [
      "Tempel satu nilai field gabungan tanpa Link: atau baris baru. Gabungkan beberapa nilai dengan koma. Perubahan kecil langsung diterapkan.",
      "Baca target yang belum di-resolve, rel pertama, dan setiap parameter. Salin atau unduh JSON secara eksplisit jika diperlukan."
    ],
    "exampleInput": "<https://api.example.invalid/items?page=2&per_page=20>; rel=\"next\"; title=\"Next, page\", <?page=9>; rel=\"last\"; type=\"application/json\", </assets/site.css>; rel=\"preload stylesheet\"; as=style",
    "exampleResult": "Tiga target tercatat: halaman berikutnya, halaman terakhir, dan tautan preload/stylesheet. Koma di dalam tanda kutip tetap berada di title; target relatif tetap tidak berubah.",
    "limitations": [
      "Hanya inspeksi struktur. Target dan anchor tetap belum di-resolve; validitas URI, entri registri, dekode title*, dan semantik atribut tidak diperiksa. Tidak ada tautan yang diikuti.",
      "UTF-8 mentah: 8 KiB; 32 tautan; 64 slot koma termasuk yang kosong; 32 parameter per tautan. Di atas 2,048 karakter: jeda 800ms/terapkan manual, dengan pembatalan yang tertunda. Tidak ada laporan parsial.",
      "Input dan hasil tetap berada di memori. Navigasi, perubahan bahasa, dan muat ulang akan menghapusnya. Hanya salin/unduh eksplisit yang mengekspor hasil."
    ]
  },
  "chrome-trace": {
    "introduction": "Setiap tugas yang terkonfirmasi mencakup posisi event, ID proses dan thread, stempel waktu trace, serta durasi yang berlalu.",
    "steps": [
      "Simpan rekaman dari panel Performance Chrome DevTools, lalu buka file .json atau .json.gz di sini. Analisis berjalan di tab ini.",
      "Pilih Terapkan untuk langsung menjalankan, atau biarkan terapkan otomatis aktif. Periksa durasi dan record apa pun yang belum pasti."
    ],
    "exampleInput": "{\n  \"metadata\": {\n    \"source\": \"DevTools\",\n    \"dataOrigin\": \"TraceEvents\"\n  },\n  \"traceEvents\": [\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrRendererMain\"\n      }\n    },\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrBrowserMain\"\n      }\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 50001\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 200000,\n      \"dur\": 50000\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 60000\n    }\n  ]\n}",
    "exampleResult": "Tugas renderer berdurasi 50,001 µs dihitung. Tugas berdurasi tepat 50,000 µs dan tugas browser-thread dikecualikan.",
    "limitations": [
      "Hingga 8 MiB JSON, 4 MiB input gzip, 8 MiB setelah dekompresi, 50,000 event, 250,000 nilai JSON, dan 10 detik pemrosesan.",
      "Menggunakan metadata nama thread renderer dan event RunTask yang lengkap. Pengaturan waktu menggunakan mikrodetik bulat yang tepat. Melacak seluruh renderer yang teridentifikasi bersama-sama, termasuk yang berasal dari frame atau halaman terpisah."
    ]
  },
  "json-patch": {
    "introduction": "JSON Patch menargetkan setiap nilai menggunakan JSON Pointer. Setiap operasi melihat dokumen yang ditinggalkan oleh operasi sebelumnya, sehingga Anda dapat memverifikasi indeks array dan prasyarat sebelum menerapkan patch di tempat lain.",
    "steps": [
      "Tempel dokumen JSON dasar dan array operasi patch. Perubahan ringan langsung diterapkan. Input yang lebih panjang atau kompleks menunggu 800 ms atau dapat diterapkan secara manual.",
      "Penghapusan root ditolak karena tidak menyisakan dokumen JSON. Input dan hasil tetap berada di tab browser ini. Salin dan unduh hanya tersedia setelah setiap operasi berhasil."
    ],
    "exampleInput": "Baseline JSON\n{\"items\":[\"a\",\"b\",\"c\"],\"meta\":{\"x/y\":{\"n\":1}}}\n\nJSON Patch operations\n[\n  {\n    \"op\": \"move\",\n    \"from\": \"/items/0\",\n    \"path\": \"/items/2\"\n  },\n  {\n    \"op\": \"test\",\n    \"path\": \"/items/0\",\n    \"value\": \"b\"\n  },\n  {\n    \"op\": \"copy\",\n    \"from\": \"/meta/x~1y\",\n    \"path\": \"/meta/snapshot\"\n  },\n  {\n    \"op\": \"replace\",\n    \"path\": \"/meta/x~1y/n\",\n    \"value\": 2\n  }\n]",
    "exampleResult": "{\"items\":[\"b\",\"c\",\"a\"],\"meta\":{\"x/y\":{\"n\":2},\"snapshot\":{\"n\":1}}}",
    "limitations": [
      "Mendukung add, remove, replace, move, copy, dan test. Path menggunakan JSON Pointer. \"\" menunjuk ke root, dan \"/\" menunjuk ke anggota dengan key kosong.",
      "Key duplikat dan angka yang kehilangan presisi ditolak.",
      "Setiap input menerima hingga 16 KiB UTF-8 dan 2,000 nilai JSON. Maksimal 128 operasi, kedalaman 32, 4,000 nilai hasil, dan 128 KiB JSON ringkas pada setiap langkah."
    ]
  },
  "json-merge-patch": {
    "introduction": "Pratinjau penggabungan objek RFC 7396, penghapusan anggota null, dan penggantian seluruh array menggunakan target dan patch, tanpa mengirim permintaan.",
    "steps": [
      "Masukkan dokumen JSON target dan dokumen JSON Merge Patch di field berlabel masing-masing. Perubahan kecil langsung diterapkan; perubahan yang lebih besar menggunakan kontrol jeda/manual.",
      "Periksa dokumen hasil penggabungan, terutama key yang dihapus dan array yang diganti. Salin atau unduh JSON hasil secara eksplisit bila diperlukan."
    ],
    "exampleInput": "Target JSON:\n{\n  \"title\": \"Draft\",\n  \"owner\": { \"name\": \"Aoi\", \"contact\": \"test@example.invalid\" },\n  \"tags\": [\"old\", \"keep?\"],\n  \"archived\": false\n}\n\nMerge Patch JSON:\n{\n  \"title\": \"Published\",\n  \"owner\": { \"contact\": null },\n  \"tags\": [\"new\"]\n}",
    "exampleResult": "title menjadi Published; owner.name dan archived tetap ada; owner.contact dihapus; tags hanya menjadi [new].",
    "limitations": [
      "Anggota objek bernilai null menghapus key-nya; key yang tidak disebut tetap ada. Array diganti secara keseluruhan, termasuk elemen null. Patch null di tingkat teratas menghasilkan null. Patch objek yang diterapkan ke non-objek dimulai dari objek kosong.",
      "Hanya pratinjau nilai RFC 7396 lokal. Tidak menerapkan operasi RFC 6902 JSON Patch, mengirim HTTP PATCH, mengubah file, memvalidasi skema, atau memprediksi perilaku server.",
      "Key duplikat dan angka yang kehilangan digit desimal ditolak. Integer tidak aman, overflow, dan underflow tidak didukung. Pemformatan, urutan key objek, penulisan angka, dan penulisan nol negatif dapat berubah.",
      "Setiap input UTF-8 mentah: 16 KiB, 2,000 nilai JSON, kedalaman 32 (root 0). Hasil: 4,000 nilai, kedalaman 32, 128 KiB JSON terformat. Input gabungan di atas 2,048 karakter: jeda 800ms atau terapkan manual dengan pembatalan. Kesalahan apa pun menghapus seluruh hasil; tidak ada yang dipotong.",
      "Input dan hasil tetap berada di memori dan dihapus saat navigasi, perubahan bahasa, atau muat ulang. Hanya salin/unduh eksplisit yang mengekspor dokumen hasil penggabungan. Tidak ada input di URL, penyimpanan, log, atau permintaan."
    ]
  },
  "content-range": {
    "introduction": "Periksa Content-Range byte yang tercatat beserta interval persis, total, serta jumlah prefiks dan sufiks, tanpa menghubungi server.",
    "steps": [
      "Tempelkan satu nilai header atau satu baris Content-Range:. Kalkulasi terbatas ini diperbarui secara langsung, bahkan saat penerapan otomatis tertunda dimatikan.",
      "Salin atau unduh laporan JSON lengkap secara eksplisit. Jumlah prefiks/sufiks dan cakupan keseluruhan adalah deskripsi aritmetis, bukan bukti bahwa byte telah diterima."
    ],
    "exampleInput": "Content-Range: bytes 9007199254740993-9007199254741992/9007199254742993",
    "exampleResult": "Contoh sintetis dimulai pada 9007199254740993, di atas Number.MAX_SAFE_INTEGER. Interval inklusif dan sufiks akhirnya masing-masing tepat 1000 byte; tidak ada bilangan bulat yang dibulatkan.",
    "limitations": [
      "Hanya sintaks dan aritmetika field byte yang tercatat. Offset dimulai dari 0 dan mencakup kedua titik ujung. Jumlah mengacu pada representasi yang dipilih (byte terenkode jika content coding berlaku), bukan progres unduhan atau framing jaringan. Tidak ada validasi status, pencocokan permintaan, Content-Length, body, multipart, dekompresi, atau safe-resume yang dilakukan.",
      "Untuk bentuk bytes */length, hanya panjang lengkap yang dideklarasikan yang tersedia. Tidak ada interval; hal ini tidak menyiratkan body respons nol byte atau memvalidasi permintaan awal.",
      "Input mentah: 256 byte UTF-8. Setiap bagian desimal: 1–40 digit ASCII, termasuk nol di depan; jumlah turunan dapat memiliki 41 digit. Hanya bytes first-last/length, bytes first-last/*, dan bytes */length. Satu spasi ASCII setelah bytes; spasi/tab ASCII di luar dan prefiks opsional Content-Range: diterima. Tidak ada folding, field tambahan, satuan alternatif, atau hasil parsial. Bilangan bulat diekspor sebagai string desimal persis; null berarti tidak diketahui/tidak berlaku.",
      "Input dan laporan tetap berada di memori dan dihapus saat berpindah alat/bahasa atau memuat ulang. File UTF-8 yang dijatuhkan secara eksplisit dibaca secara lokal; BOM dipertahankan dan ditolak oleh tata bahasa ASCII. Tidak ada permintaan input/hasil, log, URL, atau penyimpanan persisten. Salin dan unduh bersifat eksplisit."
    ]
  },
  "http-vary": {
    "introduction": "Bandingkan dua permintaan yang tercatat menggunakan header Vary dari respons tersimpan untuk memeriksa apakah header yang disebutkan cocok.",
    "steps": [
      "Tempelkan Vary dari respons tersimpan serta header dari permintaan awal dan permintaan berikutnya.",
      "Tempelkan nilai yang dipisahkan koma, satu atau beberapa baris Vary:, atau biarkan kosong jika tidak ada. Hingga 2 KiB dan 64 posisi koma.",
      "Tempelkan satu Name: value per baris. Kosong mewakili permintaan tanpa header. Hingga 8 KiB dan 64 baris."
    ],
    "exampleInput": "Stored response’s Vary field\nVary: Accept-Language, Accept-Encoding, X-Region, X-View\n\nOriginal request headers\nAccept-Language: EN-US\nAccept-Language: fr;q=0.5\nAccept-Encoding: gzip\nX-View: compact\n\nLater request headers\naccept-language: en-us, FR;q=0.500\nAccept-Encoding: br\nX-View: Compact",
    "exampleResult": "Accept-Language cocok setelah normalisasi. Accept-Encoding berbeda, X-Region tidak ada di kedua permintaan, dan X-View tidak pasti.",
    "limitations": [
      "Perbandingan hanya mencakup kondisi Vary. Penggunaan ulang cache juga bergantung pada URI, metode, kesegaran (freshness), dan validasi.",
      "Nilai dibandingkan di tab ini dan dihapus saat navigasi atau muat ulang. Hasil menampilkan nama header, jumlah baris, dan alasan tanpa mengekspos nilainya."
    ]
  },
  "css-grid-placement": {
    "introduction": "Masukkan jumlah track eksplisit serta nilai grid-row dan grid-column untuk satu item.",
    "steps": [
      "Gunakan 1–12 track eksplisit per sumbu. Masukkan penempatan numerik seperti 2, -2 / 4, atau -6 / span 3.",
      "Area yang diarsir adalah item. Garis putus-putus mengelilingi grid eksplisit. Label menampilkan nomor garis positif dan negatif jika keduanya berlaku."
    ],
    "exampleInput": "grid-template-rows: repeat(3, 1fr)\ngrid-template-columns: repeat(3, 1fr)\ngrid-row: -6 / span 3\ngrid-column: 2 / 6",
    "exampleResult": "Item membentang sepanjang tiga baris dan empat kolom. Dua baris implisit muncul sebelum baris eksplisit, dan dua kolom implisit muncul setelah kolom eksplisit.",
    "limitations": [
      "Diagram menggunakan track yang sama ukurannya, penulisan horizontal, dan arah kiri-ke-kanan. Diagram ini mencakup satu item in-flow dengan garis pasti pada setiap sumbu. Garis bernama, penempatan otomatis, dan penentuan ukuran track CSS berada di luar pratinjau ini.",
      "Setiap kolom input menerima hingga 48 karakter. Pratinjau mendukung hingga total 24 track per sumbu dan menggunakan bilangan bulat persis."
    ]
  },
  "svg-viewbox": {
    "introduction": "Masukkan dimensi viewBox dan viewport, lalu coba berbagai perataan dan mode penyesuaian.",
    "steps": [
      "Gunakan titik desimal ASCII dan hingga enam angka di belakang koma. Setiap kolom input menerima hingga 24 karakter. Dimensi harus bernilai positif.",
      "meet menyesuaikan seluruh kotak agar muat. slice mengisi viewport dan dapat memotong kotak. none meregangkan setiap sumbu secara independen."
    ],
    "exampleInput": "viewBox=\"0 0 100 100\"\nwidth=\"240\" height=\"120\"\npreserveAspectRatio=\"xMidYMid meet\"",
    "exampleResult": "Dengan xMidYMid meet, viewBox 100 × 100 di dalam viewport 240 × 120 memiliki skala 1.2 dan translasi X sebesar 60.",
    "limitations": [
      "Dalam SVG matrix(a b c d e f), a dan d adalah skala X dan Y, sedangkan e dan f adalah translasi X dan Y. Nilai menggunakan aritmetika floating-point biner. Angka desimal yang ditampilkan mempertahankan nilai hasil perhitungan dan dapat menyertakan galat pembulatan kecil.",
      "Area yang sangat tipis mungkin terlalu kecil untuk terlihat pada ukuran pratinjau ini.",
      "Perhitungan tetap berada di tab ini. Pratinjau menggambar persegi panjang sintetis dari angka-angka tersebut."
    ]
  },
  "css-selector": {
    "introduction": "Tempelkan fragmen HTML dan selektor CSS. Alat ini mengurai fragmen menjadi data dan mencantumkan elemen yang cocok sesuai urutan pohon.",
    "steps": [
      "Mulai dengan .price untuk melihat semua harga. Gunakan selektor atribut atau :has() untuk mempersempit kecocokan ke kartu tertentu.",
      "Gunakan jalur bernomor untuk menemukan kecocokan. Penomoran dimulai dari 1 dan menghitung semua saudara elemen di setiap tingkat. Salin akan mengekspor jumlah dan baris yang terlihat sebagai JSON."
    ],
    "exampleInput": "article.product:has(> [data-sku=\"tea\"]) > .price\n\n<article class=\"product\">\n  <h2 data-sku=\"tea\">Green tea</h2>\n  <span class=\"price\">$12</span>\n</article>\n<article class=\"product\">\n  <h2 data-sku=\"cup\">Ceramic cup</h2>\n  <span class=\"price\">$24</span>\n</article>",
    "exampleResult": "Contoh hanya cocok dengan harga teh hijau ($12). Hapus artikel teh hijau dan jalankan selektor yang sama untuk mendapatkan nol kecocokan, sementara cangkir keramik tetap ada.",
    "limitations": [
      "Gunakan selektor tag, ID, class, atribut, relasi, atau struktural seperti :has() dan :first-child. Pemeriksaan statis ini menggunakan pohon hasil penguraian. Tata letak, status interaktif, pseudo-element, namespace, dan isi template bersarang berada di luar cakupannya. Pencocokan dan penerimaan sintaks di browser dapat berbeda dari pemeriksaan statis ini.",
      "HTML tetap berada di tab ini. Skrip dan event handler tetap tidak aktif, dan sumber daya dalam fragmen tidak pernah diambil."
    ]
  },
  "svg-path": {
    "introduction": "Titik akhir relatif diselesaikan menjadi koordinat absolut, dan setiap perintah implisit mendapatkan barisnya sendiri.",
    "steps": [
      "Tempelkan isi atribut d dari sebuah path, atau muat contoh.",
      "Periksa garis luar dan batasnya, lalu ikuti titik akhir absolut sesuai urutan perintah."
    ],
    "exampleInput": "M 15 80 Q 35 20 55 70 t 40 0 A 22 32 35 0 1 125 90 L 125 105 H 15 Z",
    "exampleResult": "Contoh menggambar garis luar tertutup dengan kurva kuadratik dan busur. Perintah penutupnya kembali ke (15, 80).",
    "limitations": [
      "Hingga 8.192 unit kode UTF-16 dan 256 grup perintah. Nilai dan koordinat hasil penyelesaian harus tetap berada dalam rentang ±1.000.000. Angka input bukan nol harus memiliki besaran minimal 0.000001.",
      "Titik akhir menggunakan aritmetika floating-point. Batas menggunakan geometri SVG browser dalam satuan pengguna dan mengecualikan stroke. Nilai yang ditampilkan dibulatkan hingga sembilan digit signifikan.",
      "Input tetap berada di tab ini. Tempelkan data path saja, tanpa markup SVG apa pun."
    ]
  },
  "css-font-weight": {
    "introduction": "Masukkan bobot terhitung dan bobot yang tersedia untuk satu keluarga font setelah mencocokkan lebar dan gaya.",
    "steps": [
      "Masukkan normal (400), bold (700), atau desimal dari 1 hingga 1000 dengan maksimal tiga angka pecahan. Gunakan titik desimal ASCII. Batas: 32 byte UTF-8.",
      "Satu face per baris. Masukkan satu bobot atau dua titik ujung inklusif yang dipisahkan spasi atau tab. Titik ujung menerima normal dan bold, dan urutan terbalik akan dinormalisasi. Batas: 64 baris dan 2.048 byte UTF-8."
    ],
    "exampleInput": "Requested weight\n450\n\nAvailable face weights\n449\n475.25 500\n501",
    "exampleResult": "475.25 menang pada baris ke-2 karena pencarian dari 450 terlebih dahulu naik hingga 500, meskipun 449 secara numerik lebih dekat.",
    "limitations": [
      "Hasil hanya mencakup pencocokan bobot. Pemuatan font, cakupan glif, sintesis, dan langkah pencocokan browser lainnya dapat memengaruhi tampilan yang dirender.",
      "Input dan hasil tetap berada di tab ini. Meninggalkan atau memuat ulang alat akan menghapusnya."
    ]
  },
  "pg-text-array": {
    "introduction": "Konversi nilai text[] PostgreSQL dan array JSON secara lokal, dengan tetap mempertahankan null, string kosong, tanda kutip, dan backslash.",
    "steps": [
      "Pilih format input. Hingga 2.048 karakter diperbarui secara langsung; input yang lebih besar menggunakan penerapan otomatis 800ms atau penerapan manual. Mengubah mode akan mengosongkan input.",
      "Salin atau unduh salah satu hasil lengkap secara eksplisit. Nilai yang tampak seperti angka tetap menjadi string. Tanda kutip dan spasi dinormalisasi; ejaan asli tidak dipertahankan. Input PostgreSQL yang berisi CR/CRLF menggunakan pratinjau hanya-baca; ganti teks atau impor file baru untuk mengedit. Batal menghentikan pekerjaan yang tertunda; kalkulasi sinkron terbatas tidak dapat diinterupsi setelah dimulai."
    ],
    "exampleInput": "{\"a,b\",NULL,\"NULL\",\"\",\"a\\\"b\",\"c\\\\d\",\"日本語\"}",
    "exampleResult": "Ketujuh item mencakup satu null, literal NULL, satu string kosong, koma tertanam, tanda kutip, backslash, dan teks bahasa Jepang. JSON mempertahankan string tanpa konversi numerik; teks array kanonis mengapit setiap string dengan tanda kutip.",
    "limitations": [
      "Hanya mendukung nilai text[] kosong atau satu dimensi yang dipisahkan koma, dengan asumsi array_nulls=on. Tidak ada koneksi database atau inferensi tipe. Prefiks dimensi, array bersarang, tipe elemen lain, pembungkus string SQL, cast, dan ekspresi ARRAY tidak didukung. Hasil berupa teks parameter array, bukan literal string dengan escape SQL.",
      "NULL tanpa tanda kutip dan tanpa escape bernilai null, tidak peka huruf besar/kecil; NULL dengan tanda kutip atau escape adalah string. Backslash mengutip karakter berikutnya secara literal, sehingga \\n berarti n. Spasi ASCII di tepi yang tidak dikutip diabaikan; spasi yang dikutip/di-escape dipertahankan. JSON hanya menerima string dan null. Pengodean mengapit setiap string dengan tanda kutip.",
      "Array PostgreSQL kosong memiliki nol dimensi. Nilai ini dipetakan ke array JSON kosong, bukan array null.",
      "Input UTF-8 mentah: 8 KiB; 256 item; 32 KiB per hasil lengkap. NUL dan surrogate UTF-16 yang tidak berpasangan ditolak. Tabel mempratinjau 32 item; konversi tidak pernah dipotong atau diterima sebagian. 1 KiB = 1.024 byte.",
      "Input dan hasil tetap berada di memori serta dihapus saat mode/alat/bahasa diubah atau halaman dimuat ulang. File UTF-8 yang dipilih atau dijatuhkan dibaca secara lokal; BOM dipertahankan dan ditolak jika berada di luar nilai. Input/hasil tidak dikirim, dicatat, dimasukkan ke URL, atau disimpan secara persisten."
    ]
  },
  "dns-txt": {
    "introduction": "Pecah teks UTF-8 menjadi fragmen DNS TXT 255-oktet, atau pulihkan teks gabungan dari RDATA berkutip tanpa kueri DNS.",
    "steps": [
      "Pilih pecah atau pulihkan, lalu masukkan teks atau RDATA TXT berkutip. Hingga 2048 karakter diterapkan secara langsung; input yang lebih besar menggunakan penerapan otomatis 800ms atau tombol Terapkan manual.",
      "Salin atau unduh salah satu hasil lengkap secara eksplisit. Batas fragmen dipertahankan saat pemulihan. Kalkulasi sinkron terbatas tidak dapat diinterupsi setelah dimulai."
    ],
    "exampleInput": "verification=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxあ",
    "exampleResult": "Contoh memiliki 257 byte data dalam fragmen 255 dan 2 byte. RDATA berukuran 259 byte dengan dua oktet panjang. Karakter UTF-8 terakhir melintasi batas fragmen dan dipulihkan secara persis.",
    "limitations": [
      "Hanya satu RDATA TXT; tanpa owner, TTL, class, kata kunci TXT, komentar, atau kueri DNS. Penggabungan tidak menambahkan spasi. Alat ini tidak memvalidasi SPF/DKIM atau semantik aplikasi TXT sembarang; formulir penyedia mungkin mengharapkan pengutipan yang berbeda.",
      "Pulihkan string ASCII berkutip yang dipisahkan oleh spasi/tab. Fragmen multibaris memerlukan satu pasang tanda kurung terluar. Gunakan \\DDD (tiga digit desimal, 000–255) untuk oktet; \\n berarti n. Gabungkan byte terlebih dahulu, lalu dekode UTF-8 ketat dengan mempertahankan BOM.",
      "Batas alat: teks 8 KiB UTF-8; RDATA mentah 64 KiB; 64 fragmen; 255 oktet data per fragmen; data gabungan 8 KiB. 1 KiB = 1024 byte. TXT biner non-UTF-8 ditolak. Tidak ada pemotongan atau hasil parsial. Ukuran byte RDATA tidak termasuk header RR dan paket DNS.",
      "Input dan hasil tetap berada di memori dan dihapus saat berpindah alat/bahasa atau memuat ulang. File UTF-8 yang dijatuhkan secara eksplisit dibaca secara lokal. Tidak ada input atau hasil yang dikirim, disimpan di URL, atau disimpan secara persisten; ekspor bersifat eksplisit."
    ]
  },
  "pg-identifier": {
    "introduction": "Bandingkan nama dari rencana migrasi untuk tabel, indeks, atau constraint. Perbedaan di dekat akhir nama yang panjang dapat hilang saat PostgreSQL memotongnya.",
    "steps": [
      "Masukkan satu nama per baris. Hasil diperbarui saat Anda mengetik.",
      "Masukkan nama sebagaimana telah didekodekan. Tanda kutip, titik, dan spasi diperlakukan secara literal. Unicode dipertahankan sesuai yang dimasukkan.",
      "Mulai dengan huruf ASCII atau garis bawah. Lanjutkan dengan huruf ASCII, digit, garis bawah, atau tanda dolar. A–Z menjadi a–z. Perbandingan ini tidak memeriksa kata kunci SQL."
    ],
    "exampleInput": "customer_activity_daily_summary_by_region_for_partner_exports_東\ncustomer_activity_daily_summary_by_region_for_partner_exports_西\nOrders\norders",
    "exampleResult": "Pada mode preserve, kedua nama panjang tersebut dipotong sebelum karakter multibyte terakhir dan berbagi satu pratinjau yang sama. Nama Orders dan orders hanya cocok pada mode ASCII fold.",
    "limitations": [
      "Menggunakan batas standar 63-byte untuk server UTF-8. Pratinjau yang cocok menandai kemungkinan tabrakan nama dalam namespace yang sama. Alat ini tidak memeriksa sintaks SQL atau objek database.",
      "Hingga 8.192 byte UTF-8, 64 baris, dan 512 byte per nama. LF dan CRLF didukung. Baris kosong diabaikan.",
      "Nama ditampilkan dalam tanda kutip agar spasi di tepi terlihat. Karakter kontrol dan pemformatan ditampilkan sebagai escape.",
      "Nama dan hasil tetap berada di memori browser. Berpindah halaman atau memuat ulang akan menghapusnya."
    ]
  },
  "mcp-tools-list": {
    "introduction": "Hasil diproses di tab ini. Alat ini tidak terhubung ke server, memanggil alat, mengambil referensi atau ikon, maupun menyimpan rekaman.",
    "steps": [
      "Tempelkan hasil tools/list ke Record A. Tempelkan hasil kedua ke Record B untuk membandingkan.",
      "Periksa setiap rekaman untuk penanda paginasi sebelum menafsirkan perbandingan."
    ],
    "exampleInput": "{\n  \"jsonrpc\": \"2.0\",\n  \"id\": \"example-list\",\n  \"result\": {\n    \"tools\": [\n      {\n        \"name\": \"find_planet\",\n        \"inputSchema\": {\n          \"type\": \"object\",\n          \"required\": [\n            \"query\"\n          ]\n        }\n      },\n      {\n        \"name\": \"list_moons\",\n        \"inputSchema\": {\n          \"type\": \"object\"\n        }\n      }\n    ],\n    \"nextCursor\": \"example-next-page\"\n  }\n}",
    "exampleResult": "Rekaman ini berisi dua alat. find_planet secara eksplisit mewajibkan query, dan kursor paginasi menunjukkan bahwa hasil lain mungkin menyusul.",
    "limitations": [
      "Perbandingan menggunakan nama persis yang peka huruf besar/kecil dan hanya entri inputSchema.required tingkat atas yang eksplisit. Aturan skema dan kompatibilitas lainnya berada di luar cakupannya.",
      "Hasil tangkapan mungkin parsial atau bergantung pada otorisasi. Paginasi juga dapat memengaruhi nama mana yang muncul. Nama yang tidak ada di satu rekaman berarti tidak teramati dalam rekaman tersebut.",
      "Setiap rekaman mendukung hingga 16 KiB dalam UTF-8, 64 alat, 64 nama wajib per alat, kedalaman JSON 32, dan 4.096 nilai."
    ]
  },
  "pg-bind": {
    "introduction": "Temukan parameter posisional yang hilang, tidak terpakai, dan berulang dalam satu kueri PostgreSQL.",
    "steps": [
      "Tempelkan satu pernyataan PostgreSQL yang berisi referensi posisional seperti $1.",
      "Masukkan jumlah argumen yang diteruskan ke driver (0–128). Argumen array masing-masing dihitung sebagai satu slot."
    ],
    "exampleInput": "SELECT $3::text[], '$9', $1, $3, $5 /* $8 */",
    "exampleResult": "Dengan 4 argumen, $3 muncul dua kali, $5 hilang, dan $2 serta $4 tidak terpakai.",
    "limitations": [
      "Pemindaian leksikal hanya untuk $n PostgreSQL, dengan standard_conforming_strings aktif. Komentar dan tanda kutip dilewati. Sintaks SQL, tipe data, parameter bernama, dan pengikatan ? berada di luar cakupan.",
      "Batas: 8.192 byte UTF-8, posisi 1–128, 256 referensi.",
      "SQL tetap berada di tab ini. Hanya jumlah argumen dan nomor referensi yang digunakan dalam laporan."
    ]
  },
  "lsp-position": {
    "introduction": "Language server dan editor dapat menghitung emoji yang sama sebagai empat byte UTF-8, dua unit UTF-16, atau satu unit UTF-32.",
    "steps": [
      "Tempel dokumen seperti yang terlihat oleh editor. Masukkan nomor baris (line) dan karakter (character) dari diagnostik LSP.",
      "Baris dan karakter keduanya dimulai dari 0. Pilih pengodean posisi yang digunakan oleh language server. Default-nya adalah UTF-16."
    ],
    "exampleInput": "start\nA😀界z",
    "exampleResult": "Pada baris 1, offset UTF-16 bernilai 3 berada tepat sebelum 界. Offset UTF-8-nya adalah 5 dan offset UTF-32-nya adalah 2.",
    "limitations": [
      "Hingga 16 KiB UTF-8. Impor file untuk mempertahankan pemisah baris (line ending) dan BOM asli.",
      "Offset menghitung unit kode (code unit). Tab dan tanda penggabung (combining mark) tidak mengikuti lebar tampilan layar. BOM di awal dihitung jika ada.",
      "Konversi berjalan di tab ini tanpa menghubungi language server atau menyimpan teks Anda."
    ]
  },
  "git-mailmap": {
    "introduction": "Pratinjau alias penulis (author) sebelum menggabungkan statistik kontributor. Uji alamat bersama dengan beberapa nama.",
    "steps": [
      "Tempel atau buka file .mailmap. Kecocokan nama dan email diprioritaskan di atas kecocokan email saja.",
      "Masukkan satu penulis per baris, misalnya hasil dari git log --format='%an <%ae>'.",
      "Bandingkan penulis asli dan penulis hasil pemetaan. Salin menyertakan semua hasil sesuai urutan input."
    ],
    "exampleInput": ".mailmap rules\nMira Chen <mira@example.test> <team@example.test>\nRen Ito <ren@example.test> R. Ito <team@example.test>\n\nCommit authors\nR. ITO <TEAM@example.test>\nM. Chen <team@example.test>\nAlex <alex@example.test>",
    "exampleResult": "Aturan 2 memetakan R. ITO ke Ren Ito. Aturan 1 memetakan M. Chen ke Mira Chen. Alex tetap tidak berubah.",
    "limitations": [
      "Hanya aturan yang diberikan yang berlaku. Pemrosesan tetap berada di tab ini dan tidak mengubah riwayat Git.",
      "Setiap input menerima hingga 16 KiB UTF-8 dan 100 entri. Setiap baris dapat berisi hingga 512 byte.",
      "Menggunakan empat format Git yang terdokumentasi dan mengabaikan huruf besar/kecil ASCII. Gunakan LF atau CRLF tanpa BOM. Mulai baris komentar dengan # pada kolom 1. Baris yang tidak didukung akan menghentikan pratinjau."
    ]
  },
  "webvtt": {
    "introduction": "Setiap cue mengatur waktu kemunculan dan hilangnya subtitle. Dua pembicara dapat memiliki cue yang aktif secara bersamaan.",
    "steps": [
      "Tempel teks yang diawali dengan WEBVTT atau impor file .vtt lokal. Pisahkan cue dengan baris kosong.",
      "Perbaiki kesalahan pertama pada baris yang ditunjukkan. Waktu mulai boleh sama, dan setiap waktu akhir harus setelah waktu mulainya."
    ],
    "exampleInput": "WEBVTT\n\n00:01.000 --> 00:03.000\nReady?\n\n00:02.500 --> 00:04.000\nReady!\n\n00:04.000 --> 00:05.000\nGo!\n",
    "exampleResult": "Baris 3 dan 6 tumpang tindih selama 500 ms. Baris 9 dimulai tepat saat cue kedua berakhir, sehingga tidak tumpang tindih.",
    "limitations": [
      "Hanya memeriksa pengaturan waktu subtitle. Teks cue, pengaturan (settings), dan aturan bab berada di luar cakupan pemeriksaan ini.",
      "Tab ini memeriksa waktu di memori tanpa mengirimkan data atau merender markup subtitle.",
      "UTF-8 hingga 32 KiB dan 200 cue. Gunakan format mm:ss.sss atau hh:mm:ss.sss dengan 2–6 digit jam."
    ]
  },
  "pg-sequence": {
    "introduction": "Laporan menunjukkan sequence mana yang berhenti pada batas yang dikonfigurasi dan mana yang dimulai ulang dari batas berlawanan.",
    "steps": [
      "Jalankan kueri ekspor di klien PostgreSQL Anda. Sesuaikan filter skema bila perlu dan tempelkan CSV saja, termasuk header-nya.",
      "Nilai paling sedikit sebelum batas muncul terlebih dahulu. Sequence dengan ruang sisa yang tidak diketahui muncul terakhir."
    ],
    "exampleInput": "schemaname,sequencename,min_value,max_value,increment_by,cycle,last_value\npublic,orders_id_seq,1,9223372036854775807,2,f,9223372036854775802\npublic,descending_seq,-10,10,-3,t,-8\npublic,unseen_seq,1,2147483647,1,f,",
    "exampleResult": "Sequence naik dapat mengalokasikan dua nilai lagi sebelum berhenti. Sequence turun berputar kembali ke 10 pada alokasi berikutnya. last_value yang kosong membuat ruang sisa tidak diketahui.",
    "limitations": [
      "Penghitungan dimulai setelah last_value yang tercatat. Nilainya bisa mendahului nilai yang telah diterbitkan saat caching diaktifkan, dan status langsung dapat berubah setelah ekspor.",
      "Perhitungan hanya menggunakan CSV di tab ini dan tidak mengirim data apa pun. last_value yang tidak tersedia dapat mencerminkan izin, sequence yang belum dipakai, atau unlogged sequence pada standby.",
      "Hingga 16 KiB UTF-8 dan 100 rekaman sequence. Gunakan bilangan bulat desimal bertanda 64-bit serta t atau f untuk cycle. Pertahankan header dalam urutan yang ditampilkan."
    ]
  },
  "pg-lsn": {
    "introduction": "Bandingkan posisi WAL yang tercatat dengan jarak byte bertanda dan offset segmen secara tepat, tanpa terhubung ke PostgreSQL.",
    "steps": [
      "Masukkan dua LSN dari cluster dan riwayat WAL yang sama. Semua perubahan langsung diterapkan; B dikurangi A menentukan tandanya.",
      "Salin atau unduh laporan JSON lengkap yang tepat secara eksplisit. Kedua posisi dan ukuran yang dipilih disertakan."
    ],
    "exampleInput": "A: 0/FF000000\nB: 1/01000000\n16 MiB",
    "exampleResult": "A = 0/FF000000, B = 1/01000000: B − A adalah 33,554,432 byte (32 MiB). Dengan segmen 16 MiB, A berada di segmen 255 dan B berada di segmen 257, keduanya pada offset 0.",
    "limitations": [
      "Hanya perbandingan aritmetika. Pastikan sendiri bahwa cluster dan riwayat WAL sama: LSN tidak memuat timeline. Jarak berupa byte WAL, bukan jeda waktu, perubahan baris, atau kesehatan replikasi.",
      "Nomor segmen adalah floor(posisi byte / ukuran yang dipilih). Pada batas segmen, segmen berikutnya memiliki offset 0. Ini bukan konvensi file sebelumnya seperti pg_walfile_name; tidak ada nama file atau jumlah file yang disimpan yang disimpulkan.",
      "0/0 adalah sentinel penunjuk record tidak valid milik PostgreSQL. Nilai aritmetikanya nol; nilai ini tidak mengidentifikasi record WAL yang sebenarnya.",
      "Setiap input mentah: 64 byte UTF-8; 1–8 digit heksadesimal di setiap sisi /. Hanya spasi/tab ASCII di bagian luar. Ukuran segmen: pangkat dua dari 1 hingga 1024 MiB; default 16. 1 MiB = 1,048,576 byte. Posisi 64-bit tak bertanda yang tepat; nilai byte diekspor sebagai string JSON.",
      "Input dan hasil tetap berada di memori dan dihapus saat navigasi, perubahan bahasa, atau muat ulang. Tidak ada database atau sumber daya jarak jauh yang dihubungi. File UTF-8 yang dijatuhkan secara eksplisit ke input dibaca secara lokal. Ekspor hanya terjadi atas permintaan."
    ]
  },
  "forwarded": {
    "introduction": "Baca elemen Forwarded yang tercatat, parameter for/by/host/proto, serta ekstensi buram secara berurutan, tanpa menghubungi host mana pun.",
    "steps": [
      "Tempel nilai field tanpa nama header-nya. Beri tanda kutip pada nilai yang mengandung titik dua atau tanda kurung siku. Perubahan kecil langsung diterapkan.",
      "Bandingkan parameter tercatat dari setiap elemen; salin atau unduh JSON lengkap hanya bila diperlukan."
    ],
    "exampleInput": "for=192.0.2.1;proto=https;host=\"example.test:8443\", for=\"[2001:db8::1]:4711\";by=_edge;note=\"synthetic, recorded\"",
    "exampleResult": "Dua elemen tercatat: yang pertama mencakup for, proto, dan host; yang kedua berisi nilai IPv6/port bertanda kutip, by, dan note buram. Tidak ada validasi kepercayaan atau alamat yang tersirat.",
    "limitations": [
      "Hanya struktur ASCII tercatat. Setiap nilai bersifat buram: validitas dan keaslian node/alamat/host/skema tidak diperiksa. Alat ini tidak mengidentifikasi klien asli, proxy tepercaya, perutean, atau TLS. Header X-Forwarded-* berada di luar cakupan.",
      "Posisi mengikuti urutan koma asli; celah menandai elemen kosong. Parameter yang hilang tidak disimpulkan. Ini bukan hitungan hop jaringan yang sebenarnya.",
      "UTF-8 mentah ≤8 KiB; 32 elemen tidak kosong / 64 posisi koma; 16 parameter unik / 32 posisi titik koma per elemen, termasuk posisi kosong. Di atas 2,048 karakter: jeda 800ms atau terapkan manual, dengan pembatalan yang tertunda. Parsing sinkron terbatas tidak dapat dihentikan di tengah proses. Kesalahan menghapus seluruh laporan.",
      "Input dan laporan tetap berada di memori dan dihapus saat navigasi, perubahan bahasa, atau muat ulang. JSON dapat berisi alamat tercatat dan nilai buram; hanya salin/unduh eksplisit yang mengekspornya. Input tidak pernah masuk ke URL, penyimpanan, log, atau permintaan."
    ]
  },
  "hsts": {
    "introduction": "Periksa nilai Strict-Transport-Security yang tercatat: masa berlaku tepat, flag subdomain, duplikat, dan ekstensi buram, tanpa permintaan jaringan.",
    "steps": [
      "Tempel satu nilai field tanpa nama header. Perubahan kecil langsung diterapkan; perubahan lebih panjang menggunakan kontrol jeda/manual.",
      "Bandingkan detik yang tepat, operasi yang dideklarasikan, dan direktif yang berurutan. Salin atau unduh JSON lengkap hanya bila diperlukan."
    ],
    "exampleInput": "max-age=31536000; includeSubDomains; preload",
    "exampleResult": "31,536,000 detik = 365 hari tepat; includeSubDomains ditegaskan; penanda preload ada, tanpa klaim keanggotaan.",
    "limitations": [
      "Hanya sintaks tercatat, subset ASCII dari RFC 6797. Kebijakan efektif memerlukan penerimaan yang aman dan bergantung pada status/batas browser, leluhur, dan status preload. Tidak ada pemeriksaan host, sertifikat, keamanan langsung, atau kesesuaian browser.",
      "max-age=0 hanya menghapus kebijakan dinamis host penerbit ini, termasuk flag subdomain-nya. Nilai ini tidak menghapus kebijakan subdomain independen, cakupan leluhur, atau status preload.",
      "preload adalah ekstensi, bukan bukti keanggotaan daftar atau kesiapan. Direktif preload bernilai tetap buram dan tidak dihitung sebagai penanda ini. Tidak ada pengiriman atau pencarian daftar yang dilakukan.",
      "Input UTF-8 mentah: 4 KiB; 32 direktif unik; 64 slot titik koma termasuk yang kosong; max-age hingga 40 digit. Di atas 2,048 karakter: jeda 800ms atau terapkan manual, dengan pembatalan. Input tidak didukung atau tidak valid menghapus seluruh laporan.",
      "Input dan laporan tetap berada di memori dan dihapus saat navigasi, perubahan bahasa, atau muat ulang. Hanya salin/unduh eksplisit yang mengekspor JSON, termasuk nilai buram. Tidak ada input di URL, penyimpanan, log, atau permintaan."
    ]
  },
  "trace-context": {
    "introduction": "Periksa ID traceparent yang tercatat, bit sampled, dan entri vendor tracestate yang berurutan tanpa mengirim permintaan.",
    "steps": [
      "Tempel nilainya saja, tanpa nama header. Perubahan dalam batas langsung diterapkan; tracestate bersifat opsional.",
      "Bandingkan ID tepat, bit flag, dan urutan entri. Salin atau unduh laporan JSON lengkap hanya bila diperlukan."
    ],
    "exampleInput": "traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\ntracestate: rojo=00f067aa0ba902b7,congo=t61rcWkgMzE",
    "exampleResult": "Versi 00, bit sampled aktif, dua entri buram berurutan: rojo lalu congo. ID mempertahankan angka nol di depan.",
    "limitations": [
      "Hanya sintaks tercatat, W3C Trace Context Level 1 versi 00. Tidak ada pencarian trace, telemetri, pembuatan ID, atau propagasi. Bit sampled adalah rekomendasi pemanggil, bukan bukti bahwa trace telah dikumpulkan. Nilai vendor bersifat buram.",
      "ID heksadesimal huruf kecil bukan nol dan panjang persis versi 00 wajib dipenuhi. Versi mendatang tidak didukung. Key sederhana diawali huruf kecil; key tenant menggunakan tenant@system. Spasi/tab di sekeliling diabaikan; spasi setelah tanda sama dengan menjadi bagian nilai. Tidak boleh ada tanda sama dengan/koma atau tab internal di dalam nilai. Anggota kosong diizinkan; key duplikat ditolak.",
      "Batas UTF-8 mentah: traceparent 128 byte; tracestate 512 byte (batas aplikasi), 32 slot koma termasuk yang kosong; key/nilai hingga 256 karakter ASCII. Pemrosesan langsung; kegagalan apa pun menghapus seluruh laporan.",
      "Input dan laporan tetap berada di memori dan dihapus saat navigasi, perubahan bahasa, atau muat ulang. Hanya salin/unduh eksplisit yang mengekspor JSON, termasuk nilai vendor. Tidak ada input di URL, penyimpanan, log, atau permintaan."
    ]
  },
  "image-reference": {
    "introduction": "Pisahkan referensi image Docker bernama menjadi registry, repository, tag, dan digest, dengan default eksplisit serta prioritas digest.",
    "steps": [
      "Tempel satu referensi image bernama. Perubahan dalam batas 1 KiB langsung diterapkan.",
      "Bandingkan referensi yang dipertahankan dan pilihan pull, periksa default yang diterapkan, lalu salin atau unduh JSON secara eksplisit jika diperlukan."
    ],
    "exampleInput": "registry.example:5000/team/app:stable@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
    "exampleResult": "registry.example:5000 / team/app; stable dipertahankan, sementara digest SHA-256 yang diberikan menentukan pilihan. Tidak ada default yang diterapkan.",
    "limitations": [
      "Hanya inspeksi sintaks. Tidak ada pencarian registry, verifikasi konten, platform, tanda tangan, atau keamanan. Teks port dipertahankan tanpa memeriksa rentang numerik atau keterjangkauannya.",
      "Mendukung referensi Docker bernama dan digest heksadesimal sha256/sha512 huruf kecil. Algoritma lain, ID/digest mentah, URL, dan perintah tidak didukung. Path repository berhuruf kecil; ejaan tag dan registry dipertahankan. IPv6 dalam kurung siku harus memiliki grup yang valid; zona dan akhiran IPv4 bertitik tidak didukung.",
      "UTF-8 1 KiB sebelum memangkas spasi/tab ASCII luar; path repository ternormalisasi 255 karakter (tidak termasuk registry), tag 128. Pemrosesan langsung; kegagalan menghapus seluruh laporan.",
      "Input dan laporan tetap berada di memori, dan dihapus saat navigasi, perubahan bahasa, atau muat ulang. Hanya tindakan eksplisit yang menyalin atau mengunduh JSON. Tidak ada input di URL, penyimpanan, log, atau permintaan."
    ]
  },
  "etag": {
    "introduction": "Bandingkan ETag yang tercatat dan modelkan If-Match / If-None-Match tanpa mengirim permintaan.",
    "steps": [
      "Masukkan nilai field, pilih status representasi dan metode, lalu aktifkan kondisi yang ingin diperiksa.",
      "Field kosong yang dicentang adalah daftar kosong yang hadir. Field yang tidak dicentang dianggap tidak ada; nilai yang tersimpan tidak digunakan.",
      "Baca perbandingan kuat/lemah dan hasil kondisi secara terpisah. If-Match berjalan lebih dulu; penjagaan yang gagal atau tidak dinilai akan melewati If-None-Match."
    ],
    "exampleInput": "{\n  \"current\": \"\\\"revision-2\\\"\",\n  \"exists\": true,\n  \"method\": \"GET\",\n  \"ifMatch\": \"\\\"revision-2\\\"\",\n  \"ifNoneMatch\": \"W/\\\"revision-2\\\", \\\"revision-1\\\"\"\n}",
    "exampleResult": "If-Match kuat lolos untuk revision-2. If-None-Match lemah cocok dengan revisi yang sama, menghasilkan 304 pada model GET; beralih ke PUT menghasilkan 412. Tag sintetis ini tidak menggambarkan server aktif.",
    "limitations": [
      "Model entity-tag origin-server untuk GET, HEAD, POST, PUT, PATCH, dan DELETE. Pemeriksaan permintaan normal diasumsikan lolos. Tanggal, If-Range, cache, negosiasi, dan otorisasi tidak dievaluasi. Nilai 304/412 yang dimodelkan tidak memprediksi respons server; Continue bukan berarti HTTP 200.",
      "Nilai aktif total 8 KiB UTF-8; 64 tag dan 64 anggota kosong yang diabaikan per kondisi; 512 byte UTF-8 per tag. Di atas 2,048 karakter: jeda 800ms atau terapkan manual. Perbandingan terbatas bersifat sinkron; Batalkan menghentikan pekerjaan yang tertunda. Input aktif yang tidak valid tidak mengembalikan laporan parsial.",
      "Input/hasil tetap berada di memori dan dihapus saat navigasi atau muat ulang. Salin/unduh JSON eksplisit menyertakan nilai tag aktif dan menghilangkan nilai nonaktif. Input tidak dikirim, disimpan, atau ditambahkan ke URL.",
      "Nilai tag ditampilkan sebagai string JSON; oktet U+0080–009F yang tidak dapat dicetak di-escape. Tidak ada dekode atau normalisasi: backslash bersifat literal dan koma bertanda kutip tetap berada di dalam tag."
    ]
  },
  "retry-after": {
    "introduction": "Periksa jeda coba ulang atau IMF-fixdate yang tercatat terhadap waktu penerimaan respons eksplisit, dengan durasi tepat dan target UTC.",
    "steps": [
      "Tempel satu nilai atau baris header Retry-After dan waktu penerimaan respons dalam UTC. Perubahan kecil langsung diterapkan.",
      "Bandingkan milidetik tepat dan detik yang dibulatkan ke atas; salin atau unduh laporan JSON bila diperlukan."
    ],
    "exampleInput": "Retry-After: Tue, 03 Nov 2026 00:02:00 GMT\nResponse receipt time (UTC): 2026-11-03T00:00:00.250Z",
    "exampleResult": "Dari 00:00:00.250Z ke 00:02:00Z: tersisa 119750 milidetik; waktu tunggu minimum dalam detik bulat adalah 120 detik.",
    "limitations": [
      "Hanya aritmetika tercatat. Gunakan waktu penerimaan respons, bukan Date server. Pergeseran jam, waktu transit, kebijakan coba ulang, jitter, penanganan status, dan izin untuk mencoba ulang tidak dievaluasi. Tidak ada permintaan, timer, atau percobaan ulang yang dimulai.",
      "Mendukung detik desimal non-negatif dan IMF-fixdate format pengirim yang ketat (nama bahasa Inggris, GMT, hari kerja yang benar, tahun 1900–9999). Tanggal HTTP usang dan detik kabisat secara eksplisit tidak didukung. Referensi: YYYY-MM-DDTHH:mm:ss[.SSS]Z, 1–3 digit pecahan, tahun 0001–9999. Tidak ada waktu lokal atau jam saat ini yang tersirat.",
      "Field: 8 KiB UTF-8; jeda: 40 digit; referensi: 64 byte. Hanya spasi/tab ASCII luar yang diizinkan di field. Field berulang/terlipat dan daftar ditolak. Di atas 2,048 karakter gabungan: 800ms/terapkan manual dengan pembatalan. Kesalahan membuang seluruh output.",
      "Input dan hasil tetap berada di memori dan dihapus saat navigasi, perubahan bahasa, atau muat ulang. Salin/unduh JSON bersifat eksplisit. Tidak ada input yang masuk ke URL, penyimpanan, log, atau permintaan."
    ]
  },
  "jwk": {
    "introduction": "Bandingkan kunci publik yang tercatat, metadata, ID duplikat, dan thumbprint SHA-256 tanpa mengambil URL JWKS.",
    "steps": [
      "Tempel JWK atau JWKS publik, atau impor file JSON lokal. Bandingkan ID kunci, pemeriksaan famili, dan thumbprint.",
      "Bandingkan pengenal SHA-256 lengkap dan anggota publik kanonis. Kecocokan famili hanya memeriksa tabel algoritma yang terdokumentasi; ini tidak memvalidasi kunci atau membuktikan tanda tangan. Ekspor JSON menyertakan metadata yang didukung dan anggota publik."
    ],
    "exampleInput": "{\n  \"keys\": [\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-a\",\n      \"alg\": \"EdDSA\",\n      \"use\": \"sig\",\n      \"key_ops\": [\n        \"verify\"\n      ]\n    },\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-b\",\n      \"alg\": \"RS256\"\n    }\n  ]\n}",
    "exampleResult": "Kedua ID rotasi sintetis merujuk pada kunci contoh RFC 8037 publik yang sama, dengan thumbprint kPrK_qmxVWaYVA9wwBF6Iuo3vVzz7TxHCTwXBygrS4k. Kunci kedua mendeklarasikan RS256, yang tidak cocok dengan famili OKP-nya. Ini adalah vektor uji publik, bukan identitas tepercaya.",
    "limitations": [
      "Hanya inspeksi struktural. RSA, EC (P-256/384/521), dan OKP (Ed25519/Ed448/X25519/X448). Tidak ada validasi kunci matematis, keputusan kepercayaan, verifikasi sertifikat atau tanda tangan, konversi format, atau pengambilan URL. Kunci privat dan simetris menolak seluruh dokumen.",
      "64 KiB UTF-8 · 32 kunci · modulus RSA ≤ 1,024 byte, eksponen ≤ 8 byte · metadata ≤ 256 karakter · 8 operasi kunci. JSON ketat menolak anggota duplikat dan kehilangan presisi (kedalaman 64 / 50,000 node). Di atas 2,048 karakter: jeda 800ms atau terapkan manual. SHA-256 memiliki satu batas waktu 5s. Batalkan membuang hash yang terlambat; komputasi digest native sendiri tetap berjalan. Kesalahan tidak mengembalikan laporan parsial.",
      "Input dan hasil tetap berada di memori dan dihapus saat navigasi atau muat ulang. Metadata yang didukung tetap terlihat; jangan tempel rahasia ke dalam kid atau metadata lainnya. Ekstensi, nilai sertifikat, dan URL dihilangkan dari hasil dan tidak pernah diambil. Salin/unduh memerlukan tindakan eksplisit."
    ]
  },
  "idn": {
    "introduction": "Bandingkan label domain Unicode dan ASCII yang dinormalisasi browser, code point, serta peringatan pencampuran aksara terbatas, tanpa permintaan DNS.",
    "steps": [
      "Masukkan satu domain atau muat contoh. Tanpa URL, port, jalur, spasi di sekitar, atau alamat IP. Suntingan singkat langsung diterapkan.",
      "Bandingkan setiap label dan code point-nya. Salin atau unduh JSON hanya bila diperlukan; laporan berisi domain yang dikirimkan."
    ],
    "exampleInput": "bücher。example",
    "exampleResult": "bücher。example dipetakan ke xn--bcher-kva.example dan dinormalisasi menjadi bücher.example. Karakter ü adalah U+00FC (Latin). Hal ini tidak memastikan keamanan atau status registrasi.",
    "limitations": [
      "Bukan penentu keamanan: meskipun tanpa peringatan, sebuah domain tetap bisa menipu. Tidak ada yang di-resolve, dibuka, atau diperiksa kepemilikan, ketersediaan, TLS, maupun reputasinya.",
      "Menggunakan pemetaan host WHATWG URL / UTS #46 milik browser ini, bukan validasi IDNA2008 ketat atau registrasi. Penerimaan emoji dan data Unicode dapat berbeda antar-browser. Hanya label hostname LDH ASCII setelah pemetaan; satu titik root akhir dipertahankan.",
      "Inventaris aksara terbatas, bukan pendeteksi confusable penuh atau analisis Script_Extensions. Common/Inherited dikecualikan dari pencampuran; kombinasi Han/Hiragana/Katakana Jepang diperbolehkan. Aksara lain secara eksplisit tidak diklasifikasikan.",
      "Input: 2 KiB UTF-8. Label ASCII: 63 byte; domain: 253 byte tidak termasuk satu titik root akhir; 127 label. Lebih dari 128 karakter input menggunakan penerapan tertunda 800ms/manual. Batal menghentikan penantian; kesalahan membuang seluruh laporan.",
      "Input/hasil tetap berada di memori dan terhapus saat navigasi/muat ulang. Ekspor JSON eksplisit menyertakan domain yang dikirimkan. Tidak ada domain yang ditautkan, diambil, disimpan, dicatat, atau ditempatkan di URL halaman."
    ]
  },
  "http-range": {
    "introduction": "Selesaikan posisi byte Range yang tercatat terhadap ukuran yang diketahui; bandingkan jumlah persis, akhiran, anggota di luar batas, dan cakupan unik.",
    "steps": [
      "Tempelkan satu nilai Range atau baris Range: beserta panjang byte representasi yang dipilih. Suntingan kecil langsung diterapkan.",
      "Bandingkan total byte anggota dan cakupan unik, lalu periksa setiap anggota. Salin atau unduh laporan JSON hanya bila diperlukan."
    ],
    "exampleInput": "Range: bytes=0-99, 900-, -50, 2000-\nRepresentation length (bytes): 1000",
    "exampleResult": "Pada panjang 1000: 0–99, 900–999, dan 950–999 terselesaikan; 2000- tidak dapat dipenuhi (unsatisfiable). Total anggota 250 byte, cakupan unik 200 byte.",
    "limitations": [
      "Hanya aritmetika: tidak memprediksi status atau dukungan server. Server dapat mengabaikan, menolak, atau menggabungkan rentang. Gunakan ukuran representasi terenkode saat Content-Encoding berlaku; tidak ada URL atau file yang diambil.",
      "Hanya rentang bytes= tertutup, terbuka, dan akhiran. Spasi/tab ASCII di sekitar anggota diperbolehkan; anggota kosong, field terlipat/berulang, satuan lain, dan rentang terbalik ditolak. Tanpa pemulihan kesalahan penerima, If-Range, prakondisi, atau pembingkaian multipart.",
      "Offset berbasis nol dan inklusif. Nilai Content-Range per anggota di bawah ini adalah referensi aritmetika, bukan respons lengkap atau saran header tunggal untuk respons multipart.",
      "Range: 8 KiB UTF-8 / 32 anggota. Setiap angka: 40 digit desimal. Panjang: 56 byte mentah / 40 digit, nol diperbolehkan. Lebih dari 2.048 karakter gabungan menggunakan penerapan tertunda 800ms/manual; batal menghentikan penantian. Kesalahan membuang seluruh laporan.",
      "Input dan hasil tetap berada di memori dan terhapus saat navigasi/muat ulang. Ekspor JSON eksplisit menyertakan baik anggota yang dideklarasikan maupun offset yang dihitung. Tidak ada input yang masuk ke URL, penyimpanan, log, atau permintaan."
    ]
  },
  "git-patch": {
    "introduction": "Periksa file patch Git yang tercatat, hunk, penambahan, penghapusan, dan metadata penggantian nama (rename) secara lokal.",
    "steps": [
      "Tempel output two-way git diff --patch. Pilih file dan perluas hunk untuk memeriksa baris bernomornya.",
      "Salin atau unduh laporan JSON lengkap yang dibatasi secara eksplisit; pemilihan file tidak memfilter ekspor."
    ],
    "exampleInput": "diff --git a/greeting.txt b/greeting.txt\nindex 1234567..abcdef0 100644\n--- a/greeting.txt\n+++ b/greeting.txt\n@@ -1,2 +1,3 @@ greeting\n Hello\n-world\n+developer\n+Welcome!\ndiff --git a/old.txt b/new.txt\nsimilarity index 100%\nrename from old.txt\nrename to new.txt\n",
    "exampleResult": "2 file, 1 hunk, 2 baris ditambahkan, dan 1 baris dihapus; file kedua adalah penggantian nama (rename).",
    "limitations": [
      "Inspeksi struktural hanya-baca, bukan jaminan dapat diterapkan. Tidak ada patch yang diterapkan, path yang dibuka, atau perintah yang dijalankan.",
      "Hanya patch Git two-way standar. Path yang dikutip tetap verbatim; pemisah CRLF menjadi LF. Patch biner, gabungan (combined), dan email ditolak. Catatan tidak dikenal atau hunk yang tidak lengkap menolak seluruh hasil.",
      "64 KiB UTF-8 · 2.000 baris · 50 file · 200 hunk · awal rentang hingga 20 digit. Di atas 2.048 karakter: 800ms/terapkan manual. Batal menghentikan pekerjaan yang tertunda; penguraian (parsing) terbatas berjalan secara sinkron.",
      "Input dan hasil tetap berada di memori. Keduanya tidak dikirim, dicatat, atau disimpan di URL maupun penyimpanan browser. Mengganti alat, bahasa, atau memuat ulang halaman akan menghapusnya."
    ]
  },
  "content-disposition": {
    "introduction": "Periksa nama file unduhan, pengodean filename*, prioritas fallback, dan nama mencurigakan tanpa mengambil respons.",
    "steps": [
      "Tempel satu nilai field respons HTTP atau satu baris Content-Disposition:. Suntingan kecil langsung diterapkan.",
      "Bandingkan nama pilihan dan fallback, periksa peringatan, lalu perluas parameter. Salin atau unduh JSON hanya jika diperlukan."
    ],
    "exampleInput": "Content-Disposition: attachment; filename=\"EURO rates.csv\"; filename*=UTF-8'en'%E2%82%AC%20rates.csv",
    "exampleResult": "attachment dengan nama file pilihan € rates.csv dari filename*. EURO rates.csv tetap menjadi fallback lama.",
    "limitations": [
      "Nama file yang dideklarasikan bersifat informatif. Ini tidak memprediksi unduhan browser, membersihkan nama, memeriksa isi file, atau menjamin keamanan sistem file. Peringatan mencakup baik fallback maupun filename* yang telah didekode.",
      "Hanya satu field; parameter berulang, field gabungan, dan baris terlipat (folded lines) ditolak. Nilai lanjutan tidak boleh diapit tanda kutip. UTF-8 dan ISO-8859-1 lama didekode secara ketat; charset lain tetap tidak terselesaikan. Bentuk subtag bahasa diperiksa, bukan registri BCP 47. Kelanjutan MIME dan multipart/form-data tidak didukung.",
      "8 KiB UTF-8, 32 parameter, 64 karakter per nama, 1.024 per nilai yang sudah di-unescape. Di atas 2.048 karakter menggunakan penundaan 800ms atau terapkan manual. Kesalahan membuang seluruh laporan.",
      "Input dan hasil tetap berada di memori dan terhapus saat navigasi/muat ulang. Ekspor JSON eksplisit menyertakan nama file dan semua parameter; nama file unduhannya tetap. Input tidak pernah masuk ke URL, penyimpanan, log, atau permintaan jaringan."
    ]
  },
  "cache-status": {
    "introduction": "Baca rantai cache HTTP yang dilaporkan oleh header Cache-Status yang tercatat. Lihat hit, alasan penerusan, status hop berikutnya, dan sisa kesegaran (freshness) per cache.",
    "steps": [
      "Tempel nilai field atau beberapa baris Cache-Status: yang berulang. Input pendek langsung diperbarui. Input lebih panjang menggunakan jeda 800 ms atau terapkan manual.",
      "Baca lapisan cache secara berurutan dan perluas parameter yang dilaporkan. Nilai kesegaran negatif berarti kedaluwarsa (stale). Nilai yang dihilangkan tetap tidak dilaporkan, termasuk status hop berikutnya jika status respons tidak tersedia."
    ],
    "exampleInput": "Cache-Status: shield; hit; ttl=-12\nCache-Status: \"Edge cache\"; fwd=stale; fwd-status=304; ttl=60; stored",
    "exampleResult": "shield melaporkan hit stale dengan kesegaran −12 detik. Edge meneruskan entri stale dan menerima 304.",
    "limitations": [
      "Hingga 8 KiB, 32 baris fisik, 64 cache, dan 16 parameter per cache. Menerima pengidentifikasi cache RFC 9211 dan item parameter polos RFC 8941. Nama duplikat dalam satu cache, baris terlipat, dan header yang tidak terkait ditolak.",
      "Pemrosesan tetap di memori browser. Ekspor JSON menyertakan semua parameter, termasuk kunci cache apa pun yang dilaporkan."
    ]
  },
  "cache-age": {
    "introduction": "Hitung perkiraan usia respons HTTP yang tercatat dari header dan tiga waktu yang dicatat.",
    "steps": [
      "Gunakan jam yang sama untuk waktu permintaan, respons, dan evaluasi. Input yang lengkap langsung dihitung.",
      "Perhitungan konservatif menggunakan nilai yang lebih besar antara usia tampak (apparent age) dan Age terkoreksi."
    ],
    "exampleInput": "Date: Mon, 23 Nov 2026 00:00:00 GMT\nAge: 15\nRequest sent (UTC): 2026-11-23T00:00:11.250Z\nResponse received (UTC): 2026-11-23T00:00:12.500Z\nEvaluation time (UTC): 2026-11-23T00:00:20.875Z",
    "exampleResult": "Age terkoreksi adalah 16,250 s, melebihi apparent age sebesar 12,500 s. Menambahkan 8,375 s waktu tinggal menghasilkan 24,625 s.",
    "limitations": [
      "Perkiraan ini mencakup usia yang telah berlalu. Masa berlaku kesegaran (freshness lifetime), penggunaan ulang cache, dan perilaku cache aktual berada di luar cakupannya.",
      "Gunakan satu baris Date IMF-fixdate dan maksimal satu baris Age dengan 1–40 digit. Gunakan stempel waktu UTC eksplisit dengan maksimal tiga digit pecahan.",
      "Input dan hasil tetap di memori browser dan terhapus saat Anda meninggalkan alat atau memuat ulang halaman."
    ]
  },
  "git-blob": {
    "introduction": "Hitung kedua ID objek Git dari byte persis milik file lokal.",
    "steps": [
      "Pilih file hingga 8 MiB. ID SHA-1 dan SHA-256 dihitung secara lokal.",
      "Gunakan ID yang sesuai dengan format objek repositori Anda."
    ],
    "exampleInput": "empty.bin (0 B)",
    "exampleResult": "SHA-1 e69de29bb2d1d6434b8b29ae775ad8c2e48c5391\nSHA-256 473a0f4c3be8a93681a267e3b1e9a7dcda1185436fe141f7749120a303721813",
    "limitations": [
      "Menggunakan byte file mentah, tanpa filter Git atau konversi akhir baris. SHA-1 disediakan untuk kompatibilitas Git."
    ]
  },
  "server-timing": {
    "introduction": "Baca metrik server yang tercatat, durasi desimal persis, deskripsi, dan parameter berulang secara lokal.",
    "steps": [
      "Tempel satu nilai field atau beberapa baris Server-Timing: yang berulang. Suntingan kecil langsung diterapkan; tidak ada permintaan jaringan yang dikirim.",
      "Tinjau masing-masing metrik dan perluas daftar parameternya. Salin atau unduh laporan JSON hanya jika diperlukan; laporan mencakup deskripsi dan nilai ekstensi."
    ],
    "exampleInput": "Server-Timing: cache;desc=\"hit, edge\", db;dur=53.25\nServer-Timing: app;dur=47.2;desc=\"render\"",
    "exampleResult": "Tiga metrik: cache memiliki deskripsi yang berisi koma, db mendeklarasikan 53.25, dan app mendeklarasikan 47.2. Durasi cache yang tidak ada bersifat tidak tersedia. Nilai-nilai ini tidak dijumlahkan.",
    "limitations": [
      "Hanya metrik yang dideklarasikan. Milidetik direkomendasikan, tetapi server yang menentukan satuannya. Metrik dapat tumpang tindih: tidak ada total, waktu mulai, linimasa, atau performa aktual yang disimpulkan. Durasi yang hilang atau tidak didukung tetap tidak tersedia, tidak pernah dianggap nol.",
      "Sintaks pengirim ketat: nama token dan nilai token/berkutip, dengan spasi opsional di sekitar =. Tidak ada pemulihan kesalahan browser, baris status, header lain, atau baris terlipat. Nama metrik dan nama parameter mempertahankan huruf besar/kecilnya; hanya dur dan desc huruf kecil yang dikenali.",
      "8 KiB UTF-8 · 32 baris fisik · 64 metrik · 16 parameter per metrik · nama 64 karakter · nilai terdekode 1.024 karakter. Di atas 2.048 karakter: jeda 800ms atau terapkan manual. Kesalahan sintaks atau batas membuang seluruh laporan.",
      "Durasi berada di luar notasi desimal tak bertanda yang didukung (tanpa tanda +/- atau eksponen). Parameter mentah tetap terlihat; penguraian numerik browser tidak disimulasikan.",
      "Input dan laporan tetap berada di memori dan terhapus saat navigasi atau muat ulang. Salin/unduh hanya terjadi atas permintaan. Tidak ada input di URL, penyimpanan, log, atau permintaan jaringan."
    ]
  },
  "cache-control": {
    "introduction": "Jelaskan direktif cache respons, detik persis, argumen duplikat, dan ekstensi tidak dikenal secara lokal.",
    "steps": [
      "Tempel satu nilai field respons, atau beberapa baris Cache-Control:. Contoh menggunakan header sintetis. Suntingan kecil langsung diperbarui; input yang lebih panjang mendukung penundaan otomatis, terapkan manual, dan batal.",
      "Tinjau setiap direktif, detik yang dideklarasikan secara persis, dan peringatan. Direktif yang berulang tetap terpisah; tidak ada nilai efektif yang dipilih. Salin atau unduh laporan JSON hanya jika diperlukan."
    ],
    "exampleInput": "Cache-Control: public, max-age=60\nCache-Control: max-age=120, x-cache=\"edge, local\"",
    "exampleResult": "Empat direktif. Kedua entri max-age ditandai duplikat; koma yang dikutip dalam x-cache tetap berada di dalam satu argumennya. x-cache adalah ekstensi yang tidak ditafsirkan.",
    "limitations": [
      "Inspeksi direktif, bukan simulasi cache. Penggunaan ulang aktual juga bergantung pada permintaan, status, Age, Date, Expires, validator, Vary, dan implementasi cache. Tidak ada jaminan kemampuan cache atau privasi.",
      "8 KiB UTF-8 · 32 baris fisik · 128 direktif · nama 64 karakter · nilai 1.024 karakter. Di atas 2.048 karakter: jeda 800ms atau terapkan manual. Pelanggaran batas menolak seluruh laporan.",
      "Direktif respons RFC 9111 ditambah immutable, stale-while-revalidate, dan stale-if-error. Hanya token dan string kutip HTTP; sintaks sama dengan ketat, tanpa pelipatan baris usang, baris status, header lain, atau evaluasi direktif permintaan. Angka detik yang sangat besar tetap berupa string persis; cache dapat membatasi rentang numeriknya.",
      "Ekstensi yang tidak dikenal dan argumen dikenal yang tidak valid diungkapkan. Kesalahan sintaks atau ukuran tidak mengembalikan laporan parsial. Input/hasil tetap di memori, tidak pernah di URL, penyimpanan, log, atau permintaan; navigasi/muat ulang menghapusnya. Tidak ada dependensi baru atau sumber daya eksternal yang dimuat."
    ]
  },
  "cors": {
    "introduction": "Selidiki kegagalan Fetch lintas-origin (cross-origin) menggunakan header respons yang sudah tercatat. Bandingkan respons aktual dan respons OPTIONS terpisah dengan origin, metode, dan mode kredensial permintaan Anda. Tidak ada permintaan yang dikirim ke origin yang diberikan.",
    "steps": [
      "Masukkan origin permintaan HTTP(S) yang diserialisasi secara persis tanpa garis miring di akhir, atau null. Pilih metode dan apakah permintaan akhirnya menggunakan credentials: include.",
      "Masukkan nama header permintaan yang tidak aman menurut CORS (CORS-unsafe) dari permintaan sebenarnya, bukan nilainya. Misalnya, Content-Type application/json tidak aman. Kosong berarti tidak ada nama yang tidak aman; alat ini tidak menyimpulkan safelisting dari nilai. Paksa preflight hanya jika flag use-CORS-preflight berlaku.",
      "Tempel baris Name: value ke kolom respons aktual dan respons OPTIONS yang terpisah. Jangan sertakan baris status atau isi (body). Masukkan status OPTIONS secara terpisah, lalu periksa tabel kondisi. Ekspor laporan hanya jika diperlukan."
    ],
    "exampleInput": "Origin: https://app.example\nMethod: PUT\ncredentials: include\nUnsafe names: authorization, content-type\n\nActual response:\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nVary: Origin\n\nOPTIONS response (204):\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nAccess-Control-Allow-Methods: PUT\nAccess-Control-Allow-Headers: Authorization, Content-Type\nVary: Origin",
    "exampleResult": "PUT dan kedua nama yang tidak aman memerlukan preflight. Dengan kedua origin persis, kedua nilai kredensial true huruf kecil, status 204, PUT, serta entri Authorization dan Content-Type yang eksplisit, kondisi yang diberikan dapat mengizinkan akses. Mengubah Allow-Origin menjadi * akan gagal dengan credentials: include.",
    "limitations": [
      "Hanya kondisi statis, bukan jaminan browser atau keamanan. Mengasumsikan Fetch lintas-origin. Pengalihan (redirect), cache preflight, CSP, DNS/TLS, aturan jaringan privat, dan kebijakan cookie berada di luar cakupan. Kegagalan CORS tidak mencegah semua efek samping permintaan. Expose-Headers dan Max-Age tidak dievaluasi.",
      "Setiap respons: 16 KiB UTF-8 / 100 baris fisik. Origin: 2 KiB; metode: 32 karakter ASCII; nama tidak aman: 2 KiB / 32 entri; daftar respons: 128 entri. Input yang terlalu besar atau salah format ditolak, tidak pernah dipotong. Input panjang menggunakan jeda 800ms, terapkan manual, dan batal. Semua input dan hasil tetap di memori.",
      "Origin HTTP(S) harus sudah diserialisasi: gunakan host huruf kecil, punycode, dan tanpa port default. Nama header yang dikendalikan browser dan method-override tidak didukung. Metode dicocokkan secara peka huruf besar/kecil (case-sensitive) setelah normalisasi standar Fetch; Allow-Headers mengabaikan huruf besar/kecil. Authorization selalu memerlukan entri Allow-Headers yang eksplisit."
    ]
  },
  "html-entities": {
    "introduction": "Enkode teks dengan aman sebagai referensi karakter HTML dan dekode kumpulan referensi bernama yang terdokumentasi atau referensi numerik yang valid tanpa menafsirkan markup.",
    "steps": [
      "Pilih arah serta mode escape minimal atau lengkap, lalu masukkan teks Anda.",
      "Periksa dan salin hasilnya. Dekode hanya dilakukan satu kali."
    ],
    "exampleInput": "<p title=\"Hello\">A & B 👋</p>",
    "exampleResult": "Pengodean minimal menghasilkan &lt;p title=&quot;Hello&quot;&gt;A &amp; B 👋&lt;/p&gt;. Mode lengkap mengubah karakter non-ASCII menjadi referensi numerik.",
    "limitations": [
      "Input maks. 64 KiB. Dekode referensi bernama hanya mendukung amp/lt/gt/quot/apos/nbsp/copy/reg/trade/euro/hellip/mdash/ndash/times/divide. Referensi tidak valid dan tidak dikenal tetap literal. Markup tidak pernah dijalankan."
    ]
  },
  "url-encode": {
    "introduction": "Konversi string menggunakan pengodean persen untuk komponen, formulir, atau jalur yang mempertahankan garis miring; tidak ada URL yang dikunjungi.",
    "steps": [
      "Pilih arah transformasi dan mode pengodean, lalu masukkan string.",
      "Periksa dan salin hasilnya."
    ],
    "exampleInput": "A B/日+?",
    "exampleResult": "Mode komponen mengodekan A B/日+? menjadi A%20B%2F%E6%97%A5%2B%3F; mode jalur mempertahankan garis miring.",
    "limitations": [
      "Input maks. 64 KiB. Hanya mode formulir yang memperlakukan + sebagai spasi saat dekode. Escape yang salah dan UTF-8 yang tidak valid menghasilkan kesalahan. Alat ini tidak menguraikan atau mengambil URL."
    ]
  },
  "dummy-text": {
    "introduction": "Buat teks pengisi yang dapat dihasilkan ulang dari frasa sintetis tetap dalam enam gaya bahasa.",
    "steps": [
      "Pilih bahasa, paragraf/kalimat/karakter, jumlah, dan seed.",
      "Salin atau unduh output."
    ],
    "exampleInput": "language=ja; unit=paragraphs; count=3; seed=42",
    "exampleResult": "Bahasa Jepang / 3 paragraf / seed 42 selalu menghasilkan tiga paragraf yang sama.",
    "limitations": [
      "Maksimal 30 paragraf, 120 kalimat, atau 10.000 skalar Unicode; output maksimal 64 KiB. Frasa bersifat sintetis, bukan data pribadi asli."
    ]
  },
  "css-specificity": {
    "introduction": "Bandingkan spesifisitas selektor CSS (a,b,c), dengan rincian kontribusi setiap token.",
    "steps": [
      "Masukkan satu atau beberapa selektor yang dipisahkan koma.",
      "Tinjau skor komponen dan salin laporannya."
    ],
    "exampleInput": "main#app .card:hover::before, p:where(#preview) > a",
    "exampleResult": "Selektor pertama memiliki skor (1,2,2), yang kedua (0,0,2). :where berkontribusi nol.",
    "limitations": [
      "Maksimal 4.096 karakter, 32 selektor, dan 8 tingkat penyarangan. Mendukung subset Selectors 4 yang ketat; & bersarang dan fungsi semu yang tidak didukung menghasilkan kesalahan, bukan perkiraan."
    ]
  },
  "fluid-type": {
    "introduction": "Buat clamp CSS dengan interpolasi linear dari dua titik batas viewport dan ukuran font.",
    "steps": [
      "Masukkan ukuran font dan viewport batas bawah serta atas, juga nilai dasar px per rem.",
      "Geser penggeser pratinjau, lalu salin CSS yang dihasilkan."
    ],
    "exampleInput": "minSize=16px; maxSize=24px; minViewport=320px; maxViewport=1280px; rootSize=16px",
    "exampleResult": "Contoh ini menghasilkan font-size: clamp(1rem, calc(0.833333vw + 0.833333rem), 1.5rem);",
    "limitations": [
      "Ukuran font 0.5–256 px, lebar 240–10.000 px, nilai dasar 8–32 px. Viewport harus meningkat. Koefisien CSS dibulatkan hingga enam desimal; rem sebenarnya bergantung pada ukuran font akar peramban."
    ]
  },
  "text-stats": {
    "introduction": "Hitung grafem Unicode, kata, baris, dan byte; ubah huruf besar/kecil teks.",
    "steps": [
      "Masukkan teks atau muat sampel yang tersedia; pilih mode atau kategori bila tersedia.",
      "Periksa hasil, diagnostik, dan batasan. Salin hanya bila diperlukan. Input tidak disimpan maupun dikirimkan."
    ],
    "exampleInput": "Hello 👩‍💻\n日本語",
    "exampleResult": "Emoji gabungan tersebut merupakan satu gugus grafem, tetapi terdiri dari beberapa unit kode UTF-16 dan byte UTF-8.",
    "limitations": [
      "Maksimal UTF-8 128 KiB. Batas kata menggunakan Intl.Segmenter; perubahan huruf besar/kecil dan pemisah dapat menghilangkan informasi.",
      "Input yang lebih besar menggunakan kontrol penerapan tertunda 800ms/manual; input yang lebih kecil diperbarui secara langsung. Hasil tidak dieksekusi sebagai kode atau HTML."
    ]
  },
  "string-literals": {
    "introduction": "Enkode atau dekode literal teks ketat untuk JSON, JS, C, XML, CSV, dan SQL.",
    "steps": [
      "Masukkan teks atau muat sampel yang tersedia; pilih mode atau kategori bila tersedia.",
      "Periksa hasil, diagnostik, dan batasan. Salin hanya bila diperlukan. Input tidak disimpan maupun dikirimkan."
    ],
    "exampleInput": "Hello \"world\"\n日本語",
    "exampleResult": "Mode JSON menambahkan tanda kutip ganda di sekeliling teks serta meng-escape tanda kutip di dalam teks dan baris baru.",
    "limitations": [
      "Input maksimal 64 KiB. JS menggunakan subset yang kompatibel dengan JSON; hasil tidak pernah dievaluasi atau dirender.",
      "Input yang lebih besar menggunakan kontrol penerapan tertunda 800ms/manual; input yang lebih kecil diperbarui secara langsung. Hasil tidak dieksekusi sebagai kode atau HTML."
    ]
  },
  "http-reference": {
    "introduction": "Cari status HTTP dan tipe media bawaan tanpa membuat permintaan jaringan.",
    "steps": [
      "Masukkan teks atau muat sampel yang tersedia; pilih mode atau kategori bila tersedia.",
      "Periksa hasil, diagnostik, dan batasan. Salin hanya bila diperlukan. Input tidak disimpan maupun dikirimkan."
    ],
    "exampleInput": "404",
    "exampleResult": "404 Not Found termasuk dalam kelas 4xx; perilaku cache bergantung pada kebijakan respons.",
    "limitations": [
      "Subset luring terkurasi berukuran kecil, bukan registri langsung. Maksimal 128 karakter dan 20 hasil yang ditampilkan.",
      "Input yang lebih besar menggunakan kontrol penerapan tertunda 800ms/manual; input yang lebih kecil diperbarui secara langsung. Hasil tidak dieksekusi sebagai kode atau HTML."
    ]
  },
  "git-conflicts": {
    "introduction": "Temukan penanda merge dan diff3 yang belum terselesaikan, lalu bandingkan kedua versinya.",
    "steps": [
      "Masukkan teks atau muat sampel yang tersedia; pilih mode atau kategori bila tersedia.",
      "Periksa hasil, diagnostik, dan batasan. Salin hanya bila diperlukan. Input tidak disimpan maupun dikirimkan."
    ],
    "exampleInput": "<<<<<<< HEAD\nours\n||||||| base\noriginal\n=======\ntheirs\n>>>>>>> topic",
    "exampleResult": "Menampilkan ours dan theirs secara terpisah, beserta leluhur diff3. Tidak ada sisi yang dipilih secara otomatis untuk Anda.",
    "limitations": [
      "Maksimal 256 KiB dan 32 konflik lengkap. Penanda yang cacat dan bersarang ditandai, tidak diselesaikan secara otomatis.",
      "Input yang lebih besar menggunakan kontrol penerapan tertunda 800ms/manual; input yang lebih kecil diperbarui secara langsung. Hasil tidak dieksekusi sebagai kode atau HTML."
    ]
  },
  "color-converter": {
    "introduction": "Konversi warna sRGB termasuk alfa dan pratinjau transparansi.",
    "steps": [
      "Masukkan teks atau muat sampel yang tersedia; pilih mode atau kategori bila tersedia.",
      "Periksa hasil, diagnostik, dan batasan. Salin hanya bila diperlukan. Input tidak disimpan maupun dikirimkan."
    ],
    "exampleInput": "#33669980",
    "exampleResult": "Kanal sRGB adalah (51,102,153), alfa adalah 128/255; dua digit HEX terakhir mengenkode alfa.",
    "limitations": [
      "Menerima notasi hex dan rgb/hsl/hsv numerik. HSV bukan fungsi CSS; pembulatan bersifat lossy.",
      "Input yang lebih besar menggunakan kontrol penerapan tertunda 800ms/manual; input yang lebih kecil diperbarui secara langsung. Hasil tidak dieksekusi sebagai kode atau HTML."
    ]
  },
  "sri": {
    "introduction": "Buat Subresource Integrity SHA-256/384/512 untuk byte lokal yang persis.",
    "steps": [
      "Pilih file lokal (termasuk file kosong), atau masukkan byte heksadesimal mentah.",
      "Pilih SHA-256/384/512, periksa digest, dan ganti path sumber daya HTML contoh."
    ],
    "exampleInput": "Hex: 63 6F 6E 73 6F 6C 65 2E 6C 6F 67 28 31 29 3B 0A",
    "exampleResult": "Byte yang persis menghasilkan string integrity=sha256-…. Perubahan akhiran baris (line ending) juga mengubah digest.",
    "limitations": [
      "File lokal atau byte heksadesimal mentah, maks 8 MiB. HTML menggunakan path placeholder. Tidak ada URL yang diambil."
    ]
  },
  "encoding": {
    "introduction": "Periksa byte mentah UTF-8/UTF-16, BOM, dan akhiran baris CRLF/LF/CR.",
    "steps": [
      "Muat file teks lokal sebagai byte; lihat interpretasi pengodean ketat dan BOM.",
      "Periksa jumlah CRLF/LF/CR. Hanya Unicode yang valid yang dapat dikonversi ke UTF-8 tanpa BOM."
    ],
    "exampleInput": "sample.txt: EF BB BF 41 0D 0A 42 0A 43 0D",
    "exampleResult": "Sampel adalah UTF-8 dengan BOM dan berisi satu CRLF, satu LF, dan satu CR.",
    "limitations": [
      "Maks 8 MiB. Pengodean lama tidak ditebak. Konversi ketat Unicode ke UTF-8 bersifat opsional (opt-in)."
    ]
  },
  "magic": {
    "introduction": "Bandingkan signature file umum dengan ekstensi nama file.",
    "steps": [
      "Pilih file biner lokal.",
      "Periksa byte awalan dan akhiran, signature yang dikenal, dan ketidakcocokan ekstensi."
    ],
    "exampleInput": "sample.png: 89 50 4E 47 0D 0A 1A 0A",
    "exampleResult": "Delapan byte signature menunjukkan kandidat PNG. Hal ini saja tidak membuktikan file tersebut valid atau aman.",
    "limitations": [
      "Maks 8 MiB. Hanya signature tetap, bukan pengurai file lengkap atau pemindai malware."
    ]
  },
  "user-agent": {
    "introduction": "Identifikasi kemungkinan browser, engine, OS, perangkat, dan crawler dari string UA.",
    "steps": [
      "Tempel satu string User-Agent atau muat contoh sintetis.",
      "Periksa token yang terdeteksi dan ingat bahwa ini adalah petunjuk yang tidak tepercaya, berpotensi dibekukan (frozen) atau dipalsukan (spoofed)."
    ],
    "exampleInput": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/129.0 Safari/537.36 Edg/129.0",
    "exampleResult": "Sampel tampak seperti Edge di Windows menggunakan Blink, tetapi OS dan browser sebenarnya tidak terautentikasi.",
    "limitations": [
      "Heuristik dari hingga 8 KiB teks, bukan bukti identitas perangkat. Client Hints tidak tersedia."
    ]
  },
  "set-cookie": {
    "introduction": "Periksa batasan SameSite, Secure, HttpOnly, Partitioned, dan prefiks.",
    "steps": [
      "Tempel satu header Set-Cookie per baris. Jangan gabungkan header menggunakan koma.",
      "Periksa flag per cookie, SameSite, prefiks, peringatan, dan nilai yang dihilangkan."
    ],
    "exampleInput": "Set-Cookie: __Host-session=sample; Secure; HttpOnly; Path=/; SameSite=Lax",
    "exampleResult": "__Host-session memiliki Secure, HttpOnly, Path=/, dan SameSite=Lax; nilainya tidak pernah ditampilkan dalam laporan.",
    "limitations": [
      "Hingga 64 KiB / 64 header terpisah. Nilai cookie tidak pernah ditampilkan atau diekspor. Tidak ada cookie yang disetel."
    ]
  },
  "cubic-bezier": {
    "introduction": "Sesuaikan fungsi waktu CSS dengan kurva sampel dan pratinjau gerakan.",
    "steps": [
      "Ubah kontrol atau tempel input Anda. Pemrosesan tetap di dalam peramban ini.",
      "Tinjau hasilnya, lalu salin atau unduh sendiri jika diperlukan."
    ],
    "exampleInput": "x1=.25, y1=.1, x2=.25, y2=1; duration=600 ms",
    "exampleResult": "cubic-bezier(0.25, 0.1, 0.25, 1)",
    "limitations": [
      "x1/x2 harus 0–1; y1/y2 −5–5; durasi 50–20.000 ms. Kurva menggunakan sampel; pratinjau mengikuti preferensi pengurangan gerakan."
    ]
  },
  "css-gradient": {
    "introduction": "Buat gradien linear dan radial dengan titik warna yang dapat diedit.",
    "steps": [
      "Ubah kontrol atau tempel input Anda. Pemrosesan tetap di dalam peramban ini.",
      "Tinjau hasilnya, lalu salin atau unduh sendiri jika diperlukan."
    ],
    "exampleInput": "linear 90deg; #3366FF 0%, #FF8C00CC 100%",
    "exampleResult": "linear-gradient(90deg, #3366FF 0%, #FF8C00CC 100%)",
    "limitations": [
      "2–8 titik warna menggunakan HEX enam/delapan digit dan posisi 0–100%. Interpolasi peramban mengikuti CSS; tanpa jaringan."
    ]
  },
  "svg-placeholder": {
    "introduction": "Buat gambar SVG atau PNG berlabel teks yang dapat diunduh secara lokal.",
    "steps": [
      "Ubah kontrol atau tempel input Anda. Pemrosesan tetap di dalam peramban ini.",
      "Tinjau hasilnya, lalu salin atau unduh sendiri jika diperlukan."
    ],
    "exampleInput": "640×360, #2D5B8A, label='640 × 360'",
    "exampleResult": "<svg xmlns=\"http://www.w3.org/2000/svg\" ...>…</svg> (ekspor SVG dan PNG)",
    "limitations": [
      "Dimensi 1–4096 px (maks. 4 MP); label maksimal 160 byte UTF-8. Karakter khusus SVG di-escape, tanpa skrip atau URL."
    ]
  },
  "path-batch": {
    "introduction": "Pratinjau perubahan awalan, huruf besar/kecil, penomoran, dan pemisah tanpa menyentuh berkas.",
    "steps": [
      "Ubah kontrol atau tempel input Anda. Pemrosesan tetap di dalam peramban ini.",
      "Tinjau hasilnya, lalu salin atau unduh sendiri jika diperlukan."
    ],
    "exampleInput": "src/Report.txt\nsrc/report.txt; suffix=-new",
    "exampleResult": "src/Report-new.txt / src/report-new.txt; berpotensi bentrok jika huruf besar/kecil diabaikan",
    "limitations": [
      "Maksimal 500 baris/64 KiB; nama berkas tidak pernah diubah. Deteksi benturan mengabaikan huruf besar/kecil dan bersifat perkiraan pada sistem selain Windows."
    ]
  },
  "color-palette": {
    "introduction": "Buat sampel warna analog, komplementer, atau triadik berbasis HSL.",
    "steps": [
      "Ubah kontrol atau tempel input Anda. Pemrosesan tetap di dalam peramban ini.",
      "Tinjau hasilnya, lalu salin atau unduh sendiri jika diperlukan."
    ],
    "exampleInput": "base=#3366FF, count=5, analogous",
    "exampleResult": "Lima rona HSL deterministik dan variabel CSS yang dapat disalin",
    "limitations": [
      "2–8 warna sRGB dari HEX, dengan alfa opsional. Harmoni HSL tidak menjamin kontras WCAG."
    ]
  },
  "chmod": {
    "introduction": "Periksa bit izin berkas Linux sebelum mengubah mode. Konversi nilai oktal dan kotak centang rwx, pratinjau perubahan simbolis dengan cakupan tertentu, dan bandingkan izin pembuatan berdasarkan umask.",
    "steps": [
      "Masukkan tiga atau empat digit oktal, atau pilih contoh lalu atur pemilik, grup, lainnya, dan bit khusus. Perhitungan kecil langsung diperbarui.",
      "Pratinjau ekspresi dengan kelas eksplisit seperti u+x,g-w,o=. Pilih semantik direktori jika diperlukan. Gunakan pratinjau saat ingin mengganti mode terpilih.",
      "Masukkan umask secara terpisah untuk melihat contoh umum pembuatan berkas dan direktori. Salin contoh perintah GNU/Linux hanya saat diperlukan; ganti ./path sebelum digunakan."
    ],
    "exampleInput": "mode: 0644\nsymbolic: u+x,g-w,o=\numask: 022",
    "exampleResult": "0644 adalah rw-r--r--. Pratinjau simbolisnya adalah 0740 (rwxr-----). Dengan permintaan mode pembuatan 0666/0777 dan tanpa ACL bawaan, umask 022 menghasilkan berkas 0644 dan direktori 0755.",
    "limitations": [
      "Ini adalah kalkulator 12 bit, bukan simulator akses efektif atau sistem berkas. Perintah tidak dijalankan; ACL, kepemilikan, izin direktori induk, dan opsi mount berada di luar cakupan.",
      "Input simbolis memerlukan u/g/o/a eksplisit, satu operator +, - atau = per klausa, serta rwxst. X, penyalinan izin, dan spasi di dalam ekspresi tidak didukung. Maksimal 256 byte UTF-8 dan 32 klausa; input oktal/umask maksimal 16 karakter mentah.",
      "= pada direktori mempertahankan setuid/setgid yang tidak disebutkan; u-s/g-s eksplisit menghapusnya. Operan oktal GNU lima digit yang disalin mengendalikan semua bit khusus. Contoh umask terpisah dari chmod."
    ]
  },
  "base64": {
    "introduction": "Enkode teks UTF-8 menjadi Base64 atau dekode Base64 kembali menjadi UTF-8. Konversi sepenuhnya berlangsung di peramban Anda.",
    "steps": [
      "Pilih enkode atau dekode serta alfabet standar atau aman untuk URL, lalu masukkan teks.",
      "Input pendek langsung diperbarui. Teks yang lebih panjang diproses dalam Worker setelah jeda singkat; penerapan manual tersedia.",
      "Salin atau unduh hasilnya, atau tukar kembali untuk konversi arah sebaliknya."
    ],
    "exampleInput": "こんにちは 👋",
    "exampleResult": "Pengodean standar menghasilkan 44GT44KT44Gr44Gh44GvIPCfkYs=, mengubah 20 byte UTF-8 menjadi 28 karakter Base64.",
    "limitations": [
      "Input dibatasi hingga 256 KiB. Output standar menggunakan padding =; output aman untuk URL mengganti + dan / serta menghilangkan padding.",
      "Dekode menerima teks kanonis dengan atau tanpa padding, tetapi menolak spasi, karakter tidak valid, bit tak terpakai yang bukan nol, atau UTF-8 tidak valid. Berkas biner sembarang tidak didukung.",
      "Surrogate UTF-16 tanpa pasangan ditolak, bukan diganti. Input besar menggunakan Worker yang dapat dibatalkan dengan batas waktu 5 detik. Input tidak disimpan maupun dikirim."
    ]
  },
  "timestamp": {
    "introduction": "Konversi instan RFC 3339, detik epoch Unix bertanda, dan milidetik Unix tanpa membuat permintaan jaringan.",
    "steps": [
      "Pilih format input dan masukkan nilai. RFC 3339 memerlukan offset zona waktu yang eksplisit.",
      "Pilih zona tampilan IANA. Bandingkan UTC, unit epoch eksak, dan waktu lokal yang ditampilkan."
    ],
    "exampleInput": "2026-10-12T12:30:00+09:00",
    "exampleResult": "2026-10-12T03:30:00.000Z dalam UTC. Mengganti zona tampilan tidak mengubah epoch.",
    "limitations": [
      "Maksimal 256 byte input, 80 karakter zona, tahun empat digit, dan maksimal 3 angka desimal untuk detik. Tanggal kalender yang tidak valid, zona yang tidak dikenal, dan nilai di luar rentang Date JavaScript akan ditolak. Waktu lokal tanpa offset tidak dapat dikonversi."
    ]
  },
  "jwt": {
    "introduction": "Dekode header dan klaim JWT tanpa memercayai salah satu segmen atau memeriksa tanda tangan apa pun.",
    "steps": [
      "Tempelkan JWT ringkas tiga bagian. Header dan payload harus berisi objek JSON UTF-8 yang dienkode dengan base64url kanonis.",
      "Periksa algoritme yang tidak tepercaya, klaim, serta tanggal iat/nbf/exp yang dikonversi; jangan pernah menganggap alat ini sebagai pemeriksaan autentikasi."
    ],
    "exampleInput": "eyJhbGciOiJub25lIn0.eyJzdWIiOiJkZW1vIiwiZXhwIjoyMDAwMDAwMDAwfQ.",
    "exampleResult": "Sampel mendeklarasikan alg=none, subject demo, dan tidak memiliki tanda tangan. Klaimnya tetap belum terverifikasi.",
    "limitations": [
      "Maksimal 64 KiB. Tidak ada validasi issuer, audience, tanda tangan, kunci, kebijakan kedaluwarsa, atau selisih waktu (clock skew); tidak ada pencarian jaringan. Rahasia yang ditempel di sini berada di memori browser hingga Anda meninggalkan alat ini."
    ]
  },
  "ids": {
    "introduction": "Buat pengidentifikasi UUID v4, UUID v7 RFC 9562, atau ULID menggunakan keacakan kriptografis browser. Periksa ID yang memuat waktu.",
    "steps": [
      "Pilih format dan buat 1–100 pengidentifikasi sekaligus.",
      "Tempelkan UUID v4/v7 atau ULID ke inspektor untuk memeriksa strukturnya dan melihat timestamp UTC yang tertanam."
    ],
    "exampleInput": "Format: UUID v7 / Count: 5",
    "exampleResult": "UUID v7 diawali dengan timestamp milidetik Unix 48-bit serta memiliki bit versi 7 dan varian RFC.",
    "limitations": [
      "Maksimal 100 ID per batch. Pembuatan tidak menjamin hasil yang meningkat secara monotonik dalam milidetik yang sama. ID dibuat di memori dan tidak disimpan."
    ]
  },
  "password": {
    "introduction": "Buat kata sandi atau token acak heksadesimal menggunakan generator angka acak aman milik browser dan rejection sampling yang tidak bias.",
    "steps": [
      "Pilih grup karakter kata sandi atau token heksadesimal, panjang 8–128, dan jumlah 1–20.",
      "Buat dan salin hasil secara eksplisit. Kata sandi berisi minimal satu karakter dari setiap grup yang dipilih."
    ],
    "exampleInput": "Length: 24 / Count: 5 / a-z + A-Z + 0-9",
    "exampleResult": "Dengan tiga grup yang diaktifkan, setiap kata sandi yang dibuat berisi minimal satu huruf kecil, satu huruf besar, dan satu digit.",
    "limitations": [
      "Maksimal 20 hasil, masing-masing 128 karakter; karakter yang dikecualikan maksimal 128. Grup yang dipilih kosong dan panjang heksadesimal ganjil akan ditolak. Entropi yang ditampilkan hanyalah batas atas longgar, bukan jaminan keamanan. Hasil tidak pernah disimpan."
    ]
  },
  "og-tags": {
    "introduction": "Buat tag meta Open Graph dan Twitter Card yang di-escape untuk cuplikan HTML lokal.",
    "steps": [
      "Masukkan judul dan URL kanonis HTTP(S); secara opsional tambahkan deskripsi, URL gambar, bahasa, dan tipe artikel.",
      "Periksa mockup khusus teks lalu salin atau unduh tag HTML. Tidak ada gambar jarak jauh yang dimuat."
    ],
    "exampleInput": "Title: Example & Demo\nURL: https://example.com/\nDescription: A local preview",
    "exampleResult": "Judul Example & Demo ditulis sebagai Example &amp; Demo di dalam atribut content HTML.",
    "limitations": [
      "Judul ≤200 karakter, deskripsi ≤1.000, setiap URL ≤2.048, dan total input ≤8 KiB. Kredensial URL dan skema non-HTTP(S) ditolak. Tidak ada pratinjau crawler langsung atau pengambilan eksternal."
    ]
  },
  "data-units": {
    "introduction": "Konversi bit dan byte dengan faktor SI/IEC yang tepat, secara terpisah untuk ukuran dan laju transfer.",
    "steps": [
      "Masukkan nilai atau gunakan tombol contoh. Pilih format konversi dan konteks yang sesuai, jika ada.",
      "Periksa output dan tabel detail; gunakan Salin atau Unduh untuk mengekspor hasil yang dibuat."
    ],
    "exampleInput": "1 (MiB → B)",
    "exampleResult": "1 MiB = 1.048.576 B; 1 MiB = 8.388.608 b. MB dalam SI tidak sama dengan MiB dalam IEC.",
    "limitations": [
      "Hanya nilai desimal (maksimal 96 karakter, 24 digit pecahan). SI menggunakan 1000; IEC menggunakan 1024. Hasil bertanda ≈ dipotong setelah 24 angka desimal. Nilai negatif bersifat matematis, bukan ukuran berkas yang valid.",
      "Hanya berjalan di peramban. Data tidak pernah dikirim ke API atau disimpan dalam pengaturan, riwayat, maupun URL."
    ]
  },
  "css-units": {
    "introduction": "Bandingkan satuan panjang CSS menggunakan ukuran akar, elemen, dan viewport yang ditentukan secara eksplisit.",
    "steps": [
      "Masukkan nilai atau gunakan tombol contoh. Pilih format konversi dan konteks yang sesuai, jika ada.",
      "Periksa output dan tabel detail; gunakan Salin atau Unduh untuk mengekspor hasil yang dibuat."
    ],
    "exampleInput": "16 px; root font 16 px, element font 16 px, viewport 1440 × 900 px",
    "exampleResult": "16 px = 1 rem = 1 em; 16 px ≈ 1.111111 vw pada ukuran viewport ini.",
    "limitations": [
      "Masukkan panjang, asumsi ukuran font akar dan elemen, serta lebar/tinggi viewport, semuanya dalam px CSS. em didasarkan pada ukuran font elemen yang ditentukan. Pecahan dibulatkan hingga enam angka desimal; % dan kueri kontainer tidak dicakup.",
      "Hanya berjalan di peramban. Data tidak pernah dikirim ke API atau disimpan dalam pengaturan, riwayat, maupun URL."
    ]
  },
  "radix": {
    "introduction": "Konversi bilangan bulat bertanda secara akurat antara biner, oktal, desimal, heksadesimal, dan basis 36.",
    "steps": [
      "Masukkan nilai atau gunakan tombol sampel. Pilih format konversi dan konteks yang relevan, jika ada.",
      "Periksa hasil dan tabel detail; gunakan Salin atau Unduh untuk mengekspor hasil yang dibuat."
    ],
    "exampleInput": "9007199254740993 (base 10)",
    "exampleResult": "Basis 2: 100000000000000000000000000000000000000000000000000001; basis 8: 400000000000000001; basis 16: 20000000000001; basis 36: 2GOSA7PA2GX.",
    "limitations": [
      "Maksimal 4 KiB. Pilih basis input; digit tidak peka huruf besar/kecil. Hanya tanda opsional yang diizinkan: tidak ada prefiks, spasi, pemisah, pecahan, atau interpretasi lebar bit.",
      "Berjalan hanya di browser. Data tidak pernah dikirim ke API atau disimpan di pengaturan, riwayat, atau URL."
    ]
  },
  "unicode-normalize": {
    "introduction": "Bandingkan titik kode NFC, NFD, NFKC, dan NFKD tanpa mengubah sumber.",
    "steps": [
      "Masukkan nilai atau gunakan tombol contoh. Pilih format konversi dan konteks yang sesuai, jika ada.",
      "Periksa output dan tabel detail; gunakan Salin atau Unduh untuk mengekspor hasil yang dibuat."
    ],
    "exampleInput": "é (e plus U+0301 COMBINING ACUTE ACCENT)",
    "exampleResult": "NFC menghasilkan é (U+00E9); NFD mempertahankan U+0065 U+0301. Bentuk kompatibilitas dapat mengubah karakter lain.",
    "limitations": [
      "Maksimal 16 KiB teks UTF-8. Tabel menampilkan pratinjau maksimal 32 titik kode per bentuk. Normalisasi kompatibilitas dapat menghapus perbedaan; surrogate UTF-16 tanpa pasangan dipertahankan oleh JavaScript.",
      "Hanya berjalan di peramban. Data tidak pernah dikirim ke API atau disimpan dalam pengaturan, riwayat, maupun URL."
    ]
  },
  "slug": {
    "introduction": "Buat slug ASCII atau Unicode yang konsisten dari baris teks dengan akhiran untuk menghindari benturan.",
    "steps": [
      "Masukkan nilai atau gunakan tombol contoh. Pilih format konversi dan konteks yang sesuai, jika ada.",
      "Periksa output dan tabel detail; gunakan Salin atau Unduh untuk mengekspor hasil yang dibuat."
    ],
    "exampleInput": "Hello World\nHello World",
    "exampleResult": "hello-world dan hello-world-2. Benturan diselesaikan di antara semua baris tidak kosong yang diberikan.",
    "limitations": [
      "Maksimal 16 KiB, 100 baris tidak kosong. Menggunakan NFKD, lalu mengubah ke huruf kecil dan mengganti pemisah. Mode ASCII menghapus tanda gabungan, tetapi tidak mentransliterasi aksara Jepang, Tionghoa, atau lainnya. Slug berulang diberi akhiran -2 / _2.",
      "Hanya berjalan di peramban. Data tidak pernah dikirim ke API atau disimpan dalam pengaturan, riwayat, maupun URL."
    ]
  },
  "unicode-escape": {
    "introduction": "Enkode dan dekode titik kode U+ dan escape Unicode JavaScript tanpa mengevaluasi kode.",
    "steps": [
      "Masukkan nilai atau gunakan tombol contoh. Pilih format konversi dan konteks yang sesuai, jika ada.",
      "Periksa output dan tabel detail; gunakan Salin atau Unduh untuk mengekspor hasil yang dibuat."
    ],
    "exampleInput": "A😀",
    "exampleResult": "Dalam mode U+, pengodean menghasilkan U+0041 U+1F600; dekode ketat mengembalikan A😀.",
    "limitations": [
      "Maksimal 16 KiB. Dekode hanya menerima token U+XXXX atau token escape JS lengkap, bukan JavaScript sembarang. Surrogate UTF-16 tunggal, escape salah format, dan nilai di luar rentang menghasilkan kesalahan.",
      "Hanya berjalan di peramban. Data tidak pernah dikirim ke API atau disimpan dalam pengaturan, riwayat, maupun URL."
    ]
  },
  "ndjson": {
    "introduction": "Periksa baris JSONL, tipe data, kunci, dan kesalahan secara independen.",
    "steps": [
      "Tempelkan contoh sintetis atau masukkan file; sesuaikan opsi khusus alat jika tersedia.",
      "Periksa jumlah, pratinjau baris, peringatan, lalu salin atau unduh laporan yang dihasilkan secara eksplisit. Tidak ada permintaan API yang terjadi."
    ],
    "exampleInput": "{\"id\":1}\n{\"id\":2}\n{bad}",
    "exampleResult": "Inspektor NDJSON: Periksa baris JSONL, tipe data, kunci, dan kesalahan secara independen.",
    "limitations": [
      "Hingga 64 KiB / 2.000 baris. Baris yang tidak valid tetap dipertahankan dalam hitungan kesalahan.",
      "Input: 64 KiB (pemulihan JSON Pointer: 128 KiB), 2.000 baris/rekaman/node jika berlaku, 100 baris pratinjau, ekspor 128 KiB. Tidak ada penyimpanan atau pengiriman input."
    ]
  },
  "json-pointer": {
    "introduction": "Pertahankan array JSON dan container kosong menggunakan node RFC 6901 bertipe.",
    "steps": [
      "Tempelkan contoh sintetis atau masukkan file; sesuaikan opsi khusus alat jika tersedia.",
      "Periksa jumlah, pratinjau baris, peringatan, lalu salin atau unduh laporan yang dihasilkan secara eksplisit. Tidak ada permintaan API yang terjadi."
    ],
    "exampleInput": "{\"a/b\":[1,{}],\"~\":null}",
    "exampleResult": "Perataan (flatten) / pemulihan JSON Pointer: Pertahankan array JSON dan container kosong menggunakan node RFC 6901 bertipe.",
    "limitations": [
      "Node bertipe mempertahankan struktur: 64 KiB input flatten, 128 KiB input pemulihan, 2.000 node, kedalaman 64.",
      "Input: 64 KiB (pemulihan JSON Pointer: 128 KiB), 2.000 baris/rekaman/node jika berlaku, 100 baris pratinjau, ekspor 128 KiB. Tidak ada penyimpanan atau pengiriman input."
    ]
  },
  "csv-insert": {
    "introduction": "Buat pernyataan SQL INSERT yang di-escape secara lokal tanpa mengeksekusinya.",
    "steps": [
      "Tempelkan contoh sintetis atau masukkan file; sesuaikan opsi khusus alat jika tersedia.",
      "Periksa jumlah, pratinjau baris, peringatan, lalu salin atau unduh laporan yang dihasilkan secara eksplisit. Tidak ada permintaan API yang terjadi."
    ],
    "exampleInput": "id,value\n1,\"O'Reilly\"\n2,<NULL>",
    "exampleResult": "CSV ke SQL INSERT: Buat pernyataan SQL INSERT yang di-escape secara lokal tanpa mengeksekusinya.",
    "limitations": [
      "Hanya identifier ketat, header CSV wajib ada, input 64 KiB. Sel tetap berupa string kecuali cocok dengan token NULL.",
      "Input: 64 KiB (pemulihan JSON Pointer: 128 KiB), 2.000 baris/rekaman/node jika berlaku, 100 baris pratinjau, ekspor 128 KiB. Tidak ada penyimpanan atau pengiriman input."
    ]
  },
  "sqlite-plan": {
    "introduction": "Lihat node SCAN / SEARCH / TEMP B-TREE dari output EXPLAIN QUERY PLAN.",
    "steps": [
      "Tempelkan contoh sintetis atau masukkan file; sesuaikan opsi khusus alat jika tersedia.",
      "Periksa jumlah, pratinjau baris, peringatan, lalu salin atau unduh laporan yang dihasilkan secara eksplisit. Tidak ada permintaan API yang terjadi."
    ],
    "exampleInput": "2|0|0|SCAN orders\n4|2|0|SEARCH orders USING INDEX i_orders",
    "exampleResult": "Inspektor rencana kueri SQLite: Lihat node SCAN / SEARCH / TEMP B-TREE dari output EXPLAIN QUERY PLAN.",
    "limitations": [
      "Menerima baris pipe / TSV empat kolom atau array JSON. Tidak ada kueri SQL yang dieksekusi.",
      "Input: 64 KiB (pemulihan JSON Pointer: 128 KiB), 2.000 baris/rekaman/node jika berlaku, 100 baris pratinjau, ekspor 128 KiB. Tidak ada penyimpanan atau pengiriman input."
    ]
  },
  "jsonl-logs": {
    "introduction": "Agregasi level dan layanan, filter menurut ID permintaan, lalu lihat linimasa.",
    "steps": [
      "Tempelkan contoh sintetis atau masukkan file; sesuaikan opsi khusus alat jika tersedia.",
      "Periksa jumlah, pratinjau baris, peringatan, lalu salin atau unduh laporan yang dihasilkan secara eksplisit. Tidak ada permintaan API yang terjadi."
    ],
    "exampleInput": "{\"timestamp\":\"2024-02-01T00:00:00Z\",\"level\":\"info\",\"service\":\"web\",\"requestId\":\"abc\"}",
    "exampleResult": "Wawasan log JSONL terstruktur: Agregasi level dan layanan, filter menurut ID permintaan, lalu lihat linimasa.",
    "limitations": [
      "Menggunakan level/service, requestId/traceId berupa string atau angka, serta Unix ms bilangan bulat atau RFC 3339 berzona eksplisit (presisi milidetik). Baris/waktu yang tidak valid ikut dihitung.",
      "Input: 64 KiB (pemulihan JSON Pointer: 128 KiB), 2.000 baris/rekaman/node jika berlaku, 100 baris pratinjau, ekspor 128 KiB. Tidak ada penyimpanan atau pengiriman input."
    ]
  },
  "stack-trace": {
    "introduction": "Kelompokkan signature stack JavaScript, Python, Java, dan .NET.",
    "steps": [
      "Tempelkan contoh sintetis atau masukkan file; sesuaikan opsi khusus alat jika tersedia.",
      "Periksa jumlah, pratinjau baris, peringatan, lalu salin atau unduh laporan yang dihasilkan secara eksplisit. Tidak ada permintaan API yang terjadi."
    ],
    "exampleInput": "TypeError: sample\n at handle (/app/a.js:10:2)\n at run (/app/b.js:20:4)",
    "exampleResult": "Pengelompokan stack trace: Kelompokkan signature stack JavaScript, Python, Java, dan .NET.",
    "limitations": [
      "Heuristik: fingerprint bukan pengenal kriptografis; jalur dan pesan pengecualian dihilangkan dari ekspor.",
      "Input: 64 KiB (pemulihan JSON Pointer: 128 KiB), 2.000 baris/rekaman/node jika berlaku, 100 baris pratinjau, ekspor 128 KiB. Tidak ada penyimpanan atau pengiriman input."
    ]
  },
  "robots": {
    "introduction": "Bandingkan aturan Allow / Disallow terhadap jalur dan user agent simulasi.",
    "steps": [
      "Tempelkan contoh sintetis atau masukkan file; sesuaikan opsi khusus alat jika tersedia.",
      "Periksa jumlah, pratinjau baris, peringatan, lalu salin atau unduh laporan yang dihasilkan secara eksplisit. Tidak ada permintaan API yang terjadi."
    ],
    "exampleInput": "User-agent: *\nDisallow: /private/\nAllow: /private/public/",
    "exampleResult": "Penguji aturan robots.txt: Bandingkan aturan Allow / Disallow terhadap jalur dan user agent simulasi.",
    "limitations": [
      "Aproksimasi offline dari RFC 9309; tanpa pengambilan jaringan, eksekusi crawler, atau kanonikalisasi jalur terenkode.",
      "Input: 64 KiB (pemulihan JSON Pointer: 128 KiB), 2.000 baris/rekaman/node jika berlaku, 100 baris pratinjau, ekspor 128 KiB. Tidak ada penyimpanan atau pengiriman input."
    ]
  },
  "sitemap": {
    "introduction": "Hitung URL sitemap, duplikat, domain, dan entri yang salah format.",
    "steps": [
      "Tempelkan contoh sintetis atau masukkan file; sesuaikan opsi khusus alat jika tersedia.",
      "Periksa jumlah, pratinjau baris, peringatan, lalu salin atau unduh laporan yang dihasilkan secara eksplisit. Tidak ada permintaan API yang terjadi."
    ],
    "exampleInput": "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>",
    "exampleResult": "Inspektor sitemap.xml: Hitung URL sitemap, duplikat, domain, dan entri yang salah format.",
    "limitations": [
      "Mendukung namespace indeks sitemap / set URL; tanpa crawling, DTD, sumber daya eksternal, atau permintaan lintas situs.",
      "Input: 64 KiB (pemulihan JSON Pointer: 128 KiB), 2.000 baris/rekaman/node jika berlaku, 100 baris pratinjau, ekspor 128 KiB. Tidak ada penyimpanan atau pengiriman input."
    ]
  },
  "iso-duration": {
    "introduction": "Pisahkan bulan kalender dari detik tetap lalu tambahkan ke waktu UTC.",
    "steps": [
      "Tempelkan contoh sintetis atau masukkan file; sesuaikan opsi khusus alat jika tersedia.",
      "Periksa jumlah, pratinjau baris, peringatan, lalu salin atau unduh laporan yang dihasilkan secara eksplisit. Tidak ada permintaan API yang terjadi."
    ],
    "exampleInput": "P1M",
    "exampleResult": "Inspektor durasi ISO 8601: Pisahkan bulan kalender dari detik tetap lalu tambahkan ke waktu UTC.",
    "limitations": [
      "Tahun/bulan kalender bukan detik tetap. Aritmetika UTC, hingga 3 digit pecahan detik; tanpa DST lokal, detik kabisat, atau interval.",
      "Input: 64 KiB (pemulihan JSON Pointer: 128 KiB), 2.000 baris/rekaman/node jika berlaku, 100 baris pratinjau, ekspor 128 KiB. Tidak ada penyimpanan atau pengiriman input."
    ]
  },
  "pg-dsn": {
    "introduction": "Urai URL PostgreSQL dan DSN kata kunci dengan kata sandi disamarkan.",
    "steps": [
      "Tempelkan contoh sintetis atau masukkan file; sesuaikan opsi khusus alat jika tersedia.",
      "Periksa jumlah, pratinjau baris, peringatan, lalu salin atau unduh laporan yang dihasilkan secara eksplisit. Tidak ada permintaan API yang terjadi."
    ],
    "exampleInput": "postgresql://user:example@localhost:5432/app?sslmode=require",
    "exampleResult": "Inspektor string koneksi PostgreSQL: Urai URL PostgreSQL dan DSN kata kunci dengan kata sandi disamarkan.",
    "limitations": [
      "Tidak pernah melakukan koneksi. Bidang rahasia bernama dan opsi terkait disamarkan dalam laporan; nilai lain tetap terlihat. Tidak ada penyimpanan kredensial.",
      "Input: 64 KiB (pemulihan JSON Pointer: 128 KiB), 2.000 baris/rekaman/node jika berlaku, 100 baris pratinjau, ekspor 128 KiB. Tidak ada penyimpanan atau pengiriman input."
    ]
  },
  "csv": {
    "introduction": "Periksa tabel sebelum mengimpornya: temukan nilai yang hilang, tipe campuran, dan tajuk berulang tanpa menulis ulang sel. Profil kolom dan pratinjau baris membantu menemukan masalah kualitas data.",
    "steps": [
      "Tempel teks CSV atau TSV, atau buka berkas UTF-8. Pilih pemisah dan tentukan apakah baris pertama berisi tajuk.",
      "Tinjau jumlah baris dan kolom, sel kosong, serta tipe yang disimpulkan. Tekan Jalankan jika penerapan otomatis dinonaktifkan."
    ],
    "exampleResult": "Dengan pemisah koma dan tajuk diaktifkan, terdapat 3 baris data dan 2 kolom. Kolom score memiliki 1 sel kosong; nilai lainnya disimpulkan sebagai bilangan bulat.",
    "limitations": [
      "Maksimal 16 MiB, 100.000 rekaman, dan 256 kolom. Tipe disimpulkan; nilai sel tetap berupa teks. Pratinjau baris dan pelacakan nilai unik memiliki batas tampilan atau pelacakan."
    ],
    "exampleInput": "name,score\nAda,98\nLinus,\nGrace,99"
  },
  "logs": {
    "introduction": "Saring log besar menjadi baris yang relevan, periksa jumlah menurut tingkat, dan temukan pesan berulang. Ini membantu mengenali sinyal yang sering muncul saat menyelidiki insiden.",
    "steps": [
      "Tempel log atau buka berkas UTF-8. Jika perlu, masukkan ekspresi reguler seperti ERROR|WARN.",
      "Periksa jumlah kecocokan, tingkat, baris berulang, dan pratinjau. Aktifkan pencocokan tanpa membedakan huruf besar/kecil jika diperlukan."
    ],
    "exampleResult": "Filter ERROR|WARN cocok dengan 3 baris. ERROR database timeout muncul dua kali dengan teks identik, dan ada 1 baris WARN.",
    "limitations": [
      "Log dan filter secara gabungan mendukung hingga 16 MiB, dengan maksimal 100.000 baris log. Filter menggunakan sintaks regex Rust tanpa lookaround atau referensi balik. Deteksi tingkat bersifat heuristik dan pratinjau yang ditampilkan dibatasi."
    ],
    "exampleInput": "INFO server ready\nERROR database timeout\nWARN retrying\nERROR database timeout"
  },
  "sets": {
    "introduction": "Bandingkan daftar berbasis baris sebagai himpunan untuk mengambil item bersama, item yang hanya ada di satu daftar, atau gabungannya. Hasil tanpa duplikat mempertahankan urutan input.",
    "steps": [
      "Masukkan satu item per baris dalam daftar A dan B. Penanda A: dan B: pada contoh ini hanya memisahkan input; jangan tempel penandanya.",
      "Pilih irisan, gabungan, atau operasi selisih. Tinjau opsi untuk baris kosong, spasi di tepi, dan pembedaan huruf besar/kecil."
    ],
    "exampleResult": "Irisannya adalah Rust. Gabungannya adalah Vue, Rust, Go dalam urutan tersebut; Vue muncul sekali meskipun berulang di A.",
    "limitations": [
      "Kedua daftar secara gabungan mendukung hingga 16 MiB dan 100.000 baris. Setiap baris lengkap merupakan satu item. Mode abaikan huruf besar/kecil menggunakan huruf kecil Unicode, bukan pelipatan huruf menyeluruh. Pratinjau menampilkan 1.000 item pertama; salinan dan unduhan mencakup semua hasil."
    ],
    "exampleInput": "A:\nVue\nRust\nVue\n\nB:\nRust\nGo"
  },
  "cidr": {
    "introduction": "Hitung rentang jaringan IPv4 dan IPv6, mask, serta jumlah alamat secara tepat dari notasi CIDR. Anda juga dapat melihat apakah alamat yang diberikan memiliki bit host aktif.",
    "steps": [
      "Masukkan alamat IP dan panjang prefiks, seperti 192.0.2.130/26.",
      "Periksa alamat jaringan, alamat terakhir, mask, dan jumlah alamat. Rentang host IPv4 yang relevan juga ditampilkan."
    ],
    "exampleResult": "Jaringannya adalah 192.0.2.128/26, alamat terakhir 192.0.2.191, dan mask 255.255.255.192. Terdapat 64 alamat; rentang host IPv4 biasa adalah .129 hingga .190.",
    "limitations": [
      "Ini hanya perhitungan rentang: tanpa kueri DNS, permintaan jaringan, atau pemindaian. Broadcast IPv4 dan jumlah host yang dapat digunakan tidak diterapkan pada IPv6."
    ],
    "exampleInput": "192.0.2.130/26"
  },
  "unicode": {
    "introduction": "Periksa string yang tampak identik tetapi tidak cocok, atau temukan karakter tak terlihat dalam kode yang ditempel. Temuan menunjukkan titik kode dan posisi, disertai visualisasi berlabel untuk karakter tersembunyi.",
    "steps": [
      "Tempel teks asli. Jika perlu, sertakan spasi biasa dan pemisah baris dalam pemeriksaan.",
      "Tinjau titik kode, baris, kolom, kategori, dan visualisasi. Pastikan apakah setiap karakter memang disengaja sebelum menghapusnya."
    ],
    "exampleResult": "Ada 1 U+200B ZERO WIDTH SPACE di antara user dan Name. String tampak seperti userName, tetapi teks aslinya mengandung satu karakter tambahan.",
    "limitations": [
      "Maksimal 512 KiB dan 1.000 temuan yang ditampilkan. Alat ini mendiagnosis teks tanpa memperbaikinya secara otomatis. Karakter penghubung dan penanda arah bisa digunakan secara sengaja dalam bahasa atau emoji."
    ],
    "exampleInput": "user​Name"
  },
  "json-diff": {
    "introduction": "Bandingkan struktur dan nilai JSON dengan mengabaikan spasi dan urutan kunci objek. Nilai yang ditambahkan, dihapus, dan diubah diidentifikasi dengan jalur JSON Pointer.",
    "steps": [
      "Masukkan JSON sebelum dan sesudah pada kedua input. Penanda A: dan B: pada contoh memisahkan input dan bukan bagian dari JSON.",
      "Tinjau setiap jenis perubahan dan jalurnya. Struktur dan nilai yang identik dilaporkan sama meskipun pemformatannya berbeda."
    ],
    "exampleResult": "/count berubah dari 1 menjadi 2, dan /tag ditambahkan dengan nilai new. Pemindahan kunci active tidak menimbulkan perbedaan karena nilainya tidak berubah.",
    "limitations": [
      "Setiap input dibatasi hingga 512 KiB dan kedalaman 64. Urutan larik berpengaruh. Kunci duplikat dan angka yang kehilangan presisi ditolak; jika batas perubahan tercapai, hasil parsial ditampilkan dengan penanda."
    ],
    "exampleInput": "A:\n{\"count\":1,\"active\":true}\n\nB:\n{\"active\":true,\"count\":2,\"tag\":\"new\"}"
  },
  "json-format": {
    "introduction": "Validasi sintaks JSON dan buat indentasi yang mudah dibaca atau output ringkas. Alat ini mengubah pemformatan dengan mempertahankan kunci dan nilai.",
    "steps": [
      "Tempel JSON atau buka berkas UTF-8.",
      "Pilih indentasi 2, 4, atau 8 spasi, atau pilih Ringkas. Tinjau output yang diformat, lalu salin atau unduh."
    ],
    "exampleResult": "Dengan indentasi 2 spasi, name, scores, dan active ditampilkan dengan pemisah baris dan indentasi. Ringkas menghapus spasi yang tidak diperlukan dengan mempertahankan urutan larik dan nilai.",
    "limitations": [
      "Maksimal 512 KiB dan kedalaman 64. Kunci duplikat dan angka yang kehilangan presisi ditolak. Komentar JSONC dan koma di akhir tidak didukung."
    ],
    "exampleInput": "{\"name\":\"Ada\",\"scores\":[98,99],\"active\":true}"
  },
  "contrast": {
    "introduction": "Hitung rasio kontras latar depan/latar belakang dan bandingkan dengan ambang WCAG 2.x. Pratinjau membantu memeriksa pasangan warna yang dipilih.",
    "steps": [
      "Masukkan warna teks dan latar belakang sebagai nilai heksadesimal 3 atau 6 digit, seperti #000000. Contoh menggunakan teks hitam di atas putih.",
      "Tinjau rasio dan hasil untuk teks biasa, teks besar, dan komponen antarmuka. Ubah atau tukar warna untuk menghitung ulang."
    ],
    "exampleResult": "Hitam dan putih memiliki rasio kontras 21:1. Ini memenuhi ambang AA dan AAA untuk teks biasa maupun besar, serta ambang untuk komponen antarmuka.",
    "limitations": [
      "Hanya warna heksadesimal sRGB tanpa transparansi. Transparansi, latar belakang gambar, dan gradien tidak dimodelkan. Pemeriksaan ini saja tidak dapat menentukan kepatuhan aksesibilitas secara keseluruhan."
    ],
    "exampleInput": "#000000\n#FFFFFF"
  },
  "har": {
    "introduction": "Baca HAR yang diekspor dari DevTools peramban untuk memeriksa status HTTP, kelompok host dan tipe media, serta permintaan lambat. Alat ini menganalisis lalu lintas yang direkam secara lokal.",
    "steps": [
      "Tempel HAR JSON atau buka berkas HAR UTF-8. Contoh ini adalah data sintetis dengan satu permintaan.",
      "Tinjau jumlah permintaan, kesalahan HTTP, byte respons yang diketahui, dan durasi. Beralih antara pengelompokan menurut host dan tipe media."
    ],
    "exampleResult": "Satu permintaan ini dihitung sebagai kesalahan HTTP 503. Durasi yang direkam adalah 250 ms, dan ukuran respons yang diketahui adalah 120 byte: headersSize ditambah bodySize.",
    "limitations": [
      "Maksimal 16 MiB dan 100.000 entri. URL yang direkam tidak pernah diakses. Ukuran dan waktu yang tidak diketahui tetap tidak diketahui. Jumlah durasi permintaan bersamaan bukan waktu pemuatan halaman."
    ],
    "exampleInput": "{\"log\":{\"version\":\"1.2\",\"entries\":[{\"request\":{\"method\":\"GET\",\"url\":\"https://example.test/api\"},\"response\":{\"status\":503,\"headersSize\":100,\"bodySize\":20,\"content\":{\"mimeType\":\"application/json\"}},\"time\":250}]}}"
  },
  "env": {
    "introduction": "Bandingkan dua konfigurasi .env berdasarkan kunci untuk menemukan nilai yang berubah, kunci yang hilang, definisi duplikat, dan baris salah format. Nilai disembunyikan dalam tabel secara bawaan.",
    "steps": [
      "Masukkan .env A dan .env B. Penanda A: dan B: pada contoh memisahkan input dan tidak perlu disertakan.",
      "Tinjau kunci yang berbeda dan diagnosis. Jika perlu, tampilkan nilai atau sertakan kunci yang tidak berubah."
    ],
    "exampleResult": "LOG_LEVEL berubah dari debug menjadi info. OLD_FLAG hanya ada di A, dan CACHE hanya ada di B. APP_NAME tidak berubah dan tidak ditampilkan dalam tampilan perubahan bawaan.",
    "limitations": [
      "Setiap input mendukung hingga 256 KiB, 10.000 baris, dan 2.000 definisi. Tidak ada ekspansi variabel atau perintah yang dijalankan; definisi valid terakhir yang digunakan. Implementasi dotenv lain mungkin berbeda. Salinan dan unduhan menyertakan nilai tersembunyi."
    ],
    "exampleInput": "A:\nAPP_NAME=demo\nLOG_LEVEL=debug\nOLD_FLAG=true\n\nB:\nAPP_NAME=demo\nLOG_LEVEL=info\nCACHE=true"
  },
  "url": {
    "introduction": "Periksa skema, host, jalur, dan fragmen URL, lalu edit entri kueri satu per satu. Editor mempertahankan kunci duplikat dan urutan entri sambil menampilkan URL hasilnya.",
    "steps": [
      "Masukkan URL absolut dengan skema dan host. Alat tidak membuka situs tujuan.",
      "Tinjau komponen, lalu edit, tambahkan, atau hapus kunci dan nilai kueri. Salin URL hasilnya saat siap."
    ],
    "exampleResult": "Host adalah example.test, jalur adalah /search, dan fragmen adalah results. tag memiliki dua entri, vue dan rust; q menjadi hello world karena + didekode sebagai spasi.",
    "limitations": [
      "Maksimal 16 KiB dan 200 entri kueri. Pengurai URL standar dapat menormalkan alamat. Pengeditan kueri mengodekan spasi sebagai + dan tanda plus literal sebagai %2B, serta mengabaikan segmen & kosong. Tidak ada permintaan yang dikirim ke URL."
    ],
    "exampleInput": "https://example.test/search?tag=vue&tag=rust&q=hello+world#results"
  },
  "shortcuts": {
    "introduction": "Cari pintasan aplikasi bawaan yang terdokumentasi dalam kamus lokal menggunakan kombinasi atau urutan tombol. Filter menurut sistem operasi, aplikasi, dan tindakan, lalu periksa konteks dan sumber setiap pintasan.",
    "steps": [
      "Ketik pintasan dalam input manual, atau fokuskan kolom perekam dan tekan pintasannya. Pisahkan kombinasi berurutan dengan then; maksimal 4 kombinasi didukung.",
      "Pilih sistem operasi dan aplikasi, lalu pencocokan persis atau pencarian urutan di dalam pintasan. Tinjau tindakan, kondisi fokus, cakupan dokumentasi, dan sumber untuk setiap hasil."
    ],
    "exampleResult": "Dengan Windows, Visual Studio Code, dan pencocokan persis dipilih, ini menemukan pintasan dua kombinasi untuk menambahkan komentar baris di editor. Tekan Ctrl+K diikuti Ctrl+C; K dan C tidak ditekan bersamaan.",
    "limitations": [
      "Alat ini tidak mendeteksi aplikasi atau proses berjalan yang menggunakan suatu tombol. Tidak adanya hasil kamus tidak membuktikan bahwa pintasan tidak digunakan atau bebas konflik. Pengaturan kustom, versi, fokus, dan tata letak papan tombol dapat mengubah perilakunya.",
      "Tombol hanya direkam saat kolom khusus memiliki fokus. Tab memindahkan fokus dan Escape meninggalkan perekaman. Masukkan tombol yang dicadangkan sistem operasi atau peramban secara manual. Ctrl dan Command merupakan tombol pengubah yang berbeda."
    ],
    "exampleInput": "Ctrl+K then Ctrl+C"
  },
  "explain": {
    "introduction": "Baca output PostgreSQL EXPLAIN FORMAT JSON untuk memeriksa simpul rencana, perkiraan dibandingkan baris aktual, dan waktu yang direkam. Tidak ada SQL yang dijalankan dan tidak ada koneksi basis data yang dibuat.",
    "steps": [
      "Tempel EXPLAIN JSON yang sudah ada. Baris aktual dan waktu tersedia jika output asli mencakup data ANALYZE.",
      "Periksa daftar simpul, dengan filter menurut tipe simpul atau nama relasi jika diperlukan. Bandingkan perkiraan dengan baris aktual."
    ],
    "exampleResult": "Ada satu simpul Seq Scan untuk users. Perkiraannya 1.000 baris, sementara yang direkam adalah 10 baris aktual per perulangan, dengan rasio aktual/perkiraan 0.01. Waktu eksekusi yang direkam adalah 0.3 ms.",
    "limitations": [
      "Maksimal 512 KiB, kedalaman 64, 20 pernyataan, dan 1.000 simpul. Actual Rows dan waktu simpul merupakan rata-rata per perulangan. Waktu simpul induk mencakup anaknya, sehingga waktu antarsimpul tidak pernah dijumlahkan."
    ],
    "exampleInput": "[{\"Plan\":{\"Node Type\":\"Seq Scan\",\"Relation Name\":\"users\",\"Plan Rows\":1000,\"Actual Rows\":10,\"Actual Loops\":1,\"Actual Total Time\":0.2},\"Execution Time\":0.3}]"
  },
  "html-accessibility": {
    "introduction": "Periksa fragmen atau dokumen HTML untuk mendeteksi sejumlah kecil masalah aksesibilitas umum. Markup diurai dalam templat terpisah; skrip tidak dijalankan dan input tidak dimasukkan ke dalam halaman.",
    "steps": [
      "Tempelkan fragmen atau dokumen HTML, atau muat sampel. Input besar akan menunggu sebentar sebelum analisis otomatis; Anda dapat menerapkan atau membatalkan pemindaian.",
      "Tinjau jumlah aturan, setiap lokasi elemen atau ID, serta contoh markup yang direkomendasikan. Perbarui sumber dan pindai ulang.",
      "Gunakan temuan sebagai daftar periksa tinjauan. Verifikasi halaman akhir dengan teknologi bantu dan proses aksesibilitas yang lengkap."
    ],
    "exampleInput": "<main>\n  <h1>Profile</h1>\n  <h3>Contact</h3>\n  <img src=\"/portrait.png\">\n  <label for=\"email\">Email</label><input id=\"email\">\n  <button></button>\n</main>",
    "exampleResult": "Pemindaian menandai level h2 yang terlewat, gambar tanpa atribut alt, dan tombol tanpa nama. Label Email yang terhubung secara eksplisit diterima.",
    "limitations": [
      "Ini adalah heuristik statis, bukan hasil kesesuaian WCAG. Alat ini hanya memeriksa pola HTML terbatas dan tidak menghitung nama aksesibel browser, visibilitas terhitung, CSS eksternal, pseudo-element, atau konten yang dihasilkan.",
      "Input dibatasi hingga 64 KiB; maksimal 10.000 elemen dipindai dan 500 baris temuan dikembalikan. Hasil yang terpotong ditandai tidak lengkap. Input tetap berada di memori dan tidak dikirim, disimpan, dieksekusi, atau ditempatkan di URL."
    ]
  },
  "pkce": {
    "introduction": "Buat pasangan verifier/challenge S256 dan state opsional, atau periksa verifier yang sudah ada secara lokal.",
    "steps": [
      "Pilih Buat (Generate), atur panjang verifier dan secara opsional panjang state, lalu buat pasangan baru. Salin setiap field secara terpisah bila diperlukan.",
      "Untuk memeriksa verifier yang sudah ada, pilih operasi tersebut dan tempel nilainya, atau muat contoh uji RFC publik. Challenge S256 langsung diperbarui."
    ],
    "exampleInput": "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk",
    "exampleResult": "code_challenge: E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM; code_challenge_method: S256",
    "limitations": [
      "Hanya S256. Verifier: 43–128 karakter ASCII unreserved; string yang dihasilkan menggunakan alfabet base64url. State: dihilangkan atau 16–128 karakter (kebijakan alat ini). Satu pasangan per tindakan; hashing maksimal 128 byte, batas waktu lima detik.",
      "Pembuatan menggunakan Web Crypto dalam konteks aman (secure context). Batal membuang hasilnya; proses digest bawaan yang mendasarinya tidak dapat diinterupsi. Suntingan, hapus, navigasi, dan muat ulang membuang nilai. Tidak ada permintaan OAuth atau ekspor otomatis; tidak ada input di URL, penyimpanan, atau permintaan jaringan.",
      "Jaga kerahasiaan verifier dan buat pasangan baru untuk setiap permintaan. Klien OAuth Anda harus mengikat dan membandingkan state yang dikembalikan. Alat ini tidak melakukan otorisasi.",
      "Contoh RFC adalah data uji publik. Jangan pernah menggunakannya sebagai rahasia (secret)."
    ]
  }
} satisfies Record<ToolId, ToolGuide>;
