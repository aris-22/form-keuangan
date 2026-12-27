# Form Keuangan

Aplikasi web (PWA) untuk membuat dokumen keuangan PT FAN Integrasi Teknologi sesuai format kantor: Reimbursement, Petty Cash, Report Petty Cash, Pengajuan Barang, Pengajuan Pembayaran, dan Pengajuan Tunjangan.

**Buka aplikasi:** https://aris-22.github.io/form-keuangan/

![Beranda](docs/gambar/02-beranda.jpg)

## Dokumentasi

- [Panduan pemakaian](docs/panduan.md)
- [Menyambungkan Google](docs/google.md): Drive, Sheets, Gmail, Calendar, dan Forms
- [Hasil pengujian](docs/pengujian.md)
- [Memindahkan ke repo tanpa riwayat lama](docs/repo-baru.md)

## Data

Isi dokumen, foto, dan tanda tangan tersimpan di browser perangkat masing-masing, bukan di repo ini. Data baru keluar dari perangkat bila Anda mengunduh cadangan atau menyambungkan Google. Semua nama dan proyek di gambar dokumentasi adalah karangan.

## Untuk pengembang

Tidak ada langkah build. GitHub Pages menyajikan branch `main` apa adanya.

| Berkas | Isi |
| --- | --- |
| `js/mesin-lama.js` | Template Reimbursement, Petty Cash, Report, Barang, dan pembuat Excel dari generator lama. **Jangan diubah**, karena formatnya kebijakan kantor |
| `js/mesin.js` | Template Pembayaran dan Tunjangan, serta pembagian halaman |
| `js/pdf.js` | Pembuat PDF |
| `js/data.js` | Penyimpanan, isian awal dokumen, nama file, pemeriksaan, cadangan |
| `js/editor.js`, `js/layar.js`, `js/app.js` | Tampilan dan tindakan |
| `js/google.js`, `apps-script/Code.gs` | Sambungan ke Google |
| `klasik.html` | Generator lama, juga dipakai sebagai pembaca struk |

**Setiap perubahan:** naikkan `VERSI` di `sw.js` dan `js/data.js` (harus sama). Berkas baru perlu ditambahkan ke daftar `BERKAS` di `sw.js`. Tanpa itu perangkat yang sudah memasang aplikasi tidak menerima perubahan.

**Uji:** `python3 tests/uji.py`. Tangkapan layar dibuat ulang dengan `python3 tests/tangkap.py`.
