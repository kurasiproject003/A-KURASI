# Portal Kurasi Video Pembelajaran - Kelompok 4

Paket kode sumber modular untuk aplikasi web **Kurasi Video Pembelajaran** dengan tema terang/gelap yang bersih dan aksen biru (mempertahankan gaya tampilan sebelumnya).

## Struktur File
- `index.html` — Kerangka utama multi-halaman (Beranda, Topik, Tambah Video, Jadwal Kuliah, Riwayat Tontonan) serta *floating/docked mini player*.
- `style.css` — Pengaturan tampilan responsif, variabel tema terang (`light`) & gelap (`dark`), bilah navigasi bawah, dan tata letak kartu video.
- `app.js` — Logika interaktif, ekstraksi ID YouTube, penyimpanan riwayat lokal (`localStorage`), serta kesiapan integrasi **Firebase Auth & Cloud Firestore**.

## Cara Menggunakan
1. Ekstrak file ZIP ini ke folder proyek Anda.
2. Buka `app.js` dan masukkan konfigurasi proyek Firebase Anda pada objek `firebaseConfig` jika ingin mengaktifkan sinkronisasi database cloud dan login Google (tanpa diisi pun aplikasi tetap berjalan normal dalam mode lokal).
3. Jalankan melalui Live Server di VS Code atau unggah langsung ke **GitHub Pages** / **Firebase Hosting**.
