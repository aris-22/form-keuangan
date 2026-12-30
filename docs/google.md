# Menyambungkan Google

Bagian ini opsional. Tanpa Google, aplikasi tetap membuat PDF dan Excel.

Sambungan memakai Google Apps Script yang berjalan di akun Google Anda sendiri. Tidak ada server lain di antaranya. Pilih akun yang memang boleh menyimpan dokumen kantor.

| Layanan | Kegunaan |
| --- | --- |
| Drive | Menyimpan PDF per jenis, klien, dan bulan, serta cadangan harian |
| Sheets | Register dokumen, daftar proyek, dan daftar tim |
| Gmail | Membuat **draf** email ke finance. Skrip tidak pernah mengirim |
| Calendar | Pengingat 2 hari sebelum batas pengajuan lembur |
| Forms | Formulir lembur untuk tim |

## Memasang, sekitar 10 menit di komputer

1. Buat Google Sheet kosong di https://sheets.new dan beri nama, misalnya **Register Form Keuangan**.
2. Di Sheet itu, buka **Ekstensi > Apps Script**.
3. Hapus isi editor. Di aplikasi, buka **Pengaturan > Sambungkan Google > Salin kode Apps Script**, lalu tempel ke editor. Kodenya juga ada di [`apps-script/Code.gs`](../apps-script/Code.gs).

   ![Sambungkan Google](gambar/21-sambungkan.jpg)

4. Klik ikon **Simpan**. Di baris atas pilih fungsi **setup**, lalu klik **Jalankan**.
5. Google meminta izin. Pilih akun Anda. Bila muncul "Google belum memverifikasi aplikasi ini", klik **Lanjutan**, lalu buka proyeknya. Peringatan itu muncul karena skrip ini milik Anda sendiri dan tidak diterbitkan.
6. Kembali ke Sheet. Lembar **Mulai** kini berisi kunci, folder Drive, dan tautan Google Form.
7. Di Apps Script, klik **Terapkan > Deployment baru**. Pilih jenis **Aplikasi web**, lalu atur:
   - Jalankan sebagai: **Saya**
   - Yang memiliki akses: **Siapa saja**
8. Klik **Terapkan** dan salin alamat yang berakhiran `/exec`.
9. Di aplikasi, tempel alamat dan kunci, lalu klik **Coba sambungan**.

   ![Google tersambung](gambar/22-tersambung.jpg)

"Siapa saja" diperlukan supaya aplikasi bisa memanggil skrip. Setiap permintaan tetap wajib membawa kunci yang benar. **Perlakukan kunci seperti kata sandi:** jangan membagikannya, dan jangan membagikan Google Sheet yang memuat lembar Mulai. Setelah menempelkan kunci di semua perangkat, lembar Mulai boleh dihapus.

## Menambah kolom unggah foto di Google Form

Google tidak mengizinkan skrip membuat pertanyaan unggah file, jadi langkah ini manual dan cukup sekali.

1. Buka tautan **Ubah Google Form** di lembar Mulai.
2. Tambah pertanyaan jenis **Upload file** dengan judul persis `Foto bukti`. Aktifkan **Hanya izinkan jenis file tertentu > Gambar**, lalu atur **Jumlah maksimum file** ke **5** atau **10**. Bawaannya hanya 1. Semua foto yang dikirim masuk ke draf dengan tanggal lembur yang diisi di formulir.
3. Tambah satu lagi dengan judul persis `Foto paraf`. Maksimal satu file, jenis gambar.

Anggota tim perlu masuk ke akun Google untuk mengunggah file. Bagikan formulirnya dari aplikasi: **Lembur masuk > Google Form untuk tim**.

Pilihan nama dan proyek di formulir mengikuti aplikasi setiap kali sinkron.

## Yang terjadi saat sinkron

Sinkron berjalan saat aplikasi dibuka dan saat tombol **Sinkronkan** ditekan.

- Proyek dan tim digabung. Bila isinya berbeda, isi di Sheets yang dipakai, kecuali baris yang baru saja Anda ubah di aplikasi.
- Yang dihapus di aplikasi ikut dihapus di Sheets. Menghapus baris hanya di Sheets tidak cukup, karena aplikasi menambahkannya lagi.
- Kiriman Google Form 45 hari terakhir yang belum diproses masuk ke Lembur masuk.
- Cadangan harian per perangkat disimpan di `Pengajuan/Cadangan aplikasi`, untuk 14 hari terakhir. Isinya termasuk paraf dan tanda tangan, tetapi tidak termasuk foto bukti.

Saat offline, tombol Simpan ke Drive memasukkan dokumen ke antrean. Antrean terkirim begitu internet kembali dan aplikasi terbuka.

## Memperbarui kode skrip

1. Tempel kode baru di editor Apps Script, lalu simpan.
2. Klik **Terapkan > Kelola deployment**, ikon pensil, pilih **Versi baru**, lalu **Terapkan**. Alamatnya tidak berubah.

## Mengganti kunci atau memutus

- **Kunci bocor:** jalankan fungsi `gantiKunci` di Apps Script, lalu isi kunci baru di aplikasi.
- **Memutus:** Pengaturan > Ganti sambungan > Putuskan sambungan. Untuk mematikan sepenuhnya, arsipkan deployment di Apps Script.

## Bila gagal

| Pesan | Penyebab |
| --- | --- |
| Kunci tidak cocok | Kunci salah salin, atau baru saja diganti |
| Jawaban Google tidak terbaca | Akses deployment bukan "Siapa saja", atau izin di langkah 5 belum diberikan |
| Alamat web app harus berakhiran /exec | Yang disalin alamat editor atau alamat `/dev` |
| Akses "Siapa saja" tidak muncul | Admin Google Workspace membatasinya. Tanyakan ke admin, atau pakai akun lain yang diizinkan kantor |
