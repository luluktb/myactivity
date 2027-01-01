# MyActivity

Aplikasi untuk merencanakan dan melacak kegiatan serta keuangan harian. Bisa dipasang di HP, dipakai **tanpa internet**, diekspor ke Excel/CSV, dan dicadangkan ke Google Drive.

## Tangkapan layar

| Catatan | Analisis | Anggaran |
|:---:|:---:|:---:|
| <img src="screenshots/catatan.png" width="240" alt="Tab Catatan"> | <img src="screenshots/analisis.png" width="240" alt="Tab Analisis"> | <img src="screenshots/anggaran.png" width="240" alt="Tab Anggaran"> |

| Ringkasan dana & anggaran | Kategori | Tambah kegiatan |
|:---:|:---:|:---:|
| <img src="screenshots/ringkasan.png" width="240" alt="Ringkasan dana dan anggaran"> | <img src="screenshots/kategori.png" width="240" alt="Tab Kategori"> | <img src="screenshots/tambah.png" width="240" alt="Formulir tambah kegiatan"> |

*Data pada gambar hanya contoh.*

## Kalender pembayaran, analisis keuangan, dan fokus

| Kalender pembayaran | Fokus lebih dari 1 |
|:---:|:---:|
| <img src="screenshots/kalender-pembayaran.png" width="240" alt="Kalender pembayaran"> | <img src="screenshots/highlight.png" width="240" alt="Fokus lebih dari 1"> |

| Analisis keuangan | Cash, QRIS, online shop |
|:---:|:---:|
| <img src="screenshots/keuangan.png" width="240" alt="Analisis keuangan"> | <img src="screenshots/keuangan-cara-bayar.png" width="240" alt="Cash, QRIS, online shop"> |

- **Kalender pembayaran**: 💰 jadwal bayar dan 💵 uang masuk. Pencet tanggal untuk melihat rincian atau menambah pembayaran.
- **Analisis keuangan**: pilih Pengeluaran, Pemasukan, atau Semua. Di pilihan Semua, transaksi dikelompokkan menurut cara bayar dan bisa dibuka rinciannya.
- **Fokus / highlight**: bisa memilih lebih dari satu kategori. Semuanya muncul di tab Fokus, tinggal dipindah lewat tombol di bagian atas.

## Cara memasang

### Android (APK)

1. Buka folder Google Drive: **[Unduh MyActivity](https://drive.google.com/drive/folders/1ZH0Og4fJyUHdDW_rxKxzHubfzY3biCPy?usp=sharing)**
2. Unduh file `MyActivity.apk`, lalu buka.
3. Jika diminta, izinkan **Instal dari sumber ini**.
4. Untuk memperbarui, pasang APK baru di atas yang lama. Jangan hapus aplikasinya dulu agar data tidak hilang.

Membutuhkan Android 8.0 atau lebih baru.

### Lewat browser (PWA)

1. Buka <https://luluktb.github.io/myactivity/> di Chrome.
2. Pilih menu **⋮ → Instal aplikasi** atau **Tambahkan ke layar utama**.

## Cara pakai

### Catatan
- **Rutinitas harian** (Sholat, Makan, Tidur, Mandi) muncul otomatis. Centang jika sudah dilakukan.
- Tombol **+** menambah kegiatan. Isi dua dari tiga: mulai, selesai, durasi. Detail, uang, teman, dan tempat bisa ditambahkan.
- Hari dimulai pukul 03.00.
- **↶ ↷** membatalkan atau mengulangi perubahan.
- **≡▾** memilih periode (lihat [Filter periode](#filter-periode)).

### Analisis
- Pilih semua aktivitas atau kategori tertentu.
- **Rekam jejak**: pencet untuk melihat durasi, jumlah, dan detail tiap kegiatan.
- **Waktuku habis buat apa?**: pembagian waktu per aktivitas.
- **Kalender rutinitas** dan **Produktivitas**: warna dan poin menunjukkan capaian harian.
- **Analisis keuangan**: pemasukan dan pengeluaran menurut Cash, QRIS, dan online shop.

### Anggaran
- **Sumber dana**: catat uang yang akan masuk, sekali atau berulang.
- **ATUR**: tentukan periode, akun pembayaran, dan tanggal bayar. Tersedia juga cicilan jangka panjang.
- **Kalender pembayaran**: pengingat jadwal bayar. Pencet tanggal untuk melihat rincian.
- **Ringkasan dana & anggaran**: diagram per kategori, per akun, dan sumber dana.

### Kategori
- **Kategori Aktivitas**: Rutinitas, Agenda, dan Pembayaran, lengkap dengan sub-kegiatan.
- **Kategori Akun**: Cash, QRIS, online shop, kartu, tabungan, asuransi, dan investasi.
- Kategori yang terhapus bisa dikembalikan lewat **Baru dihapus**.

### Menu ☰ (kiri atas)

| Menu utama | Preferensi tampilan | Aturan rutin |
|:---:|:---:|:---:|
| <img src="screenshots/menu.png" width="240" alt="Menu utama"> | <img src="screenshots/preferensi.png" width="240" alt="Preferensi tampilan"> | <img src="screenshots/aturan.png" width="240" alt="Aturan rutin"> |

| Fokus / highlight | Bahasa | Ekspor laporan |
|:---:|:---:|:---:|
| <img src="screenshots/fokus.png" width="240" alt="Fokus / highlight"> | <img src="screenshots/bahasa.png" width="240" alt="Bahasa"> | <img src="screenshots/ekspor.png" width="240" alt="Ekspor laporan"> |

- **Preferensi**: tampilan rutinitas harian dan agenda (daftar atau per jam), serta warna ikon (sederhana atau berwarna).
- **Aturan rutin**: kegiatan yang muncul otomatis pada jam dan hari tertentu.
- **Fokus / highlight**: kategori yang dipilih mendapat tab sendiri di bagian bawah.
- **Bahasa**: Indonesia atau English.
- **Ekspor laporan**: Excel atau CSV, untuk semua data atau periode yang sedang dilihat.
- **Cadangkan & pulihkan**: unduh file cadangan, simpan di Google Drive, lalu pulihkan kapan saja.
- **Hapus & reset**, **Bantuan**, dan **Tentang**.

| Cadangkan & pulihkan | Filter periode |
|:---:|:---:|
| <img src="screenshots/cadangan.png" width="240" alt="Cadangkan & pulihkan"> | <img src="screenshots/periode.png" width="240" alt="Filter periode"> |

### Filter periode

Tombol **≡▾** di kanan atas memilih periode: harian, 7 hari terakhir, mingguan, bulanan, 3 bulan, 6 bulan, tahunan, atau rentang tanggal. Total di bagian atas juga bisa ditampilkan atau disembunyikan.

## Data dan privasi

Data disimpan di perangkat Anda sendiri dan tidak disinkronkan otomatis. APK dan versi browser menyimpan data secara terpisah, jadi pindahkan lewat fitur cadangan. Buat cadangan secara berkala, karena menghapus aplikasi atau data browser akan menghilangkan catatan.

## Kredit

MyActivity meniru tampilan dan ide dari [MyMoney — Track Expense & Budget](https://play.google.com/store/search?q=MyMoney%20Track%20Expense%20Budget&c=apps) karya Ananta Raha (belum izin). MyActivity bukan aplikasi resmi MyMoney dan tidak berafiliasi dengan pembuatnya.

Dikembangkan oleh Luluk Taufiqul Baroroh untuk keperluan pribadi.
