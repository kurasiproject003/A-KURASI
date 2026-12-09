// group-tugas.js — Jembatan Kompatibilitas Modul Grup Kelas (A-KURASI)
// Seluruh logika & sinkronisasi grup kelas (a-kurasix26-fbdee) dikelola terpusat oleh app.js.
// File ini dipertahankan agar referensi <script src="group-tugas.js"> pada index.html tetap aman tanpa konflik.
(function () {
  if (typeof window !== "undefined") {
    window.__AKURASI_GROUP_MODULE_READY__ = true;
  }
})();
