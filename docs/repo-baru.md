# Memindahkan ke repo tanpa riwayat lama

Versi sekarang tidak memuat data tim dan proyek. Riwayat Git sebelumnya **masih memuatnya** dan bisa dibaca siapa saja selama repo ini publik. Cara paling bersih adalah repo baru yang riwayatnya dimulai dari versi sekarang.

## Langkah

Jalankan di komputer yang memiliki Git.

```bash
git clone --depth 1 https://github.com/aris-22/form-keuangan.git form-baru
cd form-baru
rm -rf .git
git init -b main
git add .
git commit -m "Form Keuangan 1.0.0"
```

1. Di GitHub, ganti nama repo lama lewat **Settings > General > Repository name**, misalnya `form-keuangan-lama`.
2. Jadikan repo lama privat lewat **Settings > General > Danger Zone > Change visibility**.
3. Buat repo publik baru bernama `form-keuangan`, tanpa README.
4. Kirim isinya:

   ```bash
   git remote add origin https://github.com/aris-22/form-keuangan.git
   git push -u origin main
   ```

5. Di repo baru, buka **Settings > Pages**, lalu pilih branch `main` dan folder `/ (root)`.

Alamat aplikasi tetap sama, jadi data di perangkat tidak hilang dan aplikasi yang sudah dipasang tetap berjalan. Selama perpindahan, alamatnya mati beberapa menit.

Pastikan repo baru sudah berjalan sebelum menghapus yang lama. Penghapusan repo tidak bisa dibatalkan dengan mudah. Salinan yang mungkin sudah diambil orang lain atau tersimpan di mesin pencari tidak ikut terhapus.
