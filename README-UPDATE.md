# Pembaruan Repo A-KURASI (Grup Broadcast: Read Receipt & Template Reply)

File siap timpa di repositori utama:
1. `app.js` — Integrasi penanda otomatis "Dibaca" saat anggota membuka ruang broadcast grup, 3 tombol respon cepat ("Tugas segera dibuat", "Belum sempat", "Tugas selesai"), serta tampilan monitoring daftar pembaca & respon anggota khusus Admin.
2. `index.html` — Penyesuaian keterangan mode anggota pada ruang broadcast grup.
3. `style.css` — Tambahan styling ringan untuk tombol template dan badge monitoring Admin (mendukung mode gelap & terang).
4. `firestore.rules` — Aturan keamanan Firestore agar anggota hanya dapat mengupdate `readBy` dan `replies` sesuai 3 template yang diizinkan.

Catatan Penting:
- Setelah menimpa file di repositori GitHub, salin isi `firestore.rules` ke Firebase Console -> Firestore Database -> Rules -> klik **Publish**.
