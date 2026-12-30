# Hasil pengujian

Versi 1.1.0, diuji 30 Desember 2026.

| Peramban | Lolos | Dijalankan di |
| --- | --- | --- |
| Chrome (Chromium) | 136 dari 136 | Komputer pengembang dan GitHub Actions |
| Mesin Safari (WebKit) | 112 dari 112 | GitHub Actions |

Uji WebKit lebih sedikit karena perbandingan dengan cetakan generator lama dan uji offline hanya bisa dijalankan di Chrome. Semua nama dan proyek dalam pengujian adalah karangan.

## Format dokumen

Reimbursement, Petty Cash, Report, dan Barang dicetak dari generator lama dan dari aplikasi ini dengan isi yang sama. Setiap kata lalu dibandingkan letaknya.

| Dokumen | Isi teks | Halaman | Geser terbesar, Chrome | Geser terbesar, Safari* |
| --- | --- | --- | --- | --- |
| Reimbursement | Sama | 5 | 0,60 pt (0,21 mm) | 1,41 pt (0,50 mm) |
| Petty Cash | Sama | 1 | 0,72 pt (0,25 mm) | 1,11 pt (0,39 mm) |
| Report Petty Cash | Sama | 3 | 0,66 pt (0,23 mm) | 0,82 pt (0,29 mm) |
| Barang | Sama | 1 | 0,56 pt (0,20 mm) | 0,84 pt (0,30 mm) |

\* Safari dibandingkan dengan PDF aplikasi ini di Chrome.

**Pembayaran dan Tunjangan** tidak punya padanan di generator lama. Ukurannya diambil dari PDF sampel kantor, lalu hasilnya dibandingkan dengan sampel **secara visual**. Yang diuji otomatis: ukuran kertas, jumlah halaman, penanda tangan, penulisan jam, catatan di bawah tabel, cara menghitung total, dan letak kata yang sama antara Chrome dan Safari (selisih terbesar 1,15 pt).

Mode gelap terbukti tidak mengubah warna, ukuran huruf, maupun ukuran kotak di kertas.

## Fungsi

Diuji di tiga ukuran layar: HP (390 px), tablet (820 px), dan komputer (1360 px).

| Bagian | Yang diuji |
| --- | --- |
| Dokumen | Membuat keenam jenis, mengisi, melihat kertas, mengunduh PDF |
| Mengubah | Lewat isian, langsung di kertas, urungkan |
| Foto | Unggah banyak, atur tanggal, tukar urutan, putar, potong, ukuran semua dan per foto, tetap muat di halaman |
| Paraf | Gambar, foto dengan latar dibuat transparan, simpan, geser di kertas |
| Pengelolaan | Status, salin, hapus, urungkan hapus, cari, tambah proyek dan tim |
| Data | Tetap ada setelah ditutup, cadangan dan pemulihan, pindahan dari generator lama, berkas salah ditolak |
| Impor struk | Hasil bacaan masuk ke Reimbursement beserta fotonya |
| Excel | Lima jenis dokumen terbuka dan isinya lengkap |
| Offline | Membuka aplikasi dan membuat PDF tanpa internet, memasang versi baru tanpa kehilangan data |

## Google

`apps-script/Code.gs` dijalankan apa adanya di atas Drive, Sheets, Gmail, Calendar, dan Forms **tiruan**. Yang lolos: penolakan kunci salah, folder dan nama file, register tanpa baris ganda, draf email dengan lampiran, antrean saat internet putus, kiriman form menjadi draf beserta foto dan paraf, pengingat, serta pemulihan di perangkat kedua.

## Belum diuji

- **Akun Google sungguhan.** Uji pertama terjadi saat Anda memasangnya. Coba dengan satu dokumen dulu.
- **iPhone sungguhan.** Mesin Safari sudah diuji di server, tetapi memasang ke layar utama, kamera, dan menu Bagikan belum dicoba di perangkat asli.
- **Microsoft Excel.** Berkas Excel diperiksa dengan LibreOffice. Judul Reimbursement di sana terpotong karena kolomnya sempit, sama seperti keluaran generator lama.
- **Ketepatan pembaca struk.** Pembacanya sama dengan generator lama. Yang diuji hanya pemindahan hasilnya ke dokumen.
- **Huruf asli Windows di PDF.** Fitur ini hanya ada di Chrome dan Edge Windows.

## Menjalankan ulang

```bash
pip install playwright pillow openpyxl
python3 tests/uji.py
PERAMBAN=webkit python3 tests/uji.py
```

Uji juga berjalan otomatis di setiap pull request.
