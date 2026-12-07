# A-KURASI — Portal Pembelajaran Terkurasi (Teknik Elektro UNPAM)

Aplikasi web **Portal Kurasi Video Pembelajaran** (Kelompok 4 — Teknik Elektro UNPAM) untuk 9 mata kuliah semester, dilengkapi pemutar video mengunci (*persistent player*), ringkasan konsep, glosarium istilah, jadwal & tugas kuliah, grup kelas *realtime*, dan asisten pencarian topik.

## Struktur File Utama
- `index.html` — Kerangka utama aplikasi (Beranda, Topik 9 Matkul, Jadwal & Tugas, Grup Kelas, Tanya AI, Riwayat Tontonan).
- `style.css` — Tata letak responsif, tema gelap & terang, navigasi drawer/taskbar, dan komponen chat broadcast grup.
- `app.js` — Logika interaktif, integrasi **Firebase Auth (Google Login)**, **Cloud Firestore**, pemutar video YouTube, dan manajemen tugas.
- `firestore.rules` — Aturan keamanan Cloud Firestore untuk koleksi `curated_videos`, `user_study_data`, `study_groups`, `tasks`, dan `broadcasts`.
- *(Pendukung di repositori)* `group-tugas.css`, `watch-tracker.js`, dan aset media (`.webp`, `videoupdate.mp4`).

## Cara Menghubungkan ke Proyek Firebase Baru (`A-KURASIX26`)
1. Buka **Firebase Console** -> pilih proyek **`A-KURASIX26`** (`a-kurasix26-fbdee`).
2. Masuk ke **Project Settings** -> tab **General** -> bagian **Your apps** (pilih/buat aplikasi **Web**), lalu salin objek `firebaseConfig`.
3. Buka file `app.js` dan tempel nilai `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, dan `appId` ke dalam `FIREBASE_CONFIG`.
4. Di Firebase Console:
   - Aktifkan **Authentication** -> **Sign-in method** -> **Google** (*Enable*).
   - Tambahkan domain GitHub Pages Anda (`kurasiproject003.github.io`) pada **Authentication** -> **Settings** -> **Authorized domains**.
   - Buka **Firestore Database** -> tab **Rules**, salin seluruh isi file `firestore.rules`, lalu klik **Publish**.
5. Unggah (`index.html`, `style.css`, `app.js`, `firestore.rules`, `README.md`) ke repositori GitHub `A-KURASI`.
