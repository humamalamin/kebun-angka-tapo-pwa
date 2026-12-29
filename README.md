# Kebun Angka Tapo (PWA)

Isi:
- Petak **Angka**: dua belas permainan Singapore Math: hitung buah, lihat cepat, pasangan angka, mana lebih banyak, lanjutkan pola, cerita Tapo, kereta angka, timbangan Tapo, ukur panjang, bagi rata, penuhkan sepuluh, belasan.
- Petak **Pikir dan Rasa**: Langkah Tapo (menyusun panah, dasar koding) dan Kelompokkan (memilah warna, bentuk, ukuran).
- **Rak Tapo**: batang merah-biru, angka ampelas, kotak gelendong, kartu dan koin, manik emas, laci bentuk, tangram, silinder, tablet warna, kotak bunyi, lonceng nada, huruf ampelas (a–z), kotak suku kata, huruf geser, kartu tiga bagian. Isinya bisa dipilih di halaman "Untuk orang tua".

Berkas statis, tanpa proses build. Unggah seluruh isi folder ini ke hosting, di root domain, subdomain, atau subfolder.

## Syarat hosting
- Wajib HTTPS. Tanpa HTTPS, mode offline dan pemasangan tidak aktif (kecuali di localhost).
- `sw.js` dan `index.html` sebaiknya dikirim dengan `Cache-Control: no-cache`.
- `manifest.webmanifest` dikirim sebagai `application/manifest+json`.

Contoh nginx:

    server {
        server_name tapo.contoh.com;
        root /var/www/tapo;
        location = /sw.js { add_header Cache-Control "no-cache"; }
        location = /index.html { add_header Cache-Control "no-cache"; }
        location = /manifest.webmanifest { default_type application/manifest+json; }
    }

## Coba di laptop
    git clone https://github.com/humamalamin/kebun-angka-tapo-pwa.git
    cd kebun-angka-tapo-pwa
    python3 -m http.server 8080
Lalu buka http://localhost:8080

## Memasang
- Android (Chrome): menu titik tiga, lalu Instal aplikasi / Tambahkan ke layar utama.
- iPhone/iPad (Safari): Bagikan, lalu Tambahkan ke Layar Utama.

Buka sekali saat online sebelum dipakai offline.

## Memperbarui
- Ubah `index.html`, lalu unggah. Pemain mendapat versi baru saat membukanya online.
- Bila mengganti ikon atau font, naikkan `VERSI` di `sw.js`.

Kemajuan bermain disimpan di localStorage perangkat (kunci `tapo1`). Tidak ada data yang dikirim ke server.

## Lisensi
Kode berlisensi MIT, lihat `LICENSE`. Bebas dipakai, diubah, dan disebarkan, asalkan pemberitahuan hak cipta dan lisensinya tetap disertakan.

Pengecualian: font Baloo 2 berlisensi SIL OFL 1.1, lihat `fonts/LICENSE.txt`.
