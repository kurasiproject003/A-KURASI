# Perbaikan A-KURASI (`app.js` & `firestore.rules`)

## Daftar Perbaikan di `app.js`
1. **Perbaikan Pesan Broadcast Tidak Muncul (`listenGroupBroadcasts`)**:
   - Menghapus ketergantungan pada `orderBy("createdAt", "asc")` di query Firestore yang menahan tampilan pesan baru saat `serverTimestamp()` masih diproses lokal (`includeMetadataChanges: true`), dan menggantinya dengan pengurutan kronologis aman di klien (`getTimestampMillisSafe`).
   - Memastikan panel ruang broadcast tetap terbuka dan langsung me-render daftar pesan setelah tombol **Kirim** ditekan.
   - Menampilkan pesan diagnostik kode error Firestore bila aturan keamanan (`firestore.rules`) memblokir pembacaan.

2. **Perbaikan Sinkronisasi Status Akun & Tugas Grup (`renderClassTasks` & `onAuthStateChanged`)**:
   - Memastikan variabel `currentUser` langsung disinkronkan sebelum `updateGroupHeaderUI()` dan `renderClassTasks()` dipanggil sehingga bagian **Info & Tugas Grup Kelas** tidak memunculkan ajakan login ulang ketika pengguna sudah masuk Google.
   - Memperbaiki urutan kueri `listenGroupTasks` agar tugas baru dengan `serverTimestamp()` langsung tampil di urutan teratas.

3. **Peningkatan Diagnostik Login Google (`googleLoginBtn`)**:
   - Menambahkan parameter `prompt: "select_account"` dan pesan notifikasi spesifik (`popup-closed-by-user`, `popup-blocked`, `unauthorized-domain`, dll.) agar penyebab kendala login langsung terlihat jelas.

4. **Perapihan Urutan Fungsi (`escapeQaHtml`)**:
   - Memindahkan definisi `escapeQaHtml` ke bagian atas `app.js` sebelum dipanggil oleh fungsi-fungsi editor jadwal.

## Cara Penerapan
1. Ekstrak file ZIP ini, lalu unggah/timpa **`app.js`** ke repositori GitHub **`A-KURASI`** (pastikan namanya tepat `app.js`).
2. Buka **Firebase Console** (`a-kurasix26-fbdee`) -> **Firestore Database** -> tab **Rules**, salin seluruh isi **`firestore.rules`**, tempelkan ke editor Rules, lalu klik **Publish**.
3. Lakukan *hard refresh* atau buka di tab samaran (*Incognito*) pada browser utama (Chrome/Edge) untuk menguji fitur Broadcast & Tugas Grup.
