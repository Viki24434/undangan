# Deploy Ciptala ke Hostinger

Untuk perubahan JavaScript, CSS, atau PHP frontend, jalankan `npm run build:hostinger:code`. Hasilnya `undangan-hostinger-code.zip`. Paket ini memuat semua chunk hasil build, termasuk halaman yang dimuat belakangan, dan menggunakan kembali gambar, audio, serta file unduhan yang sudah ada di Hostinger.

Untuk rilis yang menambah atau mengubah gambar, audio, atau file unduhan, jalankan `npm run build:hostinger` dan gunakan `undangan-hostinger.zip`. Ini termasuk rilis pertama yang memasang koleksi musik baru.

1. Unggah ZIP ke folder domain, satu tingkat di atas `public_html`. Unggah [skrip aktivasi](../scripts/activate-hostinger.sh) ke folder yang sama.
2. Buka Terminal Hostinger atau SSH dan jalankan perintah berikut setelah upload selesai.

```bash
cd ~/domains/ciptala.com
bash activate-hostinger.sh public_html undangan-hostinger-code.zip
```

Untuk rilis lengkap, ganti nama ZIP di perintah tersebut dengan `undangan-hostinger.zip`. Skrip mengecek hasil ekstraksi dan file JavaScript serta CSS yang dirujuk halaman. `index.html` dipasang terakhir, setelah file lain tersedia. Chunk lama tetap bisa dimuat oleh tab yang masih terbuka. Untuk alur ini, gunakan ZIP sebagai pengganti perintah sinkronisasi folder `dist` pada VS Code.

[Panduan terminal Hostinger](https://www.hostinger.com/support/how-to-use-the-terminal-in-hostinger-file-manager/)
