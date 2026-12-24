# Undangan Digital Fina & Ananta

## Isi paket
- `index.html`: undangan publik, RSVP, ucapan, hadiah, countdown, personalisasi nama dari URL.
- `admin.html`: dashboard login, rekap RSVP, ekspor CSV, pembuat tautan + pesan WhatsApp.
- `app.js` / `admin.js`: integrasi Firebase Firestore dan Auth.
- `firebase-config.js`: tempat konfigurasi project.
- `firestore.rules`: aturan keamanan database contoh.

## Menjalankan tampilan demo
Jalankan melalui local web server (jangan membuka `index.html` langsung karena menggunakan JavaScript module). Contoh:
`python -m http.server 8000`
Lalu buka `http://localhost:8000`.

Tanpa Firebase, RSVP dan ucapan berjalan dalam mode demo menggunakan localStorage pada browser yang sama. Data demo tidak tersinkron antarperangkat dan bukan untuk penggunaan acara sesungguhnya.

## Mengaktifkan fitur online
1. Buat project di https://console.firebase.google.com/
2. Tambahkan aplikasi Web, salin konfigurasi ke `firebase-config.js`.
3. Aktifkan Firestore Database.
4. Tempel aturan dari `firestore.rules` ke Firestore > Rules. Ganti `admin@example.com` pada rules dengan email admin sebenarnya. Samakan dengan `adminEmails` di `firebase-config.js`.
5. Aktifkan Authentication > Sign-in method > Email/Password, lalu buat akun admin di Authentication > Users.
6. Hosting: pasang Firebase CLI (`npm install -g firebase-tools`), jalankan `firebase login`, `firebase init hosting` (public directory: folder ini; single-page app: No), lalu `firebase deploy`.
7. Pastikan URL hosting aktif. Di dashboard admin, buat tautan untuk setiap tamu. Tautan akan membawa nama melalui parameter `?to=Nama%20Tamu`.

## Catatan penting
- Data rekening yang dimasukkan saat ini: `0123457836366`. Nama bank belum diberikan; label ditulis BANK sebagai placeholder. Konfirmasi nama bank, nama pemilik rekening, dan nomor sebelum publikasi.
- Lokasi Google Maps memakai pencarian nama tempat, bukan pin terverifikasi. Tambahkan alamat lengkap atau tautan Maps resmi agar tamu diarahkan tepat.
- Ganti email admin pada dua file konfigurasi dan rules sebelum deploy. Jangan pernah memasukkan service-account/private key ke kode frontend.
- RSVP dan wishes memerlukan Firebase untuk tersinkron real-time lintas perangkat. Dashboard membutuhkan Firebase Authentication dan Firestore.
- Aturan contoh membatasi data RSVP agar hanya admin yang dapat membaca. Wishes dapat dibaca publik agar tampil di halaman undangan. Moderasi ucapan dapat dilakukan melalui Firebase Console.
- Website ini tidak memproses pembayaran. Tombol hadiah menyalin nomor rekening untuk transfer manual; QRIS/payment gateway dapat ditambahkan setelah datanya tersedia.
- Nama mempelai dan detail acara telah diisi sesuai informasi pemesan. Pastikan kembali ejaan, jadwal, alamat dan detail rekening sebelum tautan disebarkan.


Pembaruan desain floral: file `floral-watercolor.png` berada satu tingkat dengan `index.html` dan `style.css`. Jangan memindahkannya ke folder lain agar latar floral terbaca.
