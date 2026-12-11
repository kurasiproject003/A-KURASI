import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  setDoc,
  getDoc,
  getDocs,
  where,
  arrayUnion,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// GANTI nilai di bawah ini dengan konfigurasi Web App dari Firebase Console proyek baru Anda (A-KURASIX26)
// Cara ambil: Firebase Console -> Project Settings -> General -> Your apps (Web) -> SDK setup and configuration
// Import the functions you need from the SDKs you need
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAGPLeRPeH1lwOPPZ-NDd7pbRqRDllzQ9Q",
  authDomain: "a-kurasix26-fbdee.firebaseapp.com",
  projectId: "a-kurasix26-fbdee",
  storageBucket: "a-kurasix26-fbdee.firebasestorage.app",
  messagingSenderId: "409457807263",
  appId: "1:409457807263:web:5bccbaab60dda8701277aa",
  measurementId: "G-BEV7LCCWS5"
};

// Video profil portal Kelompok 4
const PROFILE_VIDEO_SRC = "./videoupdate.mp4";

// SVG Tool Icons
const SVG_ICONS = {
  user: `<svg class="ic-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/></svg>`,
  check: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  play: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  summary: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
  terms: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  whatsapp: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z"/></svg>`,
  share: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  copy: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  square: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/></svg>`,
  external: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  sun: `<svg class="ic-tool ic-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  moon: `<svg class="ic-tool ic-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  book: `<svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
};

// Alias kata kunci pencarian fleksibel per mata kuliah
const COURSE_ALIASES = {
  "Dasar Teknik Elektro": ["dte", "elektro", "listrik", "ohm", "kirchhoff", "resistor", "rangkaian"],
  "Kalkulus Dasar": ["kalkulus", "limit", "turunan", "diferensial", "mutlak", "pertidaksamaan"],
  "Fisika": ["fisika", "vektor", "coulomb", "gauss", "elektrostatis", "fluks"],
  "Aljabar Linear": ["aljabar", "matriks", "spl", "gauss", "jordan", "transpos"],
  "Kimia": ["kimia", "baterai", "redoks", "volta", "atom", "elektron", "elektrolisis"],
  "Pemrograman Dasar": ["pemrograman", "python", "coding", "koding", "algoritma", "flowchart", "loop"],
  "Basic English for International Communication (BEIC)": ["inggris", "english", "beic", "basic english", "presentasi", "tense"],
  "Bahasa Indonesia": ["indo", "indonesia", "bahasa", "eyd", "ejaan", "kalimat efektif", "paragraf"],
  "Pendidikan Kewarganegaraan (PKn)": ["pkn", "ppkn", "kewarganegaraan", "uud", "konstitusi", "identitas nasional"]
};

const baseModulesData = (typeof TOPIK_PEMBELAJARAN !== "undefined" && Array.isArray(TOPIK_PEMBELAJARAN))
  ? TOPIK_PEMBELAJARAN
  : [];

// State
let customModules = JSON.parse(localStorage.getItem("hcdt_custom_videos") || "[]");
let studiedIds = JSON.parse(localStorage.getItem("hcdt_studied_ids") || "[]");
let respondents = JSON.parse(localStorage.getItem("hcdt_respondents") || "[]");
let currentUser = null;
let activeCourse = "all";
let searchQuery = "";
let openPanels = {};
let focusedTopicId = null;
let visibleTopicIds = [];

function escapeQaHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getAllModules() {
  return [...customModules, ...baseModulesData];
}

// Firebase Setup (Login Google & Video Komunitas)
let auth = null;
let db = null;
const provider = new GoogleAuthProvider();
const isFirebaseConfigured = FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.startsWith("GANTI_");

if (isFirebaseConfigured) {
  try {
    const app = initializeApp(FIREBASE_CONFIG);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (err) {
    console.warn("Firebase init warning:", err);
  }
}

const toastEl = document.getElementById("toast");

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2500);
}

function scrollToCardsSection() {
  setTimeout(() => {
    const target = document.getElementById("topikSectionHead");
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 90);
}

// Lite Embed Video Profil di Hero
const heroVideoSlot = document.getElementById("heroVideoSlot");
const heroVideoPoster = document.getElementById("heroVideoPoster");

function playHeroProfileVideo() {
  heroVideoSlot.innerHTML = `<video src="${PROFILE_VIDEO_SRC}" controls autoplay playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;background:#000000;"></video>`;
}

if (heroVideoPoster) {
  heroVideoPoster.addEventListener("click", playHeroProfileVideo);
  heroVideoPoster.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      playHeroProfileVideo();
    }
  });
}

function extractYouTubeId(input) {
  const clean = (input || "").trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(clean)) return clean;
  const match = clean.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

// Auth UI Update
const userNameLabel = document.getElementById("userNameLabel");
const userSubLabel = document.getElementById("userSubLabel");
const userAvatarBox = document.getElementById("userAvatarBox");
const googleLoginBtn = document.getElementById("googleLoginBtn");
const googleLogoutBtn = document.getElementById("googleLogoutBtn");

function updateAuthUI() {
  if (currentUser) {
    userNameLabel.textContent = currentUser.displayName || "Pengguna Google";
    userSubLabel.textContent = currentUser.email || "Akun Google terhubung";
    userAvatarBox.innerHTML = currentUser.photoURL
      ? `<img src="${currentUser.photoURL}" alt="Foto" style="width:100%;height:100%;object-fit:cover;border-radius:10px;">`
      : SVG_ICONS.check;
    googleLoginBtn.style.display = "none";
    googleLogoutBtn.style.display = "inline-block";
  } else {
    userNameLabel.textContent = isFirebaseConfigured ? "Mode Tamu (Belum Masuk Google)" : "Mode Lokal (Siap Konfigurasi Firebase)";
    userSubLabel.textContent = "Masuk dengan akun Google untuk menambah rekomendasi video";
    userAvatarBox.innerHTML = SVG_ICONS.user;
    googleLoginBtn.style.display = "inline-flex";
    googleLogoutBtn.style.display = "none";
  }
}

googleLoginBtn.addEventListener("click", async () => {
  if (!auth) {
    showToast("Isi FIREBASE_CONFIG dulu untuk login Google");
    return;
  }
  try {
    provider.setCustomParameters({ prompt: "select_account" });
    await signInWithPopup(auth, provider);
    showToast("Berhasil masuk dengan Google!");
  } catch (err) {
    console.error("Google Sign-In error:", err);
    const code = err?.code || "";
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
      showToast("Jendela login Google ditutup sebelum selesai.");
    } else if (code === "auth/popup-blocked") {
      showToast("Pop-up login diblokir browser. Izinkan pop-up untuk situs ini.");
    } else if (code === "auth/unauthorized-domain") {
      showToast("Domain belum terdaftar di Authorized domains Firebase.");
    } else {
      showToast(`Login gagal (${code || "cek browser utama / koneksi"})`);
    }
  }
});

function askConfirmAction({ title = "Konfirmasi Tindakan", message = "Apakah Anda yakin?", confirmText = "Ya, Lanjutkan" }) {
  return new Promise(resolve => {
    const modal = document.getElementById("confirmActionModal");
    const titleEl = document.getElementById("confirmActionTitle");
    const msgEl = document.getElementById("confirmActionMessage");
    const okBtn = document.getElementById("proceedConfirmActionBtn");
    const cancelBtn = document.getElementById("cancelConfirmActionBtn");
    const closeBtn = document.getElementById("closeConfirmActionModalBtn");

    if (!modal || !okBtn) {
      resolve(window.confirm(message));
      return;
    }

    if (titleEl) titleEl.innerHTML = `<span>&#9888;&#65039;</span> ${String(title).replace(/</g, "&lt;")}`;
    if (msgEl) msgEl.textContent = message;
    okBtn.textContent = confirmText;
    modal.classList.add("open");

    const cleanup = result => {
      modal.classList.remove("open");
      okBtn.removeEventListener("click", onOk);
      cancelBtn?.removeEventListener("click", onCancel);
      closeBtn?.removeEventListener("click", onCancel);
      resolve(result);
    };

    const onOk = () => cleanup(true);
    const onCancel = () => cleanup(false);

    okBtn.addEventListener("click", onOk);
    cancelBtn?.addEventListener("click", onCancel);
    closeBtn?.addEventListener("click", onCancel);
  });
}

googleLogoutBtn.addEventListener("click", async () => {
  if (!auth) return;
  const ok = await askConfirmAction({
    title: "Keluar dari Akun Google?",
    message: "Peringatan: Sinkronisasi cloud jadwal, tugas pribadi, dan akses grup kelas akan dijeda sampai Anda masuk kembali.",
    confirmText: "Ya, Logout"
  });
  if (!ok) return;
  await signOut(auth);
  showToast("Keluar dari akun Google");
});

if (auth) {
  onAuthStateChanged(auth, user => {
    currentUser = user;
    updateAuthUI();
    subscribeUserStudyData(user);
  });
}

if (db) {
  const qVideos = query(collection(db, "curated_videos"), orderBy("createdAt", "desc"));
  onSnapshot(qVideos, snapshot => {
    customModules = snapshot.docs.map(d => {
      const data = d.data();
      return {
        id: "fs-" + d.id,
        fsDocId: d.id,
        uid: data.uid || "",
        course: data.course || "Dasar Teknik Elektro",
        week: data.week || "Rekomendasi Teman",
        title: data.title || "Video Rekomendasi",
        cpmk: data.cpmk || "Rekomendasi Mahasiswa (Komunitas)",
        summary: data.summary || "",
        ytId: data.ytId,
        contributor: data.contributor || "Mahasiswa",
        isCustom: true,
        glossary: Array.isArray(data.glossary) && data.glossary.length > 0
          ? data.glossary
          : [{ term: "Kontributor", def: `Direkomendasikan oleh ${data.contributor || "Mahasiswa"}` }]
      };
    });
    updateProgress();
    renderCards();
  }, err => {
    console.warn("Firestore snapshot warning:", err);
  });
}

// Modal Tambah Video Custom
const addVideoModal = document.getElementById("addVideoModal");
function triggerOpenAddVideoModal() {
  if (isFirebaseConfigured && !currentUser) {
    showToast("Silakan Masuk dengan Google dulu!");
    return;
  }
  addVideoModal.classList.add("open");
}

document.getElementById("openAddVideoBtn").addEventListener("click", triggerOpenAddVideoModal);
document.getElementById("taskbarAddVideoBtn")?.addEventListener("click", e => {
  e.stopPropagation();
  triggerOpenAddVideoModal();
});

document.getElementById("closeAddVideoBtn").addEventListener("click", () => {
  addVideoModal.classList.remove("open");
});

addVideoModal.addEventListener("click", e => {
  if (e.target === addVideoModal) addVideoModal.classList.remove("open");
});

document.getElementById("saveCustomVideoBtn").addEventListener("click", async () => {
  const course = document.getElementById("vidCourse").value;
  const week = document.getElementById("vidWeek").value.trim() || "Rekomendasi Teman";
  const title = document.getElementById("vidTitle").value.trim();
  const rawUrl = document.getElementById("vidUrl").value.trim();
  const summary = document.getElementById("vidSummary").value.trim();
  const rawTerm = document.getElementById("vidTerm").value.trim();

  const ytId = extractYouTubeId(rawUrl);
  if (!title || !ytId) {
    showToast("Isi judul & tautan YouTube yang valid!");
    return;
  }

  const glossary = [];
  if (rawTerm) {
    const parts = rawTerm.split(":");
    glossary.push({
      term: parts[0].trim() || "Istilah Kunci",
      def: parts.slice(1).join(":").trim() || "Catatan istilah dari kontributor."
    });
  }

  const contributorName = currentUser?.displayName || "Mahasiswa UNPAM";
  const newItem = {
    id: "custom-" + Date.now(),
    uid: currentUser?.uid || "local-user",
    course,
    week,
    title,
    cpmk: `Rekomendasi oleh ${contributorName}`,
    summary: summary || "Video rekomendasi pembelajaran yang dibagikan oleh mahasiswa.",
    ytId,
    contributor: contributorName,
    isCustom: true,
    glossary
  };

  if (db && currentUser) {
    try {
      await addDoc(collection(db, "curated_videos"), {
        uid: currentUser.uid,
        contributor: contributorName,
        course,
        week,
        title,
        cpmk: newItem.cpmk,
        summary: newItem.summary,
        ytId,
        glossary,
        createdAt: serverTimestamp()
      });
      showToast("Video tersimpan ke cloud!");
    } catch (err) {
      showToast("Gagal simpan ke cloud, cek aturan Firestore");
      return;
    }
  } else {
    customModules.unshift(newItem);
    localStorage.setItem("hcdt_custom_videos", JSON.stringify(customModules));
    showToast("Video rekomendasi ditambahkan!");
  }

  document.getElementById("vidTitle").value = "";
  document.getElementById("vidUrl").value = "";
  document.getElementById("vidSummary").value = "";
  document.getElementById("vidTerm").value = "";
  addVideoModal.classList.remove("open");
  updateProgress();
  renderCards();
});

window.deleteCustomVideo = async function(id) {
  const target = customModules.find(m => m.id === id);
  if (!target) return;

  const ok = await askConfirmAction({
    title: "Hapus Video Kurasi?",
    message: `Peringatan: Video "${target.title || "ini"}" akan dihapus dari daftar pembelajaran.`,
    confirmText: "Ya, Hapus Video"
  });
  if (!ok) return;

  if (db && target.fsDocId) {
    try {
      await deleteDoc(doc(db, "curated_videos", target.fsDocId));
      showToast("Video dihapus");
    } catch (err) {
      showToast("Tidak bisa menghapus video ini");
    }
  } else {
    customModules = customModules.filter(m => m.id !== id);
    localStorage.setItem("hcdt_custom_videos", JSON.stringify(customModules));
    showToast("Video dihapus");
    updateProgress();
    renderCards();
  }
};

// Share ke WhatsApp
window.shareToWhatsApp = function(id) {
  const item = getAllModules().find(m => m.id === id);
  if (!item) return;
  const portalUrl = window.location.href;
  const pengirim = item.contributor ? `\nRekomendasi: *${item.contributor}*` : "";
  const msg =
    `📚 *Portal Kurasi Video Kuliah (Kel. 4 — Teknik Elektro UNPAM)*\n` +
    `Mata Kuliah: *${item.course}* (${item.week})${pengirim}\n` +
    `Topik: *${item.title}*\n` +
    `YouTube: https://www.youtube.com/watch?v=${item.ytId}\n` +
    `Portal: ${portalUrl}`;

  const waUrl = `https://wa.me/?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
};

// ============================================================
// JADWAL KULIAH HARI INI + DETAIL TUGAS & JADWAL BESOK / HARI LAIN
// ============================================================
const TTC_SCHEDULE_KEY = "unpam_ttc_schedule_v1";
const TTC_TASKS_KEY = "unpam_ttc_tasks_v1";
const TTC_LOCK_KEY = "unpam_ttc_locked_v1";

const TTC_HARI_BY_JS_DAY = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const TTC_ORDERED_DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
const TTC_MATKUL_LIST = [
  "Dasar Teknik Elektro",
  "Kalkulus Dasar",
  "Fisika",
  "Aljabar Linear",
  "Kimia",
  "Pemrograman Dasar",
  "Basic English for International Communication (BEIC)",
  "Bahasa Indonesia",
  "Pendidikan Kewarganegaraan (PKn)"
];

function loadTtcSchedule() {
  try {
    const raw = JSON.parse(localStorage.getItem(TTC_SCHEDULE_KEY) || "null");
    const base = { Senin: [], Selasa: [], Rabu: [], Kamis: [], Jumat: [], Sabtu: [], Minggu: [] };
    TTC_ORDERED_DAYS.forEach(hari => {
      base[hari] = Array.isArray(raw?.[hari]) ? raw[hari] : [];
    });
    return base;
  } catch {
    return { Senin: [], Selasa: [], Rabu: [], Kamis: [], Jumat: [], Sabtu: [], Minggu: [] };
  }
}

let ttcSchedule = loadTtcSchedule();
let ttcTasks = JSON.parse(localStorage.getItem(TTC_TASKS_KEY) || "{}");
let ttcLocked = localStorage.getItem(TTC_LOCK_KEY) === null
  ? true
  : localStorage.getItem(TTC_LOCK_KEY) === "true";

let showAllSchedules = false;
let showOtherDays = false;
let selectedCourseForDetail = null;
let selectedDayForDetail = null;

function getTodayHariName() {
  return TTC_HARI_BY_JS_DAY[new Date().getDay()] || "Senin";
}

function getTomorrowHariName() {
  return TTC_HARI_BY_JS_DAY[(new Date().getDay() + 1) % 7] || "Senin";
}

let studyDataUnsub = null;
let isApplyingRemoteStudyData = false;

function normalizeScheduleObject(raw) {
  const base = { Senin: [], Selasa: [], Rabu: [], Kamis: [], Jumat: [], Sabtu: [], Minggu: [] };
  TTC_ORDERED_DAYS.forEach(hari => {
    base[hari] = Array.isArray(raw?.[hari]) ? raw[hari] : [];
  });
  return base;
}

function hasAnyScheduleOrTasks(sched, tasksObj) {
  const hasSched = TTC_ORDERED_DAYS.some(h => Array.isArray(sched?.[h]) && sched[h].length > 0);
  const hasTasks = tasksObj && typeof tasksObj === "object" &&
    Object.values(tasksObj).some(list => Array.isArray(list) && list.length > 0);
  return hasSched || hasTasks;
}

async function syncStudyDataToFirestore(user) {
  if (!db || !user || isApplyingRemoteStudyData) return;
  try {
    await setDoc(
      doc(db, "user_study_data", user.uid),
      {
        schedule: ttcSchedule,
        tasks: ttcTasks,
        locked: Boolean(ttcLocked),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
  } catch (err) {
    console.warn("Firestore sync study data warning:", err);
  }
}

function subscribeUserStudyData(user) {
  if (studyDataUnsub) {
    studyDataUnsub();
    studyDataUnsub = null;
  }
  if (!db || !user) return;

  const ref = doc(db, "user_study_data", user.uid);
  getDoc(ref).then(snap => {
    if (!snap.exists() && hasAnyScheduleOrTasks(ttcSchedule, ttcTasks)) {
      syncStudyDataToFirestore(user);
    }
  }).catch(() => {});

  studyDataUnsub = onSnapshot(ref, snap => {
    if (!snap.exists()) return;
    const data = snap.data() || {};
    isApplyingRemoteStudyData = true;
    try {
      if (data.schedule && typeof data.schedule === "object") {
        ttcSchedule = normalizeScheduleObject(data.schedule);
        localStorage.setItem(TTC_SCHEDULE_KEY, JSON.stringify(ttcSchedule));
      }
      if (data.tasks && typeof data.tasks === "object") {
        ttcTasks = data.tasks;
        localStorage.setItem(TTC_TASKS_KEY, JSON.stringify(ttcTasks));
      }
      if (typeof data.locked === "boolean") {
        ttcLocked = data.locked;
        localStorage.setItem(TTC_LOCK_KEY, String(ttcLocked));
      }
      renderTomorrowSection();
    } finally {
      isApplyingRemoteStudyData = false;
    }
  }, err => {
    console.warn("Firestore study snapshot warning:", err);
  });
}

function saveTtcData() {
  localStorage.setItem(TTC_SCHEDULE_KEY, JSON.stringify(ttcSchedule));
  localStorage.setItem(TTC_TASKS_KEY, JSON.stringify(ttcTasks));
  localStorage.setItem(TTC_LOCK_KEY, String(ttcLocked));
  if (currentUser && db && !isApplyingRemoteStudyData) {
    syncStudyDataToFirestore(currentUser);
  }
}

function getCourseTasks(courseName) {
  return Array.isArray(ttcTasks[courseName]) ? ttcTasks[courseName] : [];
}

function renderAllSchedulesGrid() {
  const allBox = document.getElementById("ttcAllScheduleBox");
  const toggleAllBtn = document.getElementById("ttcToggleAllBtn");
  if (!allBox) return;

  if (toggleAllBtn) {
    toggleAllBtn.textContent = showAllSchedules ? "Tutup Semua Jadwal" : "Semua Jadwal";
    toggleAllBtn.classList.toggle("active-view", showAllSchedules);
  }

  if (!showAllSchedules || !ttcLocked) {
    allBox.style.display = "none";
    return;
  }

  allBox.style.display = "grid";
  const todayHari = getTodayHariName();
  const tomorrowHari = getTomorrowHariName();

  allBox.innerHTML = TTC_ORDERED_DAYS.map(hari => {
    const items = Array.isArray(ttcSchedule[hari]) ? ttcSchedule[hari] : [];
    const isTomorrow = hari === tomorrowHari;
    const isToday = hari === todayHari;

    let tagHtml = "";
    if (isTomorrow) {
      tagHtml = `<span class="ttc-tomorrow-tag">Besok</span>`;
    } else if (isToday) {
      tagHtml = `<span class="ttc-today-tag">Hari Ini</span>`;
    }

    return `
      <div class="ttc-day-card ${isTomorrow ? "is-tomorrow" : ""}">
        <div class="ttc-day-card-head">
          <span>${hari}</span>
          ${tagHtml}
        </div>
        ${items.length === 0
          ? `<div style="font-size:12px; color:var(--text-muted);">Kosong</div>`
          : items.map(it => {
              const pending = getCourseTasks(it.course).filter(t => !t.done).length;
              return `
                <button type="button" class="ttc-day-course-btn" onclick="openCourseTaskDetail('${it.course.replace(/'/g, "\\'")}', '${hari}')">
                  <strong>${it.course}</strong>
                  ${it.jam ? `<br><small style="color:var(--text-muted);">${it.jam}</small>` : ""}
                  ${pending > 0 ? `<br><small style="color:var(--accent-text); font-weight:700;">${pending} tugas aktif</small>` : ""}
                </button>
              `;
            }).join("")}
      </div>
    `;
  }).join("");
}

function renderTaskDetailPanel() {
  const panel = document.getElementById("ttcDetailPanel");
  const titleEl = document.getElementById("ttcSelectedCourseTitle");
  const dayLabelEl = document.getElementById("ttcDetailDayLabel");
  const listEl = document.getElementById("ttcTaskItemsList");
  if (!panel) return;

  if (!selectedCourseForDetail) {
    panel.style.display = "none";
    return;
  }

  panel.style.display = "block";
  if (titleEl) {
    titleEl.textContent = selectedCourseForDetail;
    titleEl.classList.add("ttc-course-hero-title");
  }
  if (dayLabelEl) {
    dayLabelEl.textContent = selectedDayForDetail
      ? `Detail & Daftar Tugas (${selectedDayForDetail})`
      : "Detail & Daftar Tugas";
  }

  const tasks = getCourseTasks(selectedCourseForDetail);
  if (!listEl) return;

  if (tasks.length === 0) {
    listEl.innerHTML = `<div style="font-size:13px; color:var(--text-muted);">Belum ada tugas tercatat untuk mata kuliah ini.</div>`;
    return;
  }

  listEl.innerHTML = tasks.map(t => `
    <div class="ttc-task-row ttc-task-row-featured">
      <div class="ttc-task-left">
        <input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleTtcTask('${t.id}')" />
        <span class="ttc-task-detail-text ${t.done ? "ttc-task-done" : ""}">
          ${escapeQaHtml(t.text)}${t.deadline ? ` <span class="ttc-deadline-badge">(${escapeQaHtml(t.deadline)})</span>` : ""}
        </span>
      </div>
      <button type="button" class="ttc-btn ttc-btn-ghost" style="padding:5px 10px; font-size:11.5px;" onclick="deleteTtcTask('${t.id}')">Hapus</button>
    </div>
  `).join("");
}

function renderWeeklyScheduleEditor() {
  const editorEl = document.getElementById("ttcWeeklyEditor");
  if (!editorEl) return;

  editorEl.innerHTML = TTC_ORDERED_DAYS.map(hari => {
    const items = Array.isArray(ttcSchedule[hari]) ? ttcSchedule[hari] : [];
    return `
      <div class="ttc-editor-day">
        <div class="ttc-editor-day-title">
          <span>${hari}</span>
          <span class="ttc-editor-count">${items.length} matkul</span>
        </div>
        <div class="ttc-editor-list">
          ${items.length === 0
            ? `<div class="ttc-editor-empty">Belum ada mata kuliah</div>`
            : items.map((it, idx) => `
              <div class="ttc-editor-item">
                <span class="ttc-editor-item-text"><strong>${escapeQaHtml(it.course)}</strong>${it.jam ? ` <small>(${escapeQaHtml(it.jam)})</small>` : ""}</span>
                <button type="button" class="ttc-editor-del" onclick="removeTtcDayCourse('${hari}', ${idx})" title="Hapus">&#10005;</button>
              </div>
            `).join("")}
        </div>
        <div class="ttc-editor-form">
          <select id="ttc-sel-${hari}" class="ttc-editor-select" aria-label="Pilih mata kuliah ${hari}">
            ${TTC_MATKUL_LIST.map(m => `<option value="${escapeQaHtml(m)}">${escapeQaHtml(m)}</option>`).join("")}
          </select>
          <div class="task-cat-chips" style="margin-bottom:2px;">
            <button type="button" class="task-cat-chip" onclick="appendJamTemplate('${hari}', '&bull;E-LEARNING ')">&bull;E-LEARNING</button>
            <button type="button" class="task-cat-chip" onclick="appendJamTemplate('${hari}', '&bull;CATATAN ')">&bull;CATATAN</button>
            <button type="button" class="task-cat-chip" onclick="appendJamTemplate('${hari}', '&bull;SOAL ')">&bull;SOAL</button>
            <button type="button" class="task-cat-chip" onclick="appendJamTemplate('${hari}', '&bull;PROJECT ')">&bull;PROJECT</button>
            <button type="button" class="task-cat-chip" onclick="appendJamTemplate('${hari}', '&bull;PRESENTASI ')">&bull;PRESENTASI</button>
            <button type="button" class="task-cat-chip" onclick="appendJamTemplate('${hari}', '&bull;PRAKTIKUM ')">&bull;PRAKTIKUM</button>
          </div>
          <input type="text" id="ttc-jam-${hari}" class="ttc-editor-input" placeholder="Jam / keterangan (mis. 18.30 •PRAKTIKUM)" />
          <button type="button" class="ttc-editor-add-btn" onclick="addTtcDayCourse('${hari}')">+ Tambah ke ${hari}</button>
        </div>
      </div>
    `;
  }).join("");
}

function renderTomorrowSection() {
  const todayHari = getTodayHariName();
  const tomorrowHari = getTomorrowHariName();

  const headingEl = document.getElementById("ttcHeading");
  const todayPillEl = document.getElementById("ttcTodayPill");
  const subEl = document.getElementById("ttcSubInfo");
  const todayItemsEl = document.getElementById("ttcTodayItemsContainer");
  const otherToggleBtn = document.getElementById("ttcOtherDaysToggleBtn");
  const otherBoxEl = document.getElementById("ttcOtherDaysList");
  const badgeEl = document.getElementById("ttcLockBadge");
  const editBtn = document.getElementById("ttcEditToggleBtn");
  const saveBtn = document.getElementById("ttcSaveLockBtn");
  const editorEl = document.getElementById("ttcWeeklyEditor");

  if (headingEl) headingEl.textContent = `Jadwal Kuliah (${todayHari})`;
  if (todayPillEl) todayPillEl.textContent = `Hari ini: ${todayHari} • Besok: ${tomorrowHari}`;
  if (badgeEl) {
    badgeEl.textContent = ttcLocked ? "Terkunci" : "Mode Edit";
    badgeEl.classList.toggle("editing", !ttcLocked);
  }
  const sharePortalGroupBtn = document.getElementById("ttcShareToPortalGroupBtn");
  if (sharePortalGroupBtn) {
    const canShareAdmin = typeof window.isUserPortalGroupAdmin === "function" && window.isUserPortalGroupAdmin();
    sharePortalGroupBtn.style.display = canShareAdmin ? "inline-flex" : "none";
  }
  if (editBtn) editBtn.textContent = ttcLocked ? "Edit Jadwal" : "Batal Edit";
  if (saveBtn) saveBtn.style.display = ttcLocked ? "none" : "inline-block";
  const inlineEditBtn = document.getElementById("ttcInlineEditBtn");
  const inlineSaveBtn = document.getElementById("ttcInlineSaveBtn");
  if (inlineEditBtn) inlineEditBtn.textContent = ttcLocked ? "Edit" : "Batal";
  if (inlineSaveBtn) inlineSaveBtn.style.display = ttcLocked ? "none" : "inline-block";
  if (editorEl) editorEl.style.display = ttcLocked ? "none" : "grid";
  const activeSubMode = !ttcLocked ? "edit" : (showAllSchedules ? "all" : (showOtherDays ? "other" : "today"));
  document.querySelectorAll("#jadwalSubTabs .ymusic-subtab").forEach(b => {
    b.classList.toggle("active", b.dataset.jadwalSub === activeSubMode);
  });

  const todayCourses = Array.isArray(ttcSchedule[todayHari]) ? ttcSchedule[todayHari] : [];
  if (subEl) {
    subEl.textContent = todayCourses.length > 0
      ? `Prioritas hari ini (${todayHari}): ${todayCourses.length} mata kuliah. Klik mata kuliah untuk mengelola tugas.`
      : `Tidak ada jadwal kuliah pada ${todayHari}. Cek jadwal hari lain atau klik "Edit Jadwal".`;
  }

  if (todayItemsEl) {
    todayItemsEl.innerHTML = `
      <div class="today-schedule-header">
        <span>JADWAL HARI INI (${todayHari.toUpperCase()})</span>
        <span>${todayCourses.length} Matkul</span>
      </div>
      ${todayCourses.length === 0
        ? `<div style="font-size:12px; color:var(--text-muted);">Kosong / tidak ada kuliah hari ini.</div>`
        : todayCourses.map(item => {
            const pending = getCourseTasks(item.course).filter(t => !t.done).length;
            const isSelected = selectedCourseForDetail === item.course;
            const activeTaskList = getCourseTasks(item.course).filter(t => !t.done);
            const activePreview = activeTaskList.length > 0
              ? activeTaskList.map(t => escapeQaHtml(t.text)).join(" • ")
              : "";
            return `
              <button type="button" class="today-course-card ${isSelected ? "selected" : ""}" onclick="openCourseTaskDetail('${item.course.replace(/'/g, "\\'")}', '${todayHari}')">
                <div class="tomorrow-item-top">
                  <span class="today-course-name-featured">${escapeQaHtml(item.course)}</span>
                  <span class="tomorrow-task-count">${pending} tugas aktif</span>
                </div>
                <div class="tomorrow-item-meta">${item.jam ? `Pukul ${escapeQaHtml(item.jam)} &bull; ` : ""}Klik untuk detail tugas &amp; pengingat</div>
                ${activePreview ? `
                  <div class="today-task-preview-box">
                    <div class="today-task-preview-label">DETAIL TUGAS (${pending} AKTIF DARI ${getCourseTasks(item.course).length} TOTAL):</div>
                    <div class="today-task-preview-text">&bull; ${activePreview}</div>
                  </div>
                ` : ""}
              </button>
            `;
          }).join("")}
    `;
  }

  if (otherToggleBtn) {
    otherToggleBtn.textContent = showOtherDays
      ? `Sembunyikan Jadwal (${tomorrowHari} & Hari Lain)`
      : `Jadwal ${tomorrowHari} (Besok) & Hari Lain`;
    otherToggleBtn.classList.toggle("active-view", showOtherDays);
  }

  if (otherBoxEl) {
    showOtherDays = false;
    otherBoxEl.style.display = "none";
  }

  if (!ttcLocked) {
    showAllSchedules = false;
    renderWeeklyScheduleEditor();
  }
  renderAllSchedulesGrid();
  renderTaskDetailPanel();
}

window.openCourseTaskDetail = function(courseName, dayName) {
  selectedCourseForDetail = courseName;
  selectedDayForDetail = dayName || getTomorrowHariName();
  renderTomorrowSection();
};

window.toggleTtcTask = function(taskId) {
  if (!selectedCourseForDetail) return;
  ttcTasks[selectedCourseForDetail] = getCourseTasks(selectedCourseForDetail).map(t =>
    t.id === taskId ? { ...t, done: !t.done } : t
  );
  saveTtcData();
  renderTomorrowSection();
};

window.deleteTtcTask = async function(taskId) {
  if (!selectedCourseForDetail) return;
  const ok = await askConfirmAction({
    title: "Hapus Tugas Mata Kuliah?",
    message: "Peringatan: Tugas pribadi ini akan dihapus permanen dari jadwal mata kuliah Anda.",
    confirmText: "Ya, Hapus Tugas"
  });
  if (!ok) return;
  ttcTasks[selectedCourseForDetail] = getCourseTasks(selectedCourseForDetail).filter(t => t.id !== taskId);
  saveTtcData();
  renderTomorrowSection();
  showToast("Tugas pribadi dihapus");
};

window.addTtcDayCourse = function(hari) {
  if (ttcLocked) return;
  const sel = document.getElementById(`ttc-sel-${hari}`);
  const jamEl = document.getElementById(`ttc-jam-${hari}`);
  const course = (sel?.value || "").trim();
  const jam = (jamEl?.value || "").trim();
  if (!course) return;
  ttcSchedule[hari] = [...(ttcSchedule[hari] || []), { course, jam }];
  if (jamEl) jamEl.value = "";
  localStorage.setItem(TTC_SCHEDULE_KEY, JSON.stringify(ttcSchedule));
  if (currentUser && db) syncStudyDataToFirestore(currentUser);
  renderWeeklyScheduleEditor();
  showToast(`Ditambahkan ke ${hari}. Klik Simpan & Kunci!`);
};

window.removeTtcDayCourse = function(hari, idx) {
  if (ttcLocked) return;
  ttcSchedule[hari] = (ttcSchedule[hari] || []).filter((_, i) => i !== idx);
  localStorage.setItem(TTC_SCHEDULE_KEY, JSON.stringify(ttcSchedule));
  if (currentUser && db) syncStudyDataToFirestore(currentUser);
  renderWeeklyScheduleEditor();
};

window.appendJamTemplate = function(hari, tpl) {
  const jamEl = document.getElementById(`ttc-jam-${hari}`);
  if (!jamEl) return;
  const trimmed = tpl.trim();
  const cur = jamEl.value || "";
  if (cur.includes(trimmed)) {
    jamEl.value = cur.replace(trimmed, "").replace(/\s{2,}/g, " ").trim();
  } else {
    jamEl.value = (cur ? cur.trim() + " " : "") + trimmed + " ";
  }
  jamEl.focus();
};

const ttcNewTaskInputEl = document.getElementById("ttcNewTaskInput");
const ttcCatChipBtns = document.querySelectorAll("#ttcCategoryChips .task-cat-chip");

function syncTtcCategoryChips() {
  if (!ttcNewTaskInputEl) return;
  const val = ttcNewTaskInputEl.value;
  ttcCatChipBtns.forEach(btn => {
    btn.classList.toggle("active", val.includes(btn.dataset.prefix.trim()));
  });
}

ttcCatChipBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (!ttcNewTaskInputEl) return;
    const prefix = btn.dataset.prefix;
    const trimmed = prefix.trim();
    const current = ttcNewTaskInputEl.value;
    if (current.includes(trimmed)) {
      const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      ttcNewTaskInputEl.value = current
        .replace(new RegExp(`\\s*${escaped}\\s*`, "g"), " ")
        .trim();
    } else {
      ttcNewTaskInputEl.value = prefix + current;
    }
    syncTtcCategoryChips();
    ttcNewTaskInputEl.focus();
  });
});

ttcNewTaskInputEl?.addEventListener("input", syncTtcCategoryChips);

document.getElementById("ttcAddTaskBtn")?.addEventListener("click", () => {
  if (!selectedCourseForDetail) return;
  const dlInput = document.getElementById("ttcNewTaskDeadline");
  const text = (ttcNewTaskInputEl?.value || "").trim();
  const deadline = (dlInput?.value || "").trim();
  if (!text) {
    showToast("Tulis keterangan tugas terlebih dahulu!");
    return;
  }

  const existing = getCourseTasks(selectedCourseForDetail);
  ttcTasks[selectedCourseForDetail] = [
    ...existing,
    { id: "task-" + Date.now(), text, deadline, done: false }
  ];
  if (ttcNewTaskInputEl) ttcNewTaskInputEl.value = "";
  if (dlInput) dlInput.value = "";
  syncTtcCategoryChips();
  saveTtcData();
  renderTomorrowSection();
  showToast("Tugas tersimpan!");
});

document.getElementById("ttcCloseDetailBtn")?.addEventListener("click", () => {
  selectedCourseForDetail = null;
  selectedDayForDetail = null;
  renderTomorrowSection();
});

function buildTtcReminderText() {
  const dayLabel = selectedDayForDetail || getTomorrowHariName();
  const course = selectedCourseForDetail || "Jadwal Kuliah";
  const pendingTasks = getCourseTasks(course).filter(t => !t.done);
  if (pendingTasks.length > 0) {
    const lines = pendingTasks.map(t => `- ${t.text}${t.deadline ? ` (${t.deadline})` : ""}`).join("\n");
    return `[${dayLabel} - ${course}]\n${lines}\nPortal: ${window.location.href}`;
  }
  return `[${dayLabel} - ${course}] Persiapan materi & tugas kuliah — ${window.location.href}`;
}

document.getElementById("ttcCopyTaskBtn")?.addEventListener("click", () => {
  const txt = buildTtcReminderText();
  navigator.clipboard?.writeText(txt).then(() => {
    showToast("Pengingat tugas disalin!");
  });
});

document.getElementById("ttcOpenGTasksBtn")?.addEventListener("click", () => {
  const txt = buildTtcReminderText();
  navigator.clipboard?.writeText(txt).catch(() => {});
  showToast("Teks disalin! Tinggal tempel di Google Tasks");
  window.open("https://tasks.google.com/", "_blank", "noopener,noreferrer");
});

document.getElementById("ttcShareToPortalGroupBtn")?.addEventListener("click", async () => {
  if (!selectedCourseForDetail) return;
  if (typeof window.shareScheduleCourseToPortalGroup !== "function") {
    showToast("Fitur grup belum siap.");
    return;
  }
  const dayLabel = selectedDayForDetail || getTodayHariName();
  const tasks = getCourseTasks(selectedCourseForDetail).filter(t => !t.done);
  await window.shareScheduleCourseToPortalGroup(selectedCourseForDetail, dayLabel, tasks);
});

document.getElementById("ttcOtherDaysToggleBtn")?.addEventListener("click", () => {
  showOtherDays = !showOtherDays;
  renderTomorrowSection();
});

document.getElementById("ttcToggleAllBtn")?.addEventListener("click", () => {
  showAllSchedules = !showAllSchedules;
  renderAllSchedulesGrid();
});

document.getElementById("ttcEditToggleBtn")?.addEventListener("click", () => {
  if (!ttcLocked) {
    ttcSchedule = loadTtcSchedule();
    ttcLocked = true;
    saveTtcData();
    showToast("Perubahan dibatalkan, jadwal tetap terkunci");
  } else {
    ttcLocked = false;
  }
  renderTomorrowSection();
});

document.getElementById("ttcSaveLockBtn")?.addEventListener("click", () => {
  ttcLocked = true;
  saveTtcData();
  renderTomorrowSection();
  showToast("Jadwal mingguan disimpan & dikunci!");
});

// Pengaturan Tema Gelap & Terang
const themeToggleBtn = document.getElementById("themeToggleBtn");
function applyTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("light-mode");
    themeToggleBtn.innerHTML = SVG_ICONS.moon;
    themeToggleBtn.title = "Beralih ke Tema Gelap";
  } else {
    document.body.classList.remove("light-mode");
    themeToggleBtn.innerHTML = SVG_ICONS.sun;
    themeToggleBtn.title = "Beralih ke Tema Terang";
  }
  localStorage.setItem("hcdt_theme", theme);
}

applyTheme(localStorage.getItem("hcdt_theme") || "dark");

themeToggleBtn.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light-mode");
  const nextTheme = isLight ? "dark" : "light";
  applyTheme(nextTheme);
  showToast(nextTheme === "light" ? "Tema Terang aktif" : "Tema Gelap aktif");
});

// DOM Elements
const cardsContainer = document.getElementById("cardsContainer");
const emptyBox = document.getElementById("emptyBox");
const activeFilterLabel = document.getElementById("activeFilterLabel");
const progressText = document.getElementById("progressText");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");

// Carousel Interaction
const carouselTrack = document.getElementById("carouselTrack");
const dotBtns = document.querySelectorAll(".dot-btn");

carouselTrack.addEventListener("scroll", () => {
  const idx = Math.round(carouselTrack.scrollLeft / carouselTrack.clientWidth);
  dotBtns.forEach((d, i) => d.classList.toggle("active", i === idx));
});

dotBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.dataset.slide);
    carouselTrack.scrollTo({ left: idx * carouselTrack.clientWidth, behavior: "smooth" });
  });
});

document.getElementById("goToCoursesBtn").addEventListener("click", () => {
  carouselTrack.scrollTo({ left: carouselTrack.clientWidth, behavior: "smooth" });
});

function updateCourseDropdownCounts() {
  const allModules = getAllModules();
  const countMap = {};
  allModules.forEach(m => {
    countMap[m.course] = (countMap[m.course] || 0) + 1;
  });
  document.querySelectorAll(".search-dd-item").forEach(btn => {
    const course = btn.dataset.ddCourse;
    const badge = btn.querySelector(".search-dd-badge");
    if (badge && course) {
      badge.textContent = `${countMap[course] || 0} Topik`;
    }
  });
}

function updateProgress() {
  const allModules = getAllModules();
  const validIds = new Set(allModules.map(m => m.id));
  const completedCount = studiedIds.filter(id => validIds.has(id)).length;
  progressText.textContent = `${completedCount} / ${allModules.length}`;
  updateCourseDropdownCounts();
}

function selectCourse(course, shouldScroll = true) {
  activeCourse = course;
  if (searchQuery) {
    searchQuery = "";
    searchInput.value = "";
    clearBtn.style.display = "none";
  }
  document.querySelectorAll(".subj-tile").forEach(t => {
    t.classList.toggle("active", t.dataset.course === course);
  });
  document.querySelectorAll(".course-cat-pill").forEach(pill => {
    pill.classList.toggle("active", pill.dataset.catCourse === course);
  });
  renderCards();
  if (shouldScroll) {
    if (typeof window.switchPortalSingleView === "function") {
      window.switchPortalSingleView("topik");
    } else {
      scrollToCardsSection();
    }
  }
}

document.querySelectorAll(".subj-tile").forEach(btn => {
  btn.addEventListener("click", () => selectCourse(btn.dataset.course, true));
});

function matchesCourseAlias(courseName, q) {
  if (!q) return true;
  const aliases = COURSE_ALIASES[courseName] || [];
  return aliases.some(alias => alias.startsWith(q) || (q.length >= 3 && (alias.includes(q) || q.includes(alias))));
}

let activeVideoModuleId = null;
let videoDockedInCard = false;
let isPvbMinimized = false;

function isMobilePhoneDevice() {
  const ua = navigator.userAgent || "";
  const isMobileUa = /Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const isSmallScreenTouch = (window.screen && window.screen.width > 0 && window.screen.width < 768) && (navigator.maxTouchPoints > 0 || "ontouchstart" in window);
  return Boolean(isMobileUa || isSmallScreenTouch);
}

// Mode laptop: min-width 900px dengan pointer non-sentuh/non-HP
function isLaptopMode() {
  if (isMobilePhoneDevice()) return false;
  const wideScreen = window.matchMedia("(min-width: 900px)").matches;
  const finePointer = window.matchMedia("(any-pointer: fine)").matches;
  const coarsePointer = window.matchMedia("(any-pointer: coarse)").matches;
  return Boolean(wideScreen && finePointer && !coarsePointer);
}

function syncDeviceViewportClasses() {
  const root = document.documentElement;
  if (!root) return;
  const mobile = isMobilePhoneDevice();
  const laptop = isLaptopMode();
  root.classList.toggle("mobile-phone-mode", mobile);
  root.classList.toggle("laptop-desktop-mode", laptop);
  root.classList.toggle("non-laptop-mode", !laptop);
}
syncDeviceViewportClasses();
window.addEventListener("resize", syncDeviceViewportClasses);

const pvbEl = document.getElementById("persistentVideoBar");
const pvbTitleEl = document.getElementById("pvbTitle");
const pvbYtLinkEl = document.getElementById("pvbYtLink");
const pvbVideoSlotEl = document.getElementById("pvbVideoSlot");
const pvbDockBtn = document.getElementById("pvbDockBtn");
const pvbCloseBtn = document.getElementById("pvbCloseBtn");
const pvbMinimizeBtn = document.getElementById("pvbMinimizeBtn");

function syncPvbMinimizeState() {
  if (!pvbEl) return;
  const activeBottom = pvbEl.classList.contains("active") && !videoDockedInCard;
  pvbEl.classList.toggle("pvb-minimized", Boolean(isPvbMinimized && activeBottom));
  document.body.classList.toggle("pvb-is-minimized", Boolean(isPvbMinimized && activeBottom));
  if (pvbMinimizeBtn) {
    pvbMinimizeBtn.textContent = isPvbMinimized ? "Tampilkan" : "Ciutkan";
  }
}

pvbMinimizeBtn?.addEventListener("click", e => {
  e.stopPropagation();
  isPvbMinimized = !isPvbMinimized;
  syncPvbMinimizeState();
});

function ensureVideoIframe(ytId, title) {
  let iframe = pvbVideoSlotEl.querySelector("iframe") || document.querySelector(`iframe[data-yt-id="${ytId}"]`);
  const targetSrc = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`;
  if (!iframe || iframe.dataset.ytId !== ytId) {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = `<iframe data-yt-id="${ytId}" src="${targetSrc}" title="${title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    iframe = wrapper.firstElementChild;
  }
  return iframe;
}

function resetAnchoredCardStyle() {
  if (!pvbEl) return;
  pvbEl.classList.remove("pvb-anchored-card");
  pvbEl.style.top = "";
  pvbEl.style.left = "";
  pvbEl.style.right = "";
  pvbEl.style.bottom = "";
  pvbEl.style.width = "";
  pvbEl.style.height = "";
  pvbEl.style.maxWidth = "";
}

function syncDockedCardPosition(item) {
  if (!pvbEl || !item || !videoDockedInCard) {
    resetAnchoredCardStyle();
    return;
  }
  const cardSlot = document.getElementById(`card-video-slot-${item.id}`);
  if (!cardSlot) {
    resetAnchoredCardStyle();
    return;
  }
  const rect = cardSlot.getBoundingClientRect();
  const isVisibleInViewport = rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
  if (isVisibleInViewport) {
    pvbEl.classList.add("active");
    pvbEl.classList.add("pvb-anchored-card");
    document.body.classList.remove("has-persistent-video");
    pvbEl.style.top = `${Math.round(rect.top)}px`;
    pvbEl.style.left = `${Math.round(rect.left)}px`;
    pvbEl.style.width = `${Math.round(rect.width)}px`;
    pvbEl.style.height = `${Math.round(rect.height)}px`;
    pvbEl.style.maxWidth = `${Math.round(rect.width)}px`;
  } else {
    resetAnchoredCardStyle();
    pvbEl.classList.add("active");
    document.body.classList.add("has-persistent-video");
  }
  syncPvbMinimizeState();
}

function placeVideoPlayer(item) {
  if (!item || !item.ytId) {
    resetAnchoredCardStyle();
    pvbEl.classList.remove("active");
    document.body.classList.remove("has-persistent-video");
    isPvbMinimized = false;
    syncPvbMinimizeState();
    pvbVideoSlotEl.innerHTML = "";
    return;
  }
  const iframe = ensureVideoIframe(item.ytId, item.title);
  pvbTitleEl.textContent = `${item.course} • ${item.title}`;
  pvbYtLinkEl.href = `https://www.youtube.com/watch?v=${item.ytId}`;

  // Pertahankan iframe tetap di pvbVideoSlotEl agar pemutaran tidak terhenti/reload saat tab Ringkasan/Istilah dibuka
  if (iframe.parentElement !== pvbVideoSlotEl) {
    pvbVideoSlotEl.innerHTML = "";
    pvbVideoSlotEl.appendChild(iframe);
  }

  if (videoDockedInCard) {
    pvbDockBtn.textContent = "Kunci di Bawah";
    syncDockedCardPosition(item);
  } else {
    resetAnchoredCardStyle();
    pvbEl.classList.add("active");
    document.body.classList.add("has-persistent-video");
    pvbDockBtn.textContent = "Pindah ke Kartu";
    syncPvbMinimizeState();
  }
}

window.undockVideoToBottom = function() {
  videoDockedInCard = false;
  if (activeVideoModuleId) {
    const item = getAllModules().find(m => m.id === activeVideoModuleId);
    placeVideoPlayer(item || null);
  }
};

window.addEventListener("scroll", () => {
  if (videoDockedInCard && activeVideoModuleId) {
    const item = getAllModules().find(m => m.id === activeVideoModuleId);
    if (item) syncDockedCardPosition(item);
  }
}, { passive: true });

window.addEventListener("resize", () => {
  if (videoDockedInCard && activeVideoModuleId) {
    const item = getAllModules().find(m => m.id === activeVideoModuleId);
    if (item) syncDockedCardPosition(item);
  }
});

pvbDockBtn.addEventListener("click", () => {
  videoDockedInCard = !videoDockedInCard;
  if (videoDockedInCard) {
    isPvbMinimized = false;
  }
  if (activeVideoModuleId) {
    openPanels[activeVideoModuleId] = videoDockedInCard ? "video" : (openPanels[activeVideoModuleId] || null);
  }
  renderCards();
});

pvbCloseBtn.addEventListener("click", () => {
  activeVideoModuleId = null;
  videoDockedInCard = false;
  isPvbMinimized = false;
  resetAnchoredCardStyle();
  pvbEl.classList.remove("active");
  document.body.classList.remove("has-persistent-video");
  syncPvbMinimizeState();
  pvbVideoSlotEl.innerHTML = "";
  renderCards();
});

// Kontrol Perbesar, Pojok, drag & resize khusus mode laptop (min-width: 900px dengan pointer non-sentuh/non-HP)
(function initLaptopFloatingVideoControls() {
  if (!pvbEl) return;

  const pvbHeaderEl = pvbEl.querySelector(".pvb-header");
  const pvbActionsEl = pvbEl.querySelector(".pvb-actions");

  const sizeBtn = document.createElement("button");
  sizeBtn.type = "button";
  sizeBtn.className = "weekly-toggle-btn pvb-laptop-only-btn";
  sizeBtn.id = "pvbResizeCycleBtn";
  sizeBtn.title = "Ubah ukuran jendela video (Kecil / Sedang / Besar)";
  sizeBtn.textContent = "Perbesar";

  const resetPosBtn = document.createElement("button");
  resetPosBtn.type = "button";
  resetPosBtn.className = "weekly-toggle-btn pvb-laptop-only-btn";
  resetPosBtn.id = "pvbResetPosBtn";
  resetPosBtn.title = "Kembalikan ke pojok kiri bawah";
  resetPosBtn.textContent = "Pojok";

  if (pvbActionsEl && pvbCloseBtn) {
    pvbActionsEl.insertBefore(sizeBtn, pvbCloseBtn);
    pvbActionsEl.insertBefore(resetPosBtn, pvbCloseBtn);
  }

  const resizeHandle = document.createElement("div");
  resizeHandle.className = "pvb-resize-handle pvb-laptop-only-handle";
  resizeHandle.title = "Tarik untuk memperbesar atau memperkecil";
  resizeHandle.innerHTML = "&#8599;";
  pvbEl.appendChild(resizeHandle);

  const SIZE_PRESETS = [
    { label: "Perbesar", width: 420 },
    { label: "Besar", width: 580 },
    { label: "Kecil", width: 290 }
  ];
  let sizeIdx = 0;

  function applyLaptopWidth(pxWidth) {
    if (!isLaptopMode()) return;
    const maxW = Math.max(260, window.innerWidth - 32);
    const clampedW = Math.min(Math.max(250, pxWidth), maxW);
    pvbEl.style.width = clampedW + "px";
    pvbEl.style.maxWidth = "calc(100vw - 24px)";
  }

  function resetToBottomLeft() {
    pvbEl.style.top = "auto";
    pvbEl.style.right = "auto";
    pvbEl.style.left = "18px";
    pvbEl.style.bottom = "72px";
    applyLaptopWidth(SIZE_PRESETS[sizeIdx].width);
  }

  sizeBtn.addEventListener("click", e => {
    e.stopPropagation();
    if (!isLaptopMode()) return;
    sizeIdx = (sizeIdx + 1) % SIZE_PRESETS.length;
    applyLaptopWidth(SIZE_PRESETS[sizeIdx].width);
    sizeBtn.textContent = SIZE_PRESETS[(sizeIdx + 1) % SIZE_PRESETS.length].label;
  });

  resetPosBtn.addEventListener("click", e => {
    e.stopPropagation();
    if (!isLaptopMode()) return;
    sizeIdx = 0;
    sizeBtn.textContent = SIZE_PRESETS[1].label;
    resetToBottomLeft();
  });

  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let origLeft = 18;
  let origTop = 0;

  pvbHeaderEl?.addEventListener("mousedown", e => {
    if (!isLaptopMode()) return;
    if (e.target.closest("button, a")) return;
    isDragging = true;
    const rect = pvbEl.getBoundingClientRect();
    origLeft = rect.left;
    origTop = rect.top;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    pvbEl.style.left = origLeft + "px";
    pvbEl.style.top = origTop + "px";
    pvbEl.style.right = "auto";
    pvbEl.style.bottom = "auto";
    pvbEl.classList.add("is-interacting");
    document.body.classList.add("pvb-dragging");
    e.preventDefault();
  });

  let isResizing = false;
  let resizeStartX = 0;
  let resizeStartY = 0;
  let origWidth = 420;
  let origBottom = 72;

  resizeHandle.addEventListener("mousedown", e => {
    if (!isLaptopMode()) return;
    isResizing = true;
    const rect = pvbEl.getBoundingClientRect();
    origWidth = rect.width;
    origLeft = rect.left;
    origBottom = window.innerHeight - rect.bottom;
    resizeStartX = e.clientX;
    resizeStartY = e.clientY;
    pvbEl.style.left = origLeft + "px";
    pvbEl.style.bottom = origBottom + "px";
    pvbEl.style.top = "auto";
    pvbEl.style.right = "auto";
    pvbEl.classList.add("is-interacting");
    document.body.classList.add("pvb-dragging");
    e.preventDefault();
    e.stopPropagation();
  });

  window.addEventListener("mousemove", e => {
    if (!isLaptopMode()) return;
    if (isDragging) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      const rect = pvbEl.getBoundingClientRect();
      const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
      const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
      const nextLeft = Math.min(Math.max(8, origLeft + dx), maxLeft);
      const nextTop = Math.min(Math.max(8, origTop + dy), maxTop);
      pvbEl.style.left = nextLeft + "px";
      pvbEl.style.top = nextTop + "px";
    } else if (isResizing) {
      const dx = e.clientX - resizeStartX;
      const dy = resizeStartY - e.clientY;
      const delta = Math.max(dx, dy);
      applyLaptopWidth(origWidth + delta);
    }
  });

  window.addEventListener("mouseup", () => {
    if (isDragging || isResizing) {
      isDragging = false;
      isResizing = false;
      pvbEl.classList.remove("is-interacting");
      document.body.classList.remove("pvb-dragging");
    }
  });

  window.addEventListener("resize", () => {
    if (!isLaptopMode()) {
      pvbEl.style.width = "";
      pvbEl.style.maxWidth = "";
      pvbEl.style.left = "";
      pvbEl.style.top = "";
      pvbEl.style.right = "";
      pvbEl.style.bottom = "";
    }
  });
})();

function formatSingleParagraphSummary(item) {
  const cleanSummary = (item.summary || "")
    .replace(/\s*\n+\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  const firstTerm = (item.glossary && item.glossary[0]) ? item.glossary[0].term : "";
  if (!firstTerm || cleanSummary.toLowerCase().includes(firstTerm.toLowerCase())) {
    return cleanSummary;
  }
  return `${cleanSummary} Pemahaman konsep ini diperkuat melalui penguasaan istilah kunci seperti ${firstTerm} agar penerapan rumus dan analisis kasus lebih tepat.`;
}

function getEnrichedGlossary(item) {
  const list = Array.isArray(item.glossary) ? [...item.glossary] : [];
  const courseDefaults = {
    "Dasar Teknik Elektro": [
      { term: "Tegangan (Volt)", def: "Beda potensial listrik antar dua titik yang mendorong pergerakan muatan dalam rangkaian." },
      { term: "Arus Listrik (Ampere)", def: "Laju aliran muatan listrik per satuan waktu melalui penampang penghantar." }
    ],
    "Kalkulus Dasar": [
      { term: "Limit Fungsi", def: "Nilai pendekatan suatu fungsi saat variabel bebas mendekati titik tertentu dari arah kiri maupun kanan." },
      { term: "Laju Perubahan", def: "Ukuran seberapa cepat nilai suatu fungsi berubah relatif terhadap perubahan variabel masukannya." }
    ],
    "Fisika": [
      { term: "Besaran Vektor", def: "Besaran fisis yang memiliki nilai (magnitudo) sekaligus arah dalam ruang." },
      { term: "Medan Listrik", def: "Wilayah di sekitar muatan listrik yang memberikan gaya elektrostatis pada muatan uji." }
    ],
    "Aljabar Linear": [
      { term: "Matriks", def: "Susunan bilangan atau simbol berbentuk baris dan kolom untuk memodelkan transformasi dan sistem persamaan." },
      { term: "Sistem Persamaan Linear (SPL)", def: "Kumpulan persamaan linear yang diselesaikan secara simultan untuk menentukan nilai variabel." }
    ],
    "Kimia": [
      { term: "Reaksi Redoks", def: "Proses kimia yang melibatkan pelepasan elektron (oksidasi) dan penerimaan elektron (reduksi)." },
      { term: "Sel Elektrokimia", def: "Perangkat yang mengaitkan reaksi kimia dengan energi listrik, seperti pada baterai atau sel volta." }
    ],
    "Pemrograman Dasar": [
      { term: "Algoritma", def: "Urutan langkah logis dan terstruktur untuk menyelesaikan masalah komputasi." },
      { term: "Variabel & Tipe Data", def: "Wadah penyimpanan nilai di memori program beserta jenis data yang dikelolanya." }
    ],
    "Basic English for International Communication (BEIC)": [
      { term: "Academic Vocabulary", def: "Kosakata formal dan teknis yang digunakan dalam komunikasi ilmiah maupun presentasi profesional." },
      { term: "Clarity & Coherence", def: "Kejelasan struktur kalimat dan keterkaitan antaride agar pesan mudah dipahami audiens global." }
    ],
    "Bahasa Indonesia": [
      { term: "EYD V", def: "Pedoman resmi tata bahasa, ejaan, tanda baca, dan penulisan istilah dalam bahasa Indonesia baku." },
      { term: "Kalimat Efektif", def: "Kalimat yang menyampaikan gagasan secara tepat, hemat kata, logis, dan sesuai kaidah." }
    ],
    "Pendidikan Kewarganegaraan (PKn)": [
      { term: "Konstitusi", def: "Hukum dasar tertulis maupun tidak tertulis yang menjadi landasan penyelenggaraan negara dan hak warga." },
      { term: "Identitas Nasional", def: "Karakter pembeda dan nilai bersama yang memperkuat persatuan bangsa di tengah arus globalisasi." }
    ]
  };

  const existingNames = new Set(list.map(g => (g.term || "").toLowerCase()));
  const extras = courseDefaults[item.course] || [];
  for (const ex of extras) {
    if (list.length >= 3) break;
    if (!existingNames.has(ex.term.toLowerCase())) {
      list.push(ex);
      existingNames.add(ex.term.toLowerCase());
    }
  }
  return list;
}

function renderCards() {
  const allModules = getAllModules();
  const q = searchQuery.trim().toLowerCase();
  const filtered = allModules.filter(item => {
    const matchCourse = activeCourse === "all" || item.course === activeCourse;
    const gText = (item.glossary || []).map(g => `${g.term} ${g.def}`).join(" ").toLowerCase();
    const matchQ = !q ||
      item.course.toLowerCase().includes(q) ||
      matchesCourseAlias(item.course, q) ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      (item.contributor || "").toLowerCase().includes(q) ||
      gText.includes(q);
    return matchCourse && matchQ;
  });

  visibleTopicIds = filtered.map(m => m.id);
  if (focusedTopicId && !visibleTopicIds.includes(focusedTopicId)) {
    focusedTopicId = null;
  }

  const activeFocusItem = focusedTopicId ? filtered.find(m => m.id === focusedTopicId) : null;
  const displayList = activeFocusItem ? [activeFocusItem] : filtered;

  document.body.classList.toggle("focus-mode", Boolean(activeFocusItem));

  const shortLabel = activeCourse === "all" ? "Semua" : activeCourse.split("(")[0].trim();
  if (activeFocusItem) {
    const idx = visibleTopicIds.indexOf(activeFocusItem.id);
    activeFilterLabel.textContent = `Fokus Topik (${idx + 1}/${visibleTopicIds.length})`;
    const prevBtn = document.getElementById("prevFocusBtn");
    const nextBtn = document.getElementById("nextFocusBtn");
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= visibleTopicIds.length - 1;
  } else {
    activeFilterLabel.textContent = `${shortLabel} (${filtered.length})`;
  }

  if (displayList.length === 0) {
    cardsContainer.innerHTML = "";
    emptyBox.style.display = "block";
    return;
  }

  emptyBox.style.display = "none";
  cardsContainer.innerHTML = displayList.map(item => {
    const isStudied = studiedIds.includes(item.id);
    const activeTab = openPanels[item.id] || null;
    const isPlayingThis = activeVideoModuleId === item.id;
    const canDelete = item.isCustom && (!currentUser || !item.uid || item.uid === currentUser.uid);
    const oneParaSummary = formatSingleParagraphSummary(item);
    const enrichedGlossary = getEnrichedGlossary(item);

    return `
      <article class="topic-card ${isStudied ? "studied" : ""}" id="card-${item.id}">
        <div class="card-meta">
          <span class="course-pill">${item.course}</span>
          <span class="week-label">${(item.week || "").replace(/^Pekan /i, "Materi")}${isStudied ? ` <span class="week-done-tag topic-check-badge" title="Topik sudah selesai dipelajari"><svg class="ic-tool ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> Selesai</span>` : ""}</span>
        </div>

        <h3 class="topic-title">${item.title}</h3>

        <div class="contributor-line">
          <span class="contributor-meta">${item.isCustom ? `⭐ Oleh: <b>${item.contributor || "Mahasiswa"}</b>` : `${SVG_ICONS.book} Kurasi RPS UNPAM`}</span>
          ${canDelete ? `<button type="button" class="del-custom-btn" onclick="deleteCustomVideo('${item.id}')">Hapus</button>` : ""}
        </div>

        <div class="tool-pills">
          <button type="button" class="tool-btn btn-video ${(activeTab === "video" || isPlayingThis) ? "active" : ""}" onclick="toggleDrawer('${item.id}', 'video')">
            ${SVG_ICONS.play} ${isPlayingThis ? "Video Aktif" : "Video"}
          </button>
          <button type="button" class="tool-btn btn-summary ${activeTab === "summary" ? "active" : ""}" onclick="toggleDrawer('${item.id}', 'summary')">
            ${SVG_ICONS.summary} Ringkasan
          </button>
          <button type="button" class="tool-btn btn-terms ${activeTab === "terms" ? "active" : ""}" onclick="toggleDrawer('${item.id}', 'terms')">
            ${SVG_ICONS.terms} Istilah
          </button>
        </div>

        <button type="button" class="btn-wa-share" onclick="shareToWhatsApp('${item.id}')">
          ${SVG_ICONS.whatsapp} Bagikan ke WhatsApp Kelas
        </button>

        <!-- Drawer 1: Video Player -->
        <div class="drawer ${activeTab === "video" ? "open" : ""}">
          <div class="video-box">
            <div class="video-topbar">
              <span>Pemutar YouTube</span>
              <div class="card-video-topbar-actions">
                <button type="button" class="mini-action" style="flex:0 1 auto; padding:4px 9px; font-size:11px;" onclick="undockVideoToBottom()">Kunci di Bawah</button>
                <a href="https://www.youtube.com/watch?v=${item.ytId}" target="_blank" rel="noopener noreferrer" class="ext-yt-link">${SVG_ICONS.external} Buka di YouTube</a>
              </div>
            </div>
            <div class="video-aspect" id="card-video-slot-${item.id}"></div>
          </div>
        </div>

        <!-- Drawer 2: Ringkasan Konsep (1 Paragraf) -->
        <div class="drawer ${activeTab === "summary" ? "open" : ""}">
          <div class="summary-panel">
            <div class="cpmk-badge">${item.cpmk}</div>
            <p class="summary-body">${oneParaSummary}</p>
            <div class="drawer-footer-btns">
              <button type="button" class="mini-action" onclick="copySummary('${item.id}')">${SVG_ICONS.copy} Salin</button>
              <button type="button" class="mini-action ${isStudied ? "done-active" : ""}" onclick="toggleStudied('${item.id}')">
                ${isStudied ? `${SVG_ICONS.check} Sudah Paham` : `${SVG_ICONS.square} Tandai Selesai`}
              </button>
            </div>
          </div>
        </div>

        <!-- Drawer 3: Glosarium Istilah Diperlengkap -->
        <div class="drawer ${activeTab === "terms" ? "open" : ""}">
          <div class="terms-panel">
            ${enrichedGlossary.map(g => `
              <div class="term-row">
                <strong>${g.term}</strong>
                <span>${g.def}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </article>
    `;
  }).join("");

  const playingItem = activeVideoModuleId ? allModules.find(m => m.id === activeVideoModuleId) : null;
  placeVideoPlayer(playingItem);
}

// Klik tombol "Video" mengunci pemutar di dasar layar; buka tab "Ringkasan" / "Istilah" mempertahankan video tetap aktif & menggulir halus agar terbaca penuh
window.toggleDrawer = function(id, tabName) {
  const item = getAllModules().find(m => m.id === id);
  if (tabName === "video") {
    if (activeVideoModuleId === id && !videoDockedInCard) {
      activeVideoModuleId = null;
      videoDockedInCard = false;
      openPanels[id] = null;
    } else {
      activeVideoModuleId = id;
      videoDockedInCard = false;
      isPvbMinimized = false;
      if (openPanels[id] === "video") {
        openPanels[id] = null;
      }
    }
    renderCards();
    return;
  }

  // Untuk tab "summary" atau "terms": toggle drawer tanpa menutup atau mereset video aktif
  const willOpen = openPanels[id] !== tabName;
  if (openPanels[id] === tabName) {
    openPanels[id] = null;
  } else {
    openPanels[id] = tabName;
    if (activeVideoModuleId === id && item) {
      videoDockedInCard = false;
    }
  }
  renderCards();

  if (willOpen) {
    setTimeout(() => {
      const cardEl = document.getElementById(`card-${id}`);
      const openDrawerEl = cardEl?.querySelector(".drawer.open");
      const targetEl = openDrawerEl || cardEl;
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const headerOffset = 78;
        const targetTop = window.scrollY + rect.top - headerOffset;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      }
    }, 60);
  }
};

window.copySummary = function(id) {
  const item = getAllModules().find(m => m.id === id);
  if (!item) return;
  navigator.clipboard.writeText(`${item.title}\n\n${item.summary}`).then(() => {
    showToast("Ringkasan disalin!");
  });
};

window.toggleStudied = function(id) {
  if (studiedIds.includes(id)) {
    studiedIds = studiedIds.filter(x => x !== id);
  } else {
    studiedIds.push(id);
    showToast("Ditandai selesai!");
  }
  localStorage.setItem("hcdt_studied_ids", JSON.stringify(studiedIds));
  updateProgress();
  renderCards();
  if (window.WatchTracker && typeof window.WatchTracker.renderHistorySummaryPanel === "function") {
    window.WatchTracker.renderHistorySummaryPanel();
  }
};

function executeSearchAndScroll() {
  searchQuery = searchInput.value;
  clearBtn.style.display = searchQuery ? "flex" : "none";
  if (searchQuery.trim() && activeCourse !== "all") {
    activeCourse = "all";
    document.querySelectorAll(".subj-tile").forEach(t => {
      t.classList.toggle("active", t.dataset.course === "all");
    });
  }
  renderCards();
  if (searchQuery.trim()) {
    searchInput.blur();
    setSearchBarRevealed(false);
    if (typeof window.switchPortalSingleView === "function") {
      window.switchPortalSingleView("topik");
    } else {
      scrollToCardsSection();
    }
  }
}

searchInput.addEventListener("input", e => {
  searchQuery = e.target.value;
  clearBtn.style.display = searchQuery ? "flex" : "none";
  if (searchQuery.trim() && activeCourse !== "all") {
    activeCourse = "all";
    document.querySelectorAll(".subj-tile").forEach(t => {
      t.classList.toggle("active", t.dataset.course === "all");
    });
  }
  renderCards();
});

searchInput.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    e.preventDefault();
    executeSearchAndScroll();
  }
});

document.getElementById("searchSubmitBtn").addEventListener("click", () => {
  executeSearchAndScroll();
});

clearBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  clearBtn.style.display = "none";
  renderCards();
  setSearchBarRevealed(false);
});

document.getElementById("resetFilterBtn").addEventListener("click", () => {
  searchQuery = "";
  searchInput.value = "";
  clearBtn.style.display = "none";
  selectCourse("all", false);
});

// Modal Testing HCDT
const feedbackModal = document.getElementById("feedbackModal");
const rekapList = document.getElementById("rekapList");
const rekapCountLabel = document.getElementById("rekapCountLabel");

function renderRespondents() {
  rekapCountLabel.textContent = `Rekap Responden (${respondents.length})`;
  if (respondents.length === 0) {
    rekapList.innerHTML = `<div style="color:var(--text-muted); font-style:italic;">Belum ada data responden.</div>`;
    return;
  }
  rekapList.innerHTML = respondents.map((r, i) => `
    <div class="rekap-item">
      <strong>${i + 1}. ${r.name}</strong> &bull; Rata-rata: ${r.avg}/5
      ${r.note ? `<br><span style="color:var(--text-muted);">"${r.note}"</span>` : ""}
    </div>
  `).join("");
}

document.getElementById("openModalBtn").addEventListener("click", () => {
  renderRespondents();
  feedbackModal.classList.add("open");
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  feedbackModal.classList.remove("open");
});

feedbackModal.addEventListener("click", e => {
  if (e.target === feedbackModal) feedbackModal.classList.remove("open");
});

document.getElementById("submitFeedbackBtn").addEventListener("click", () => {
  const name = document.getElementById("fbName").value.trim() || "Responden Anonim";
  const u1 = Number(document.getElementById("u1").value);
  const u2 = Number(document.getElementById("u2").value);
  const u3 = Number(document.getElementById("u3").value);
  const u4 = Number(document.getElementById("u4").value);
  const u5 = Number(document.getElementById("u5").value);
  const note = document.getElementById("fbNote").value.trim();
  const avg = ((u1 + u2 + u3 + u4 + u5) / 5).toFixed(2);

  respondents.push({ name, u1, u2, u3, u4, u5, avg, note });
  localStorage.setItem("hcdt_respondents", JSON.stringify(respondents));
  document.getElementById("fbName").value = "";
  document.getElementById("fbNote").value = "";
  renderRespondents();
  showToast("Penilaian tersimpan!");
});

document.getElementById("copyRekapBtn").addEventListener("click", () => {
  if (respondents.length === 0) return showToast("Belum ada data.");
  const totalAvg = (respondents.reduce((s, r) => s + Number(r.avg), 0) / respondents.length).toFixed(2);
  let out = `REKAP UJI KETERBACAAN HCDT (${respondents.length} Responden | Rata-rata: ${totalAvg}/5.00)\n`;
  respondents.forEach((r, i) => {
    out += `${i + 1}. ${r.name} [U1:${r.u1}, U2:${r.u2}, U3:${r.u3}, U4:${r.u4}, U5:${r.u5} | Avg:${r.avg}]${r.note ? ` - ${r.note}` : ""}\n`;
  });
  navigator.clipboard.writeText(out).then(() => showToast("Rekap disalin!"));
});

window.focusSingleTopic = function(id) {
  focusedTopicId = id;
  if (!openPanels[id]) {
    openPanels[id] = "summary";
  }
  renderCards();
  scrollToCardsSection();
};

window.exitFocusMode = function() {
  focusedTopicId = null;
  renderCards();
  scrollToCardsSection();
};

document.getElementById("exitFocusBtn").addEventListener("click", () => {
  window.exitFocusMode();
});

document.getElementById("prevFocusBtn").addEventListener("click", () => {
  const idx = visibleTopicIds.indexOf(focusedTopicId);
  if (idx > 0) {
    window.focusSingleTopic(visibleTopicIds[idx - 1]);
  }
});

document.getElementById("nextFocusBtn").addEventListener("click", () => {
  const idx = visibleTopicIds.indexOf(focusedTopicId);
  if (idx >= 0 && idx < visibleTopicIds.length - 1) {
    window.focusSingleTopic(visibleTopicIds[idx + 1]);
  }
});

cardsContainer.addEventListener("click", e => {
  if (!document.body.classList.contains("focus-mode")) {
    const card = e.target.closest(".topic-card");
    if (!card) return;
    if (e.target.closest("button, a, iframe, .drawer, .tool-pills, .btn-wa-share, .del-custom-btn")) return;
    const id = card.id.replace(/^card-/, "");
    if (id) {
      window.focusSingleTopic(id);
    }
  }
});

// Konfirmasi keamanan sebelum menghapus video custom agar tidak terhapus tidak sengaja
document.addEventListener("click", function(e) {
  const btn = e.target.closest("button, a, [role='button']");
  if (!btn) return;
  if (btn.dataset.confirmedDelete === "1") {
    delete btn.dataset.confirmedDelete;
    return;
  }
  const cls = (btn.className || "").toString().toLowerCase();
  if (cls.includes("del-custom-btn")) {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (window.confirm("Yakin ingin menghapus video rekomendasi ini?")) {
      btn.dataset.confirmedDelete = "1";
      btn.click();
    }
  }
}, true);

// Dropdown 9 Mata Kuliah di Menu Pencarian
const searchCourseDropdown = document.getElementById("searchCourseDropdown");
const searchBoxEl = document.querySelector(".search-box");

function openSearchDropdown() {
  if (searchCourseDropdown) {
    searchCourseDropdown.classList.add("open");
  }
}

function closeSearchDropdown() {
  if (searchCourseDropdown) {
    searchCourseDropdown.classList.remove("open");
  }
}

if (searchInput) {
  searchInput.addEventListener("focus", () => {
    if (!searchInput.value.trim()) {
      openSearchDropdown();
    }
  });
  searchInput.addEventListener("input", () => {
    if (!searchInput.value.trim()) {
      openSearchDropdown();
    } else {
      closeSearchDropdown();
    }
  });
}

document.querySelectorAll(".search-dd-item").forEach(itemBtn => {
  itemBtn.addEventListener("click", () => {
    const chosenCourse = itemBtn.dataset.ddCourse;
    if (!chosenCourse) return;
    document.querySelectorAll(".search-dd-item").forEach(b => b.classList.toggle("active", b === itemBtn));
    closeSearchDropdown();
    setSearchBarRevealed(false);
    selectCourse(chosenCourse, true);
  });
});

document.addEventListener("click", e => {
  const clickedSearchToggle = e.target.closest("#topQuickSearchBtn");
  if (searchBoxEl && !searchBoxEl.contains(e.target)) {
    closeSearchDropdown();
  }
  if (isSearchBarRevealed && searchWrapSection && !searchWrapSection.contains(e.target) && !clickedSearchToggle) {
    setSearchBarRevealed(false);
  }
});

// Interaksi Panduan Slide 2 & Slide 3
const mascotKhusnulImg = document.getElementById("mascotKhusnulImg");
const animeBubbleBtn = document.getElementById("animeBubbleBtn");
const khusnulLines = [
  "Pilih mata kuliah lewat kolom pencarian di atas, lalu pelajari video berdampingan dengan ringkasan konsep dan glosarium istilah.",
  "Tips belajar efektif: buka tab Ringkasan atau Istilah saat video diputar agar pemutar tetap mengunci di bagian bawah layar."
];
let khusnulIdx = 0;

function cycleKhusnulTip() {
  khusnulIdx = (khusnulIdx + 1) % khusnulLines.length;
  if (animeBubbleBtn) animeBubbleBtn.textContent = khusnulLines[khusnulIdx];
}

if (mascotKhusnulImg) mascotKhusnulImg.addEventListener("click", cycleKhusnulTip);
if (animeBubbleBtn) animeBubbleBtn.addEventListener("click", cycleKhusnulTip);

const mascotStefanusImg = document.getElementById("mascotStefanusImg");
const stefanusBubbleBtn = document.getElementById("stefanusBubbleBtn");
const stefanusLines = [
  "Kelola jadwal kuliah mingguan serta daftar tugas tiap mata kuliah dan salin pengingat langsung ke Google Tasks.",
  "Tips produktivitas: klik mata kuliah pada jadwal hari ini atau buka jadwal besok & hari lain lewat tombol di bagian bawah kartu hari ini."
];
let stefanusIdx = 0;

function cycleStefanusTip() {
  stefanusIdx = (stefanusIdx + 1) % stefanusLines.length;
  if (stefanusBubbleBtn) stefanusBubbleBtn.textContent = stefanusLines[stefanusIdx];
}

if (mascotStefanusImg) mascotStefanusImg.addEventListener("click", cycleStefanusTip);
if (stefanusBubbleBtn) stefanusBubbleBtn.addEventListener("click", cycleStefanusTip);

const guideJumpTopikBtn = document.getElementById("guideJumpTopikBtn");
if (guideJumpTopikBtn) {
  guideJumpTopikBtn.addEventListener("click", () => {
    if (typeof window.switchPortalSingleView === "function") {
      window.switchPortalSingleView("topik");
    } else {
      scrollToCardsSection();
    }
  });
}

// Tombol kembali dari Slide 4 ke Slide 1 (Beranda)
const qaBackSlideBtn = document.getElementById("qaBackSlideBtn");
if (qaBackSlideBtn && carouselTrack) {
  qaBackSlideBtn.addEventListener("click", () => {
    carouselTrack.scrollTo({ left: 0, behavior: "smooth" });
  });
}

// Filter kategori mata kuliah di beranda
document.querySelectorAll(".course-cat-pill").forEach(pill => {
  pill.addEventListener("click", () => {
    const chosenCat = pill.dataset.catCourse || "all";
    selectCourse(chosenCat, chosenCat !== "all");
  });
});

// Pintasan AI Eksternal & Pencarian Google Luas
const qaCourseFilter = document.getElementById("qaCourseFilter");
const qaQuestionInput = document.getElementById("qaQuestionInput");
const qaAskBtn = document.getElementById("qaAskBtn");
const qaAnswerBox = document.getElementById("qaAnswerBox");
const qaQuickChipsBox = document.getElementById("qaQuickChips");
const copyPromptForAiBtn = document.getElementById("copyPromptForAiBtn");

const COURSE_QUICK_CHIPS = {
  all: [
    { q: "hukum ohm dan kirchhoff", label: "Hukum Ohm & KCL/KVL" },
    { q: "limit fungsi dan turunan", label: "Limit & Turunan" },
    { q: "sel volta redoks elektrolisis baterai", label: "Sel Volta & Redoks" },
    { q: "percabangan perulangan algoritma python", label: "Algoritma & Loop Python" },
    { q: "eyd kalimat efektif", label: "EYD V & Kalimat Efektif" }
  ],
  "Dasar Teknik Elektro": [
    { q: "hukum ohm tegangan arus hambatan", label: "Hukum Ohm & Tegangan" },
    { q: "hukum kirchhoff kcl kvl rangkaian", label: "Kirchhoff (KCL & KVL)" },
    { q: "resistor seri paralel daya listrik", label: "Resistor & Daya Listrik" }
  ],
  "Kalkulus Dasar": [
    { q: "limit fungsi pendekatan kontinu", label: "Limit Fungsi" },
    { q: "turunan diferensial laju perubahan", label: "Turunan & Laju Perubahan" },
    { q: "nilai mutlak pertidaksamaan", label: "Nilai Mutlak & Pertidaksamaan" }
  ],
  "Fisika": [
    { q: "besaran vektor resultan arah", label: "Besaran Vektor" },
    { q: "hukum coulomb medan listrik", label: "Coulomb & Medan Listrik" },
    { q: "hukum gauss fluks elektrostatis", label: "Hukum Gauss & Fluks" }
  ],
  "Aljabar Linear": [
    { q: "matriks baris kolom transpos", label: "Operasi Matriks" },
    { q: "sistem persamaan linear spl", label: "Sistem Persamaan Linear" },
    { q: "eliminasi gauss jordan", label: "Eliminasi Gauss-Jordan" }
  ],
  "Kimia": [
    { q: "sel volta potensial sel baterai", label: "Sel Volta & Baterai" },
    { q: "reaksi redoks oksidasi reduksi", label: "Reaksi Redoks" },
    { q: "elektrolisis sel elektrokimia", label: "Elektrolisis" }
  ],
  "Pemrograman Dasar": [
    { q: "algoritma flowchart langkah logis", label: "Algoritma & Flowchart" },
    { q: "variabel tipe data python", label: "Variabel & Tipe Data" },
    { q: "percabangan perulangan loop python", label: "Percabangan & Loop Python" }
  ],
  "Basic English for International Communication (BEIC)": [
    { q: "academic vocabulary komunikasi ilmiah", label: "Academic Vocabulary" },
    { q: "presentation clarity coherence", label: "Clarity & Presentation" },
    { q: "tenses grammar communication", label: "Grammar & Communication" }
  ],
  "Bahasa Indonesia": [
    { q: "eyd ejaan tanda baca baku", label: "EYD V & Ejaan Baku" },
    { q: "kalimat efektif koherensi", label: "Kalimat Efektif" },
    { q: "paragraf gagasan utama", label: "Struktur Paragraf" }
  ],
  "Pendidikan Kewarganegaraan (PKn)": [
    { q: "konstitusi uud hak kewajiban", label: "Konstitusi & UUD" },
    { q: "identitas nasional integrasi", label: "Identitas Nasional" },
    { q: "demokrasi pancasila warga negara", label: "Demokrasi & Pancasila" }
  ]
};

// escapeQaHtml didefinisikan di bagian atas file

function buildGoogleSearchQuery(topicText, courseValue) {
  const cleanTopic = (topicText || "").trim();
  const cleanCourse = courseValue && courseValue !== "all" ? courseValue.split("(")[0].trim() : "";
  if (cleanTopic && cleanCourse) {
    return `${cleanCourse} ${cleanTopic}`;
  }
  if (cleanTopic) {
    return `${cleanTopic} kuliah`;
  }
  if (cleanCourse) {
    return `${cleanCourse} materi kuliah penjelasan contoh soal`;
  }
  return "materi kuliah teknik elektro penjelasan contoh soal";
}

function openGoogleBroadSearch(topicText, courseValue) {
  const queryStr = buildGoogleSearchQuery(topicText, courseValue);
  const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(queryStr)}`;
  window.open(googleUrl, "_blank", "noopener,noreferrer");
  if (qaAnswerBox) {
    qaAnswerBox.innerHTML = `
      <div class="qa-result-card">
        <div class="qa-result-meta">
          <span>PENCARIAN GOOGLE DIBUKA</span>
          <span>${escapeQaHtml(courseValue && courseValue !== "all" ? courseValue : "Semua Matkul")}</span>
        </div>
        <div class="qa-result-title">Kueri: "${escapeQaHtml(queryStr)}"</div>
        <div class="qa-result-body">
          Hasil pencarian topik luas dibuka di tab Google baru. Jika tab terblokir oleh browser, klik tombol di bawah ini.
        </div>
        <div class="qa-result-actions">
          <a href="${escapeQaHtml(googleUrl)}" target="_blank" rel="noopener noreferrer" class="qa-google-link">Buka Hasil di Google</a>
        </div>
      </div>
    `;
  }
}

function buildQuickChipsForCourse(courseValue) {
  if (!qaQuickChipsBox) return;
  const list = COURSE_QUICK_CHIPS[courseValue] || COURSE_QUICK_CHIPS.all;
  qaQuickChipsBox.innerHTML = list.map(item =>
    `<button type="button" class="qa-chip" data-q="${escapeQaHtml(item.q)}">${escapeQaHtml(item.label)}</button>`
  ).join("");
  qaQuickChipsBox.querySelectorAll(".qa-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const presetQ = chip.dataset.q || "";
      if (qaQuestionInput) qaQuestionInput.value = presetQ;
      openGoogleBroadSearch(presetQ, qaCourseFilter ? qaCourseFilter.value : "all");
    });
  });
}

if (qaAskBtn) {
  qaAskBtn.addEventListener("click", () => {
    openGoogleBroadSearch(qaQuestionInput?.value || "", qaCourseFilter ? qaCourseFilter.value : "all");
  });
}

if (qaQuestionInput) {
  qaQuestionInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      openGoogleBroadSearch(qaQuestionInput.value || "", qaCourseFilter ? qaCourseFilter.value : "all");
    }
  });
}

if (qaCourseFilter) {
  qaCourseFilter.addEventListener("change", () => {
    const chosenCourse = qaCourseFilter.value || "all";
    buildQuickChipsForCourse(chosenCourse);
  });
}

if (copyPromptForAiBtn) {
  copyPromptForAiBtn.addEventListener("click", () => {
    const topicText = (qaQuestionInput?.value || "").trim() || "konsep utama pertemuan ini";
    const courseVal = qaCourseFilter && qaCourseFilter.value !== "all" ? qaCourseFilter.value : "mata kuliah";
    const promptText = `Jelaskan secara jelas dan ringkas mengenai "${topicText}" pada ${courseVal}, sertakan definisi, rumus/kaidah penting, dan 1 contoh penerapan.`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(promptText).then(() => {
        showToast("Prompt disalin! Siap ditempel ke Gemini / AI lain");
      }).catch(() => {
        showToast("Gagal menyalin otomatis");
      });
    }
  });
}

buildQuickChipsForCourse(qaCourseFilter ? qaCourseFilter.value : "all");

// Salin Bukti Rekap Tontonan Video
const copyWatchProofBtn = document.getElementById("copyWatchProofBtn");
if (copyWatchProofBtn) {
  copyWatchProofBtn.addEventListener("click", async () => {
    if (!window.WatchTracker || typeof window.WatchTracker.copyProofSummary !== "function") {
      showToast("Bukti rekap belum tersedia.");
      return;
    }
    const ok = await window.WatchTracker.copyProofSummary();
    showToast(ok ? "Bukti rekap tontonan disalin!" : "Belum ada data tontonan untuk disalin.");
  });
}
document.getElementById("ttcInlineSaveBtn")?.addEventListener("click", () => {
  document.getElementById("ttcSaveLockBtn")?.click();
});
document.getElementById("ttcInlineEditBtn")?.addEventListener("click", () => {
  document.getElementById("ttcEditToggleBtn")?.click();
});
renderTomorrowSection();
updateAuthUI();
updateProgress();
renderCards();

// State & helper toggle bar pencarian dari tombol Cari di topbar
let isSearchBarRevealed = false;
const searchWrapSection = document.querySelector(".search-wrap");

function setSearchBarRevealed(revealed, shouldFocus = false) {
  isSearchBarRevealed = Boolean(revealed);
  const topSearchBtn = document.getElementById("topQuickSearchBtn");
  if (topSearchBtn) {
    topSearchBtn.classList.toggle("active", isSearchBarRevealed);
    topSearchBtn.setAttribute("aria-expanded", String(isSearchBarRevealed));
  }
  if (!searchWrapSection) return;

  searchWrapSection.classList.toggle("is-revealed", isSearchBarRevealed);
  searchWrapSection.classList.toggle("sv-hidden", !isSearchBarRevealed);

  if (isSearchBarRevealed && shouldFocus && searchInput) {
    setTimeout(() => {
      searchInput.focus();
      if (!searchInput.value.trim()) {
        openSearchDropdown();
      }
    }, 80);
  } else if (!isSearchBarRevealed) {
    closeSearchDropdown();
    searchInput?.blur();
  }
}

// ============================================================
// YMUSIC SINGLE-VIEW, DRAWER (A-KURASI v25) & GRUP KELAS SYNC
// ============================================================
(function initYMusicSingleViewAndClassGroups() {
  const ACTIVE_GROUP_KEY = "hcdt_active_group_id";
  const VALID_VIEWS = ["beranda", "topik", "jadwal", "grup", "tanya-ai", "riwayat"];
  const VIEW_TITLES = {
    beranda: "Beranda",
    topik: "Topik Pembelajaran",
    jadwal: "Jadwal & Tugas",
    grup: "Grup Kelas",
    "tanya-ai": "Tanya AI",
    riwayat: "Riwayat Tontonan"
  };

  let currentSingleView = "beranda";
  let loaderTimer = null;

  let myGroups = [];
  let activeGroupId = localStorage.getItem(ACTIVE_GROUP_KEY) || "";
  let activeGroupTasks = [];
  let activeGroupBroadcasts = [];
  let isGroupWaDrawerOpen = false;
  let unsubGroups = null;
  let unsubTasks = null;
  let unsubBroadcasts = null;
  let isInitialTaskLoad = true;
  let isInitialBroadcastLoad = true;

  window.handleDrawerLogoError = function(imgEl) {
    if (!imgEl) return;
    const altList = (imgEl.dataset.altSrcs || "")
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
    const idx = Number(imgEl.dataset.altIdx || "0");
    if (idx < altList.length) {
      imgEl.dataset.altIdx = String(idx + 1);
      imgEl.src = altList[idx];
    } else {
      imgEl.closest(".drawer-logo-slot")?.classList.add("is-fallback");
    }
  };

  const loaderEl = document.getElementById("singleViewLoader");
  const authBarEl = document.querySelector(".auth-bar");
  const searchWrapEl = document.querySelector(".search-wrap");
  const carouselEl = document.querySelector(".carousel-section");
  const jadwalEl = document.getElementById("tomorrowScheduleCard");
  const grupEl = document.getElementById("groupClassViewSection");
  const tanyaAiEl = document.getElementById("tanyaAiViewSection");
  const riwayatEl = document.getElementById("watchHistorySection");
  const courseCatBarEl = document.getElementById("courseCategoryBar");
  const topikHeadEl = document.getElementById("topikSectionHead");
  const focusToolbarEl = document.getElementById("focusToolbar");
  const cardsEl = document.getElementById("cardsContainer");
  const emptyEl = document.getElementById("emptyBox");

  const drawerEl = document.getElementById("navDrawer");
  const drawerBackdropEl = document.getElementById("navDrawerBackdrop");
  const pageTitleEl = document.getElementById("ymusicActivePageTitle");

  function openDrawer() {
    drawerEl?.classList.add("open");
    drawerBackdropEl?.classList.add("open");
    drawerBackdropEl?.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    drawerEl?.classList.remove("open");
    drawerBackdropEl?.classList.remove("open");
    drawerBackdropEl?.setAttribute("aria-hidden", "true");
  }

  function triggerTransitionLoader(elementsToAnimate) {
    if (loaderEl) {
      loaderEl.classList.remove("loading");
      void loaderEl.offsetWidth;
      loaderEl.classList.add("loading");
      clearTimeout(loaderTimer);
      loaderTimer = setTimeout(() => {
        loaderEl.classList.remove("loading");
      }, 240);
    }
    elementsToAnimate.forEach(el => {
      if (!el || el.classList.contains("sv-hidden")) return;
      el.classList.remove("sv-animate-in");
      void el.offsetWidth;
      el.classList.add("sv-animate-in");
    });
  }

  function setGroupVisible(elements, visible) {
    elements.forEach(el => {
      if (!el) return;
      el.classList.toggle("sv-hidden", !visible);
    });
  }

  function syncNavActiveStates(viewKey) {
    document.querySelectorAll("#ymusicMainTabs .ymusic-main-tab").forEach(btn => {
      const isAct = btn.dataset.svTab === viewKey;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
    document.querySelectorAll("#bottomTaskbar .taskbar-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.nav === viewKey);
    });
    document.querySelectorAll("#navDrawer .drawer-nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.drawerView === viewKey);
    });
    if (pageTitleEl) {
      pageTitleEl.textContent = VIEW_TITLES[viewKey] || "A-KURASI";
    }
  }

  function switchSingleView(viewKey, options = {}) {
    if (!VALID_VIEWS.includes(viewKey)) return;
    currentSingleView = viewKey;
    syncNavActiveStates(viewKey);

    const isBeranda = viewKey === "beranda";
    const isTopik = viewKey === "topik";
    const isJadwal = viewKey === "jadwal";
    const isGrup = viewKey === "grup";
    const isTanyaAi = viewKey === "tanya-ai";
    const isRiwayat = viewKey === "riwayat";

    const sectionTanyaAi = document.getElementById("tanyaAiViewSection") || tanyaAiEl;
    setGroupVisible([authBarEl], isBeranda);
    if (!isBeranda && !isTopik && isSearchBarRevealed) {
      setSearchBarRevealed(false);
    }
    setGroupVisible([searchWrapEl], isSearchBarRevealed && (isBeranda || isTopik));
    setGroupVisible([carouselEl], isBeranda);
    setGroupVisible([jadwalEl], isJadwal);
    setGroupVisible([grupEl], isGrup);
    setGroupVisible([sectionTanyaAi], isTanyaAi);
    if (sectionTanyaAi) {
      sectionTanyaAi.style.display = isTanyaAi ? "block" : "none";
    }
    setGroupVisible([riwayatEl], isRiwayat);
    setGroupVisible([courseCatBarEl, topikHeadEl, focusToolbarEl, cardsEl, emptyEl], isTopik);

    if (isRiwayat && riwayatEl) {
      riwayatEl.classList.remove("collapsed");
      const toggleBtn = document.getElementById("watchHistoryToggleBtn");
      const toggleLabel = document.getElementById("watchHistoryToggleLabel");
      if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");
      if (toggleLabel) toggleLabel.textContent = "Tutup";
      if (window.WatchTracker && typeof window.WatchTracker.renderHistorySummaryPanel === "function") {
        window.WatchTracker.renderHistorySummaryPanel();
      }
    }

    if (isGrup) {
      updateGroupHeaderUI();
      renderClassTasks();
    }

    if (isTopik && typeof renderCards === "function") {
      renderCards();
    }

    const activeSectionMap = {
      beranda: [authBarEl, searchWrapEl, carouselEl],
      topik: [searchWrapEl, courseCatBarEl, topikHeadEl, cardsEl, emptyEl],
      jadwal: [jadwalEl],
      grup: [grupEl],
      "tanya-ai": [tanyaAiEl],
      riwayat: [riwayatEl]
    };

    triggerTransitionLoader(activeSectionMap[viewKey] || []);

    if (options.scrollTop !== false) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  window.switchPortalSingleView = switchSingleView;
  window.getPortalSingleView = () => currentSingleView;

  document.querySelectorAll("#jadwalSubTabs .ymusic-subtab").forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.jadwalSub;
      document.querySelectorAll("#jadwalSubTabs .ymusic-subtab").forEach(b => b.classList.toggle("active", b === btn));

      if (mode === "today") {
        showOtherDays = false;
        showAllSchedules = false;
        ttcLocked = true;
      } else if (mode === "other") {
        showOtherDays = true;
        showAllSchedules = false;
        ttcLocked = true;
      } else if (mode === "all") {
        showOtherDays = false;
        showAllSchedules = true;
        ttcLocked = true;
      } else if (mode === "edit") {
        showOtherDays = false;
        showAllSchedules = false;
        ttcLocked = false;
      }
      renderTomorrowSection();
    });
  });

  document.querySelectorAll("#groupSubTabs .ymusic-subtab").forEach(btn => {
    btn.addEventListener("click", () => {
      const sub = btn.dataset.groupSub;
      document.querySelectorAll("#groupSubTabs .ymusic-subtab").forEach(b => b.classList.toggle("active", b === btn));
      if (sub === "tasks") {
        document.getElementById("classTasksPanel")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else if (sub === "manage") {
        document.getElementById("openGroupModalBtn")?.click();
      } else if (sub === "create-task") {
        document.getElementById("openAdminTaskModalBtn")?.click();
      }
    });
  });

  document.querySelectorAll("#ymusicMainTabs .ymusic-main-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.svTab;
      if (target === "beranda" && typeof carouselTrack !== "undefined" && carouselTrack) {
        carouselTrack.scrollTo({ left: 0, behavior: "smooth" });
      }
      if (target === "topik" && typeof focusedTopicId !== "undefined") {
        focusedTopicId = null;
      }
      switchSingleView(target);
    });
  });

  document.getElementById("bottomTaskbar")?.addEventListener("click", e => {
    if (e.target.closest("#taskbarAddVideoBtn")) return;
    const btn = e.target.closest(".taskbar-btn");
    if (!btn) return;
    const target = btn.dataset.nav;
    if (!target) return;
    if (target === "beranda" && typeof carouselTrack !== "undefined" && carouselTrack) {
      carouselTrack.scrollTo({ left: 0, behavior: "smooth" });
    }
    if (target === "topik" && typeof focusedTopicId !== "undefined") {
      focusedTopicId = null;
    }
    switchSingleView(target);
  });

  document.getElementById("openDrawerBtn")?.addEventListener("click", openDrawer);
  document.getElementById("closeDrawerBtn")?.addEventListener("click", closeDrawer);
  drawerBackdropEl?.addEventListener("click", closeDrawer);

  document.querySelectorAll("#navDrawer .drawer-nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.drawerView;
      closeDrawer();
      if (target) switchSingleView(target);
    });
  });

  document.getElementById("topQuickSearchBtn")?.addEventListener("click", () => {
    const nextState = !isSearchBarRevealed;
    if (nextState && currentSingleView !== "beranda" && currentSingleView !== "topik") {
      setSearchBarRevealed(true, false);
      switchSingleView("topik");
      setSearchBarRevealed(true, true);
      return;
    }
    setSearchBarRevealed(nextState, nextState);
  });

  document.getElementById("drawerAddVideoBtn")?.addEventListener("click", () => {
    closeDrawer();
    document.getElementById("openAddVideoBtn")?.click();
  });

  document.getElementById("drawerGroupManageBtn")?.addEventListener("click", () => {
    closeDrawer();
    switchSingleView("grup");
    setTimeout(() => document.getElementById("openGroupModalBtn")?.click(), 120);
  });

  document.getElementById("drawerRespondentBtn")?.addEventListener("click", () => {
    closeDrawer();
    document.getElementById("openModalBtn")?.click();
  });

  document.getElementById("drawerThemeBtn")?.addEventListener("click", () => {
    closeDrawer();
    document.getElementById("themeToggleBtn")?.click();
  });

  function generateGroupCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "ELK-";
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  function getActiveGroup() {
    return myGroups.find(g => g.id === activeGroupId) || null;
  }

  function updateGroupBadges(count) {
    const badgeEl = document.getElementById("classTaskCountBadge");
    const mainTabBadge = document.getElementById("mainTabGroupBadge");
    const taskbarBadge = document.getElementById("taskbarGroupBadge");
    const drawerSub = document.getElementById("drawerGroupBadgeText");

    const strCount = String(count);
    if (badgeEl) badgeEl.textContent = strCount;
    if (mainTabBadge) {
      mainTabBadge.textContent = strCount;
      mainTabBadge.style.display = count > 0 ? "inline-flex" : "none";
    }
    if (taskbarBadge) {
      taskbarBadge.textContent = strCount;
      taskbarBadge.style.display = count > 0 ? "inline-flex" : "none";
    }
    if (drawerSub) {
      drawerSub.textContent = count > 0 ? `${count} Info Tugas` : "Info & Tugas Kelas";
    }
  }

  function updateDrawerAuthInfo(user) {
    const dName = document.getElementById("drawerUserName");
    const dSub = document.getElementById("drawerUserSub");
    if (!dName || !dSub) return;
    if (user) {
      dName.textContent = user.displayName || "Pengguna Google";
      dSub.textContent = user.email || "Terhubung ke sinkronisasi awan";
    } else {
      dName.textContent = "Mode Tamu";
      dSub.textContent = "Masuk Google untuk sinkronisasi & grup kelas";
    }
  }

  async function markGroupItemsAsRead() {
    const grp = getActiveGroup();
    if (!db || !currentUser || !grp) return;
    const uid = currentUser.uid;
    const readerInfo = {
      name: currentUser.displayName || currentUser.email?.split("@")[0] || "Anggota",
      readAt: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
    };

    for (const msg of activeGroupBroadcasts) {
      if (!msg.readBy || !msg.readBy[uid]) {
        updateDoc(doc(db, "study_groups", grp.id, "broadcasts", msg.id), {
          [`readBy.${uid}`]: readerInfo
        }).catch(() => {});
      }
    }

    for (const t of activeGroupTasks) {
      if (!t.readBy || !t.readBy[uid]) {
        updateDoc(doc(db, "study_groups", grp.id, "tasks", t.id), {
          [`readBy.${uid}`]: readerInfo
        }).catch(() => {});
      }
    }
  }

  function openReadReceiptModal(titleLabel, readByMap = {}, memberStatusMap = {}) {
    const modal = document.getElementById("readReceiptModal");
    const titleEl = document.getElementById("readReceiptTitle");
    const subEl = document.getElementById("readReceiptSub");
    const listEl = document.getElementById("readReceiptList");
    if (!modal || !listEl) return;

    const entries = Object.entries(readByMap || {});
    if (titleEl) titleEl.innerHTML = "&#128065;&#65039; Riwayat Dibaca &amp; Progres Anggota";
    if (subEl) subEl.textContent = `${titleLabel} • Total dibaca: ${entries.length} orang`;

    const statusLabels = {
      done: "Done ✅",
      belum: "Belum nih",
      progres: "On progres"
    };

    if (entries.length === 0) {
      listEl.innerHTML = `<div style="font-size:12px;color:var(--text-muted);padding:8px 0;">Belum ada anggota yang membuka pesan/tugas ini.</div>`;
    } else {
      listEl.innerHTML = entries.map(([uid, info]) => {
        const stKey = memberStatusMap?.[uid]?.status || "";
        const stText = statusLabels[stKey] || "Dibaca";
        return `
          <div class="read-receipt-row">
            <div>
              <div style="font-weight:800;color:var(--text);">${escapeQaHtml(info.name || "Anggota")}</div>
              <div style="font-size:11px;color:var(--text-muted);">Dibaca: ${escapeQaHtml(info.readAt || "-")}</div>
            </div>
            <span class="read-receipt-badge">${escapeQaHtml(stText)}</span>
          </div>
        `;
      }).join("");
    }
    modal.classList.add("open");
  }

  function syncGroupWaDrawerUI() {
    const barEl = document.getElementById("groupBar");
    const drawerBox = document.getElementById("groupWaChatDrawer");
    const hintEl = document.getElementById("groupExpandHint");
    const adminComposer = document.getElementById("groupWaAdminComposer");
    const memberNote = document.getElementById("groupWaMemberReadOnlyNote");
    if (!barEl || !drawerBox) return;

    barEl.classList.toggle("is-expanded", isGroupWaDrawerOpen);
    barEl.setAttribute("aria-expanded", String(isGroupWaDrawerOpen));
    drawerBox.style.display = isGroupWaDrawerOpen ? "block" : "none";
    if (hintEl) {
      hintEl.textContent = isGroupWaDrawerOpen
        ? "Ruang broadcast aktif • Ketuk Tutup Chat untuk meringkas"
        : "Ketuk papan ini untuk membuka ruang chat broadcast kelas";
    }

    if (isGroupWaDrawerOpen) {
      markGroupItemsAsRead();
    }

    const grp = getActiveGroup();
    const isAdmin = Boolean(currentUser && grp && grp.adminUid === currentUser.uid);
    if (adminComposer) adminComposer.style.display = isAdmin ? "block" : "none";
    if (memberNote) {
      if (!currentUser || !grp) {
        memberNote.style.display = "block";
        memberNote.textContent = "Masuk Google & pilih grup kelas di ikon gear pojok kanan atas untuk melihat broadcast.";
      } else if (isAdmin) {
        memberNote.style.display = "none";
      } else {
        memberNote.style.display = "block";
        memberNote.textContent = "Mode Anggota: Tandai progres Anda (Done ✅ / Belum nih / On progres) pada kartu di atas.";
      }
    }
  }

  function renderGroupBroadcastMessages() {
    const listEl = document.getElementById("groupWaMessagesList");
    if (!listEl) return;
    const grp = getActiveGroup();
    if (!currentUser || !grp) {
      listEl.innerHTML = `<div class="group-wa-empty">Pilih atau buat grup melalui ikon gear (pengaturan) di pojok kanan atas.</div>`;
      return;
    }
    if (activeGroupBroadcasts.length === 0) {
      listEl.innerHTML = `<div class="group-wa-empty">Belum ada pesan broadcast di grup <b>${escapeQaHtml(grp.name)}</b>.</div>`;
      return;
    }
    const isAdmin = grp.adminUid === currentUser.uid;
    const uid = currentUser.uid;

    listEl.innerHTML = activeGroupBroadcasts.map(msg => {
      const timeLabel = msg.createdAt?.toDate
        ? msg.createdAt.toDate().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
        : "Baru saja";
      const myStatus = msg.memberStatus?.[uid]?.status || "";
      const readCount = Object.keys(msg.readBy || {}).length;

      return `
        <div class="group-wa-bubble">
          <div class="group-wa-bubble-head">
            <span class="group-wa-sender">${escapeQaHtml(msg.senderName || "Admin Kelas")} &bull; ${escapeQaHtml(msg.course || "Info Kelas")}</span>
            <span class="group-wa-time">${escapeQaHtml(timeLabel)}</span>
          </div>
          <div class="group-wa-bubble-text">${escapeQaHtml(msg.text || "").replace(/\n/g, "<br>")}</div>
          ${msg.deadline ? `<div class="group-wa-deadline">&#9200; Deadline: ${escapeQaHtml(msg.deadline)}</div>` : ""}

          <div class="member-status-bar">
            <button type="button" class="status-chip-btn ${myStatus === "done" ? "active" : ""}" data-bc-status="done" data-bc-id="${escapeQaHtml(msg.id)}">Done ✅</button>
            <button type="button" class="status-chip-btn ${myStatus === "belum" ? "active" : ""}" data-bc-status="belum" data-bc-id="${escapeQaHtml(msg.id)}">Belum nih</button>
            <button type="button" class="status-chip-btn ${myStatus === "progres" ? "active" : ""}" data-bc-status="progres" data-bc-id="${escapeQaHtml(msg.id)}">On progres</button>
          </div>

          <div class="group-wa-bubble-actions">
            <button type="button" class="ct-btn" data-save-broadcast-personal="${escapeQaHtml(msg.id)}">+ Simpan ke Tugas Saya</button>
            <button type="button" class="ct-btn wa-share-mini" data-share-broadcast="${escapeQaHtml(msg.id)}">&#128172; Share WA</button>
            ${isAdmin ? `<button type="button" class="ct-btn read-receipt-btn" data-view-bc-reads="${escapeQaHtml(msg.id)}">&#128065;&#65039; Dibaca (${readCount})</button>` : ""}
            ${isAdmin ? `<button type="button" class="ct-btn del" data-del-broadcast="${escapeQaHtml(msg.id)}">Hapus</button>` : ""}
          </div>
        </div>
      `;
    }).join("");
    listEl.scrollTop = listEl.scrollHeight;
  }

  function getTimestampMillisSafe(tsVal) {
    if (!tsVal) return Date.now();
    if (typeof tsVal.toMillis === "function") return tsVal.toMillis();
    if (typeof tsVal.seconds === "number") return tsVal.seconds * 1000;
    const parsed = Date.parse(tsVal);
    return Number.isNaN(parsed) ? Date.now() : parsed;
  }

  function listenGroupBroadcasts(groupId) {
    if (unsubBroadcasts) {
      unsubBroadcasts();
      unsubBroadcasts = null;
    }
    activeGroupBroadcasts = [];
    isInitialBroadcastLoad = true;
    if (!groupId || !db) {
      renderGroupBroadcastMessages();
      return;
    }

    const qMsgs = collection(db, "study_groups", groupId, "broadcasts");

    unsubBroadcasts = onSnapshot(qMsgs, { includeMetadataChanges: true }, snapshot => {
      const prevIds = new Set(activeGroupBroadcasts.map(m => m.id));
      const items = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      items.sort((a, b) => getTimestampMillisSafe(a.createdAt) - getTimestampMillisSafe(b.createdAt));
      activeGroupBroadcasts = items;

      if (!isInitialBroadcastLoad && activeGroupBroadcasts.length > 0) {
        const newlyAdded = activeGroupBroadcasts.filter(m => !prevIds.has(m.id));
        if (newlyAdded.length > 0) {
          const latest = newlyAdded[newlyAdded.length - 1];
          showToast(`Broadcast Kelas (${latest.course || "Info"}): ${latest.text || ""}`);
        }
      }
      isInitialBroadcastLoad = false;
      renderGroupBroadcastMessages();
    }, err => {
      console.error("Firestore broadcasts listener error:", err);
      const listEl = document.getElementById("groupWaMessagesList");
      if (listEl) {
        listEl.innerHTML = `<div class="group-wa-empty">Gagal memuat broadcast (${escapeQaHtml(err?.code || "permission-denied")}). Pastikan Firestore Rules sudah dipublikasikan.</div>`;
      }
    });
  }

  function updateGroupHeaderUI() {
    const nameLabel = document.getElementById("activeGroupNameLabel");
    const subLabel = document.getElementById("activeGroupSubLabel");
    const roleBadge = document.getElementById("activeGroupRoleBadge");
    const adminBtn = document.getElementById("openAdminTaskModalBtn");
    const adminSubTab = document.getElementById("groupSubTabAdmin");
    if (!nameLabel || !subLabel || !roleBadge || !adminBtn) return;

    if (!currentUser) {
      nameLabel.textContent = "Grup Kelas: Mode Tamu";
      subLabel.textContent = "Masuk dengan akun Google lalu ketuk titik tiga di pojok kanan atas";
      roleBadge.style.display = "none";
      adminBtn.style.display = "none";
      if (adminSubTab) adminSubTab.style.display = "none";
      syncGroupWaDrawerUI();
      renderGroupBroadcastMessages();
      if (typeof renderTomorrowSection === "function") renderTomorrowSection();
      return;
    }

    const grp = getActiveGroup();
    if (!grp) {
      nameLabel.textContent = "Grup Kelas: Belum Memilih Grup";
      subLabel.textContent = `Kamu tergabung di ${myGroups.length} grup. Ketuk titik tiga di pojok kanan atas untuk memilih/membuat.`;
      roleBadge.style.display = "none";
      adminBtn.style.display = "none";
      if (adminSubTab) adminSubTab.style.display = "none";
      syncGroupWaDrawerUI();
      renderGroupBroadcastMessages();
      if (typeof renderTomorrowSection === "function") renderTomorrowSection();
      return;
    }

    const membersCount = Array.isArray(grp.members) ? grp.members.length : 0;
    const isAdmin = grp.adminUid === currentUser.uid;
    nameLabel.textContent = grp.name;
    subLabel.textContent = `Kode Grup: ${grp.code} • ${membersCount} Anggota • Admin: ${grp.adminName}`;
    roleBadge.style.display = "inline-block";
    roleBadge.textContent = isAdmin ? "Admin Kelas" : "Anggota";
    roleBadge.classList.toggle("admin", isAdmin);
    adminBtn.style.display = isAdmin ? "inline-flex" : "none";
    if (adminSubTab) adminSubTab.style.display = isAdmin ? "inline-flex" : "none";
    syncGroupWaDrawerUI();
    renderGroupBroadcastMessages();
    if (typeof renderTomorrowSection === "function") renderTomorrowSection();
  }

  window.isUserPortalGroupAdmin = function() {
    const grp = getActiveGroup();
    return Boolean(currentUser && grp && grp.adminUid === currentUser.uid);
  };

  window.shareScheduleCourseToPortalGroup = async function(courseName, dayLabel, activeTasksList) {
    const grp = getActiveGroup();
    if (!currentUser || !grp || grp.adminUid !== currentUser.uid || !db) {
      showToast("Pastikan Anda masuk Google & menjadi Admin grup aktif.");
      return;
    }
    const schedItems = (ttcSchedule[dayLabel] || []).filter(x => x.course === courseName);
    const jamInfo = schedItems.map(x => x.jam).filter(Boolean).join(", ");
    const taskLines = Array.isArray(activeTasksList) && activeTasksList.length > 0
      ? activeTasksList.map(t => `${t.text}${t.deadline ? ` (${t.deadline})` : ""}`).join("\n")
      : `Jadwal kuliah ${dayLabel}${jamInfo ? ` pukul ${jamInfo}` : ""}`;
    const primaryDeadline = (activeTasksList && activeTasksList[0]?.deadline) || "";

    try {
      await addDoc(collection(db, "study_groups", grp.id, "tasks"), {
        course: courseName,
        category: `Jadwal ${dayLabel}`,
        title: taskLines,
        deadline: primaryDeadline,
        note: jamInfo ? `Jam kuliah: ${jamInfo}` : `Dibagikan dari Jadwal ${dayLabel}`,
        createdBy: currentUser.uid,
        createdByName: currentUser.displayName || "Admin",
        createdAt: serverTimestamp()
      });

      await addDoc(collection(db, "study_groups", grp.id, "broadcasts"), {
        course: courseName,
        text: `[Jadwal ${dayLabel}${jamInfo ? ` • ${jamInfo}` : ""}]\n${taskLines}`,
        deadline: primaryDeadline,
        senderUid: currentUser.uid,
        senderName: currentUser.displayName || "Admin Kelas",
        createdAt: serverTimestamp()
      });

      showToast(`Dibagikan ke grup "${grp.name}" (Portal A-KURASI)!`);
    } catch (err) {
      console.error("Share schedule to group failed:", err);
      showToast(`Gagal membagikan ke Firestore: ${err?.code || "periksa koneksi/rules"}`);
    }
  };

  function isTaskAlreadySavedToPersonal(courseName, groupTaskId) {
    const list = typeof getCourseTasks === "function" ? getCourseTasks(courseName) : [];
    return list.some(item => item.fromGroupTaskId === groupTaskId);
  }

  function saveGroupTaskToPersonalCourse(grp, task) {
    const targetCourse = task.course || "Dasar Teknik Elektro";
    if (isTaskAlreadySavedToPersonal(targetCourse, task.id)) {
      showToast("Tugas ini sudah ada di Tugas Matkul Saya.");
      return;
    }
    const prefix = task.category ? `[${task.category}] ` : "[Grup Kelas] ";
    const noteSuffix = task.note ? ` — ${task.note}` : "";
    const composedText = `${prefix}${task.title}${noteSuffix}`;
    const existing = typeof getCourseTasks === "function" ? getCourseTasks(targetCourse) : [];

    ttcTasks[targetCourse] = [
      ...existing,
      {
        id: "task-grp-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        text: composedText,
        deadline: task.deadline || "",
        done: false,
        fromGroupTaskId: task.id,
        fromGroupName: grp.name
      }
    ];
    if (typeof saveTtcData === "function") saveTtcData();
    if (typeof renderTomorrowSection === "function") renderTomorrowSection();
    renderClassTasks();
    showToast(`Tersimpan ke Tugas Matkul (${targetCourse})`);
  }

  function renderMyGroupsList() {
    const listEl = document.getElementById("myGroupsList");
    if (!listEl) return;

    if (!currentUser) {
      listEl.innerHTML = `<div style="font-size:12px; color:var(--text-muted);">Silakan Masuk dengan Google terlebih dahulu.</div>`;
      return;
    }

    if (myGroups.length === 0) {
      listEl.innerHTML = `<div style="font-size:12px; color:var(--text-muted);">Belum ada grup. Buat grup baru atau masukkan kode dari Admin kelas.</div>`;
      return;
    }

    listEl.innerHTML = myGroups.map(g => {
      const isSelected = g.id === activeGroupId;
      const isAdmin = g.adminUid === currentUser.uid;
      const membersCount = Array.isArray(g.members) ? g.members.length : 0;
      return `
        <div class="group-list-card ${isSelected ? "selected" : ""}">
          <div>
            <div style="font-size:13px; font-weight:800;">${escapeQaHtml(g.name || "Grup Kelas")}</div>
            <div style="font-size:11px; color:var(--text-muted);">
              Kode: <b>${escapeQaHtml(g.code || "-")}</b> &bull; ${isAdmin ? "Admin" : "Anggota"} (${membersCount} orang)
            </div>
          </div>
          <button type="button" class="ct-btn ${isSelected ? "is-active-group" : ""}" data-select-group="${escapeQaHtml(g.id)}">
            ${isSelected ? "&#10003; Aktif" : "Pilih"}
          </button>
        </div>
      `;
    }).join("");
  }

  function renderClassTasks() {
    const listEl = document.getElementById("classTaskList");
    const grp = getActiveGroup();
    if (!listEl) return;

    updateGroupBadges(activeGroupTasks.length);

    if (!currentUser) {
      listEl.innerHTML = `<div style="font-size:12px; color:var(--text-muted);">Masuk dengan akun Google dan pilih atau buat grup kelas untuk melihat tugas kelas.</div>`;
      return;
    }

    if (!grp) {
      listEl.innerHTML = `<div style="font-size:12px; color:var(--text-muted);">Pilih atau buat grup kelas terlebih dahulu melalui tombol <b>Buat / Gabung Grup</b>.</div>`;
      return;
    }

    if (activeGroupTasks.length === 0) {
      listEl.innerHTML = `<div style="font-size:12px; color:var(--text-muted);">Belum ada tugas yang dicatat Admin grup ini.</div>`;
      return;
    }

    const isAdmin = Boolean(currentUser && grp.adminUid === currentUser.uid);
    const uid = currentUser.uid;
    markGroupItemsAsRead();

    listEl.innerHTML = activeGroupTasks.map((t, idx) => {
      const alreadySaved = isTaskAlreadySavedToPersonal(t.course || "Dasar Teknik Elektro", t.id);
      const myStatus = t.memberStatus?.[uid]?.status || "";
      const readCount = Object.keys(t.readBy || {}).length;
      return `
        <div class="class-task-item class-task-plain ${idx === 0 ? "is-new" : ""}">
          <div class="task-item-kebab-wrap">
            <button type="button" class="task-item-kebab-btn" data-toggle-task-kebab="${escapeQaHtml(t.id)}" title="Opsi Tugas" aria-label="Opsi Tugas">
              <svg class="ic-tool" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <circle cx="5" cy="12" r="2.2"></circle>
                <circle cx="12" cy="12" r="2.2"></circle>
                <circle cx="19" cy="12" r="2.2"></circle>
              </svg>
            </button>
            <div class="elektro-kebab-menu task-item-kebab-menu" role="menu">
              <button type="button" class="elektro-kebab-item ${alreadySaved ? "is-saved" : ""}" data-save-personal-gtask="${escapeQaHtml(t.id)}">
                ${alreadySaved ? "&#10003; Tersimpan di Tugas Matkul Saya" : "+ Simpan ke Tugas Matkul Saya"}
              </button>
              <button type="button" class="elektro-kebab-item" data-copy-gtask="${escapeQaHtml(t.id)}">
                &#128203; Salin ke Google Tasks
              </button>
              <button type="button" class="elektro-kebab-item" data-share-gtask="${escapeQaHtml(t.id)}">
                &#128172; Share WA
              </button>
              ${isAdmin ? `<button type="button" class="elektro-kebab-item accent-cyan" data-view-gtask-reads="${escapeQaHtml(t.id)}">&#128065;&#65039; Dibaca (${readCount})</button>` : ""}
              ${isAdmin ? `<button type="button" class="elektro-kebab-item danger" data-del-gtask="${escapeQaHtml(t.id)}">&#128465;&#65039; Hapus</button>` : ""}
            </div>
          </div>

          <div class="ct-meta">
            <span>${escapeQaHtml(t.course || "Mata Kuliah")} &bull; ${escapeQaHtml(t.category || "Tugas")}</span>
            ${t.deadline ? `<span class="ct-deadline-red">&#9200; Deadline: ${escapeQaHtml(t.deadline)}</span>` : `<span>Info Kelas</span>`}
          </div>
          <div class="ct-title">${escapeQaHtml(t.title || "")}</div>
          ${t.note ? `<div class="ct-note">${escapeQaHtml(t.note)}</div>` : ""}

          <div class="member-status-bar">
            <button type="button" class="status-chip-btn ${myStatus === "done" ? "active" : ""}" data-status="done" data-gtask-status="done" data-gtask-id="${escapeQaHtml(t.id)}">Done ✅</button>
            <button type="button" class="status-chip-btn ${myStatus === "belum" ? "active" : ""}" data-status="belum" data-gtask-status="belum" data-gtask-id="${escapeQaHtml(t.id)}">Belum nih</button>
            <button type="button" class="status-chip-btn ${myStatus === "progres" ? "active" : ""}" data-status="progres" data-gtask-status="progres" data-gtask-id="${escapeQaHtml(t.id)}">On progres</button>
          </div>
        </div>
      `;
    }).join("");
  }

  function listenGroupTasks(groupId) {
    if (unsubTasks) {
      unsubTasks();
      unsubTasks = null;
    }
    activeGroupTasks = [];
    isInitialTaskLoad = true;
    if (!groupId || !db) {
      renderClassTasks();
      return;
    }

    const qTasks = collection(db, "study_groups", groupId, "tasks");

    unsubTasks = onSnapshot(qTasks, { includeMetadataChanges: true }, snapshot => {
      const prevIds = new Set(activeGroupTasks.map(t => t.id));
      const list = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      list.sort((a, b) => getTimestampMillisSafe(b.createdAt) - getTimestampMillisSafe(a.createdAt));
      activeGroupTasks = list;

      if (!isInitialTaskLoad && activeGroupTasks.length > 0) {
        const newlyAdded = activeGroupTasks.filter(t => !prevIds.has(t.id));
        if (newlyAdded.length > 0) {
          const newest = newlyAdded[0];
          showToast(`Tugas Baru (${newest.course || "Kelas"}): ${newest.title || ""}`);
          if ("Notification" in window && Notification.permission === "granted") {
            new Notification(`Tugas Baru • ${newest.course || "Grup Kelas"}`, {
              body: `${newest.title || ""}${newest.deadline ? ` (${newest.deadline})` : ""}`
            });
          }
        }
      }

      isInitialTaskLoad = false;
      renderClassTasks();
    }, err => {
      console.error("Firestore group tasks listener error:", err);
      const listEl = document.getElementById("classTaskList");
      if (listEl) {
        listEl.innerHTML = `<div style="font-size:12px; color:var(--text-muted);">Gagal memuat tugas kelas (${escapeQaHtml(err?.code || "permission-denied")}). Cek Firestore Rules.</div>`;
      }
    });
  }

  function setActiveGroup(groupId) {
    if (activeGroupId === groupId && unsubTasks) {
      updateGroupHeaderUI();
      renderMyGroupsList();
      return;
    }
    activeGroupId = groupId;
    localStorage.setItem(ACTIVE_GROUP_KEY, groupId);
    updateGroupHeaderUI();
    renderMyGroupsList();
    listenGroupTasks(groupId);
    listenGroupBroadcasts(groupId);
  }

  function listenUserGroups(uid) {
    if (unsubGroups) {
      unsubGroups();
      unsubGroups = null;
    }
    myGroups = [];
    if (!uid || !db) {
      if (unsubTasks) {
        unsubTasks();
        unsubTasks = null;
      }
      activeGroupTasks = [];
      updateGroupHeaderUI();
      renderMyGroupsList();
      renderClassTasks();
      return;
    }

    const qGroups = query(
      collection(db, "study_groups"),
      where("members", "array-contains", uid)
    );

    unsubGroups = onSnapshot(qGroups, snapshot => {
      myGroups = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      let nextActiveId = activeGroupId;
      if (myGroups.length > 0 && !myGroups.some(g => g.id === activeGroupId)) {
        nextActiveId = myGroups[0].id;
      } else if (myGroups.length === 0) {
        nextActiveId = "";
      }

      const groupChanged = nextActiveId !== activeGroupId;
      activeGroupId = nextActiveId;
      localStorage.setItem(ACTIVE_GROUP_KEY, activeGroupId);

      updateGroupHeaderUI();
      renderMyGroupsList();

      if (groupChanged || !unsubTasks) {
        listenGroupTasks(activeGroupId);
        listenGroupBroadcasts(activeGroupId);
      }
    }, err => {
      console.warn("Firestore user groups listener warning:", err);
    });
  }

  const groupModal = document.getElementById("groupManageModal");
  const adminTaskModal = document.getElementById("adminTaskModal");

  document.getElementById("myGroupsList")?.addEventListener("click", e => {
    const selectBtn = e.target.closest("[data-select-group]");
    if (!selectBtn) return;
    setActiveGroup(selectBtn.dataset.selectGroup);
    groupModal?.classList.remove("open");
  });

  document.getElementById("closeReadReceiptModalBtn")?.addEventListener("click", () => {
    document.getElementById("readReceiptModal")?.classList.remove("open");
  });

  document.getElementById("classTaskList")?.addEventListener("click", async e => {
    const kebabBtn = e.target.closest("[data-toggle-task-kebab]");
    if (kebabBtn) {
      e.stopPropagation();
      const wrap = kebabBtn.closest(".task-item-kebab-wrap");
      const wasOpen = wrap?.classList.contains("open");
      document.querySelectorAll(".group-kebab-wrap.open, .task-item-kebab-wrap.open").forEach(el => el.classList.remove("open"));
      if (wrap && !wasOpen) wrap.classList.add("open");
      return;
    }

    if (e.target.closest(".elektro-kebab-item")) {
      document.querySelectorAll(".group-kebab-wrap.open, .task-item-kebab-wrap.open").forEach(el => el.classList.remove("open"));
    }

    const grp = getActiveGroup();
    if (!grp || !currentUser) return;

    const statusBtn = e.target.closest("[data-gtask-status]");
    if (statusBtn && db) {
      const taskId = statusBtn.dataset.gtaskId;
      const statusVal = statusBtn.dataset.gtaskStatus;
      const uid = currentUser.uid;
      const userName = currentUser.displayName || currentUser.email?.split("@")[0] || "Anggota";
      const nowStr = new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
      try {
        await updateDoc(doc(db, "study_groups", grp.id, "tasks", taskId), {
          [`memberStatus.${uid}`]: { status: statusVal, name: userName, updatedAt: nowStr },
          [`readBy.${uid}`]: { name: userName, readAt: nowStr }
        });
        const labelMap = { done: "Done ✅", belum: "Belum nih", progres: "On progres" };
        showToast(`Status tugas: ${labelMap[statusVal]}`);
      } catch (err) {
        showToast(`Gagal memperbarui status (${err?.code || "cek Firestore Rules"})`);
      }
      return;
    }

    const readBtn = e.target.closest("[data-view-gtask-reads]");
    if (readBtn) {
      const task = activeGroupTasks.find(x => x.id === readBtn.dataset.viewGtaskReads);
      if (task) openReadReceiptModal(`Tugas: ${task.title || task.course}`, task.readBy, task.memberStatus);
      return;
    }

    const savePersonalBtn = e.target.closest("[data-save-personal-gtask]");
    if (savePersonalBtn) {
      const task = activeGroupTasks.find(x => x.id === savePersonalBtn.dataset.savePersonalGtask);
      if (!task) return;
      saveGroupTaskToPersonalCourse(grp, task);
      return;
    }

    const copyBtn = e.target.closest("[data-copy-gtask]");
    if (copyBtn) {
      const task = activeGroupTasks.find(x => x.id === copyBtn.dataset.copyGtask);
      if (!task) return;
      const text = `[${task.course}] (${task.category}) ${task.title}${task.deadline ? ` | Tenggat: ${task.deadline}` : ""} — Grup ${grp.name}`;
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {}
      showToast("Tugas kelas disalin! Buka Google Tasks...");
      window.open("https://tasks.google.com/", "_blank", "noopener,noreferrer");
      return;
    }

    const shareBtn = e.target.closest("[data-share-gtask]");
    if (shareBtn) {
      const task = activeGroupTasks.find(x => x.id === shareBtn.dataset.shareGtask);
      if (!task) return;
      const msg =
        `Info Tugas Kelas (${grp.name})\n` +
        `Mata Kuliah: ${task.course}\n` +
        `Kategori: ${task.category}\n` +
        `Tugas: ${task.title}\n` +
        (task.deadline ? `Tenggat: ${task.deadline}\n` : "") +
        (task.note ? `Catatan: ${task.note}\n` : "") +
        `Portal: ${window.location.href}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
      return;
    }

    const delBtn = e.target.closest("[data-del-gtask]");
    if (delBtn && db) {
      const ok = await askConfirmAction({
        title: "Hapus Tugas Kelas?",
        message: "Peringatan: Tugas kelas ini akan dihapus untuk seluruh anggota grup dan tidak dapat dikembalikan.",
        confirmText: "Ya, Hapus Tugas"
      });
      if (!ok) return;
      try {
        await deleteDoc(doc(db, "study_groups", grp.id, "tasks", delBtn.dataset.delGtask));
        showToast("Tugas kelas dihapus");
      } catch (_) {
        showToast("Gagal menghapus tugas");
      }
    }
  });

  document.getElementById("openGroupModalBtn")?.addEventListener("click", () => {
    if (!currentUser) {
      showToast("Silakan Masuk dengan Google dulu!");
      return;
    }
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
    renderMyGroupsList();
    groupModal?.classList.add("open");
  });

  document.getElementById("closeGroupModalBtn")?.addEventListener("click", () => {
    groupModal?.classList.remove("open");
  });

  groupModal?.addEventListener("click", e => {
    if (e.target === groupModal) groupModal.classList.remove("open");
  });

  // Expandable papan grup ala WhatsApp chat
  const groupTopKebabWrap = document.getElementById("groupTopKebabWrap");
  const groupTopKebabBtn = document.getElementById("groupTopKebabBtn");
  groupTopKebabBtn?.addEventListener("click", e => {
    e.stopPropagation();
    const wasOpen = groupTopKebabWrap?.classList.contains("open");
    document.querySelectorAll(".group-kebab-wrap.open, .task-item-kebab-wrap.open").forEach(el => el.classList.remove("open"));
    if (groupTopKebabWrap && !wasOpen) {
      groupTopKebabWrap.classList.add("open");
      groupTopKebabBtn.setAttribute("aria-expanded", "true");
    } else if (groupTopKebabBtn) {
      groupTopKebabBtn.setAttribute("aria-expanded", "false");
    }
  });

  groupTopKebabWrap?.addEventListener("click", e => {
    if (e.target.closest(".elektro-kebab-item")) {
      groupTopKebabWrap.classList.remove("open");
      groupTopKebabBtn?.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".group-kebab-wrap, .task-item-kebab-wrap")) {
      document.querySelectorAll(".group-kebab-wrap.open, .task-item-kebab-wrap.open").forEach(el => el.classList.remove("open"));
      groupTopKebabBtn?.setAttribute("aria-expanded", "false");
    }
  });

  const groupBarCardEl = document.getElementById("groupBar");
  groupBarCardEl?.addEventListener("click", e => {
    if (e.target.closest("button, input, textarea, select, a, .group-wa-drawer, .group-kebab-wrap")) return;
    isGroupWaDrawerOpen = !isGroupWaDrawerOpen;
    syncGroupWaDrawerUI();
    if (isGroupWaDrawerOpen) renderGroupBroadcastMessages();
  });

  document.getElementById("closeGroupWaDrawerBtn")?.addEventListener("click", e => {
    e.stopPropagation();
    isGroupWaDrawerOpen = false;
    syncGroupWaDrawerUI();
  });

  // Template chips pada composer chat grup
  const groupWaMsgInput = document.getElementById("groupWaMessageInput");
  document.querySelectorAll("#groupWaTemplateChips .task-cat-chip").forEach(chip => {
    chip.addEventListener("click", e => {
      e.stopPropagation();
      if (!groupWaMsgInput) return;
      const tpl = chip.dataset.tpl || "";
      const trimmed = tpl.trim();
      const cur = groupWaMsgInput.value || "";
      if (cur.includes(trimmed)) {
        groupWaMsgInput.value = cur.replace(trimmed, "").replace(/\s{2,}/g, " ").trim();
        chip.classList.remove("active");
      } else {
        groupWaMsgInput.value = (cur ? cur.trim() + " " : "") + tpl;
        chip.classList.add("active");
      }
      groupWaMsgInput.focus();
    });
  });

  document.getElementById("sendGroupWaBroadcastBtn")?.addEventListener("click", async e => {
    e.stopPropagation();
    const grp = getActiveGroup();
    if (!currentUser || !grp || grp.adminUid !== currentUser.uid || !db) {
      showToast("Hanya Admin grup yang dapat mengirim pesan broadcast.");
      return;
    }
    const text = (groupWaMsgInput?.value || "").trim();
    const course = document.getElementById("groupWaCourseSelect")?.value || "Umum / Semua Matkul";
    const deadline = (document.getElementById("groupWaDeadlineInput")?.value || "").trim();
    if (!text) {
      showToast("Tulis pesan / keterangan terlebih dahulu!");
      return;
    }
    try {
      await addDoc(collection(db, "study_groups", grp.id, "broadcasts"), {
        course,
        text,
        deadline,
        senderUid: currentUser.uid,
        senderName: currentUser.displayName || "Admin Kelas",
        createdAt: serverTimestamp()
      });
      if (groupWaMsgInput) groupWaMsgInput.value = "";
      const dlEl = document.getElementById("groupWaDeadlineInput");
      if (dlEl) dlEl.value = "";
      document.querySelectorAll("#groupWaTemplateChips .task-cat-chip").forEach(c => c.classList.remove("active"));
      isGroupWaDrawerOpen = true;
      syncGroupWaDrawerUI();
      renderGroupBroadcastMessages();
      showToast("Pesan broadcast terkirim ke seluruh anggota!");
    } catch (err) {
      console.error("Broadcast error:", err);
      showToast(`Gagal mengirim pesan (${err?.code || "cek Firestore Rules"})`);
    }
  });

  document.getElementById("groupWaMessagesList")?.addEventListener("click", async e => {
    e.stopPropagation();
    const grp = getActiveGroup();
    if (!grp || !currentUser) return;

    const shareBcBtn = e.target.closest("[data-share-broadcast]");
    if (shareBcBtn) {
      const bc = activeGroupBroadcasts.find(x => x.id === shareBcBtn.dataset.shareBroadcast);
      if (!bc) return;
      const msg =
        `Info Broadcast Kelas (${grp.name})\n` +
        `Mata Kuliah: ${bc.course || "Info Kelas"}\n` +
        `Pesan: ${bc.text || ""}\n` +
        (bc.deadline ? `Deadline: ${bc.deadline}\n` : "") +
        `Portal: ${window.location.href}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
      return;
    }

    const statusBtn = e.target.closest("[data-bc-status]");
    if (statusBtn && db) {
      const msgId = statusBtn.dataset.bcId;
      const statusVal = statusBtn.dataset.bcStatus;
      const uid = currentUser.uid;
      const userName = currentUser.displayName || currentUser.email?.split("@")[0] || "Anggota";
      const nowStr = new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
      try {
        await updateDoc(doc(db, "study_groups", grp.id, "broadcasts", msgId), {
          [`memberStatus.${uid}`]: { status: statusVal, name: userName, updatedAt: nowStr },
          [`readBy.${uid}`]: { name: userName, readAt: nowStr }
        });
        const labelMap = { done: "Done ✅", belum: "Belum nih", progres: "On progres" };
        showToast(`Status diperbarui: ${labelMap[statusVal]}`);
      } catch (err) {
        showToast(`Gagal memperbarui status (${err?.code || "cek Firestore Rules"})`);
      }
      return;
    }

    const readBtn = e.target.closest("[data-view-bc-reads]");
    if (readBtn) {
      const msg = activeGroupBroadcasts.find(x => x.id === readBtn.dataset.viewBcReads);
      if (msg) openReadReceiptModal(`Broadcast: ${msg.course || "Info Kelas"}`, msg.readBy, msg.memberStatus);
      return;
    }

    const saveBtn = e.target.closest("[data-save-broadcast-personal]");
    if (saveBtn) {
      const msg = activeGroupBroadcasts.find(x => x.id === saveBtn.dataset.saveBroadcastPersonal);
      if (!msg) return;
      const targetCourse = TTC_MATKUL_LIST.includes(msg.course) ? msg.course : "Dasar Teknik Elektro";
      saveGroupTaskToPersonalCourse(grp, {
        id: "bc-" + msg.id,
        course: targetCourse,
        category: "Broadcast Kelas",
        title: msg.text,
        deadline: msg.deadline || ""
      });
      return;
    }

    const delBtn = e.target.closest("[data-del-broadcast]");
    if (delBtn && db) {
      const ok = await askConfirmAction({
        title: "Hapus Pesan Broadcast?",
        message: "Peringatan: Pesan broadcast ini akan dihapus permanen untuk seluruh anggota grup dan tidak dapat dikembalikan.",
        confirmText: "Ya, Hapus Pesan"
      });
      if (!ok) return;
      try {
        await deleteDoc(doc(db, "study_groups", grp.id, "broadcasts", delBtn.dataset.delBroadcast));
        showToast("Pesan broadcast dihapus");
      } catch (err) {
        showToast(`Gagal menghapus pesan (${err?.code || "error"})`);
      }
    }
  });

  document.getElementById("submitCreateGroupBtn")?.addEventListener("click", async () => {
    if (!currentUser || !db) return showToast("Masuk dengan Google dulu!");
    const nameInput = document.getElementById("newGroupNameInput");
    const name = (nameInput?.value || "").trim();
    if (!name) return showToast("Isi nama grup kelas terlebih dahulu!");

    const code = generateGroupCode();
    try {
      const docRef = await addDoc(collection(db, "study_groups"), {
        name,
        code,
        adminUid: currentUser.uid,
        adminName: currentUser.displayName || "Admin Kelas",
        members: [currentUser.uid],
        createdAt: serverTimestamp()
      });
      if (nameInput) nameInput.value = "";
      setActiveGroup(docRef.id);
      groupModal?.classList.remove("open");
      showToast(`Grup "${name}" dibuat! Kode: ${code}`);
    } catch (err) {
      console.error("Create group Firestore error:", err);
      const errCode = err?.code || "unknown";
      if (errCode === "permission-denied") {
        showToast("Akses Firestore ditolak (permission-denied). Perbarui Firestore Rules di Firebase Console!");
      } else {
        showToast(`Gagal membuat grup (${errCode})`);
      }
    }
  });

  document.getElementById("submitJoinGroupBtn")?.addEventListener("click", async () => {
    if (!currentUser || !db) return showToast("Masuk dengan Google dulu!");
    const codeInput = document.getElementById("joinGroupCodeInput");
    const rawCode = (codeInput?.value || "").trim().toUpperCase();
    if (!rawCode) return showToast("Masukkan kode grup!");

    try {
      const qFind = query(collection(db, "study_groups"), where("code", "==", rawCode));
      const snap = await getDocs(qFind);
      if (snap.empty) {
        showToast("Kode grup tidak ditemukan!");
        return;
      }
      const targetDoc = snap.docs[0];
      await updateDoc(doc(db, "study_groups", targetDoc.id), {
        members: arrayUnion(currentUser.uid)
      });
      if (codeInput) codeInput.value = "";
      setActiveGroup(targetDoc.id);
      groupModal?.classList.remove("open");
      showToast(`Berhasil bergabung ke ${targetDoc.data().name}!`);
    } catch (err) {
      console.error("Join group Firestore error:", err);
      showToast(`Gagal bergabung ke grup (${err?.code || "cek Firestore Rules"})`);
    }
  });

  document.getElementById("copyGroupCodeBtn")?.addEventListener("click", () => {
    const grp = getActiveGroup();
    if (!grp) return showToast("Pilih grup aktif terlebih dahulu");
    const inviteText = `Gabung grup kelas ${grp.name} di A-KURASI UNPAM pakai kode: ${grp.code}\nLink: ${window.location.href}`;
    navigator.clipboard?.writeText(inviteText).then(() => {
      showToast(`Kode ${grp.code} disalin!`);
    });
  });

  document.getElementById("openAdminTaskModalBtn")?.addEventListener("click", () => {
    const grp = getActiveGroup();
    if (!grp || !currentUser || grp.adminUid !== currentUser.uid) {
      showToast("Hanya Admin grup yang dapat mencatat tugas kelas.");
      return;
    }
    adminTaskModal?.classList.add("open");
  });

  document.getElementById("closeAdminTaskModalBtn")?.addEventListener("click", () => {
    adminTaskModal?.classList.remove("open");
  });

  adminTaskModal?.addEventListener("click", e => {
    if (e.target === adminTaskModal) adminTaskModal.classList.remove("open");
  });

  document.getElementById("submitAdminTaskBtn")?.addEventListener("click", async () => {
    const grp = getActiveGroup();
    if (!grp || !currentUser || grp.adminUid !== currentUser.uid || !db) return;

    const course = document.getElementById("gtCourse")?.value || "Dasar Teknik Elektro";
    const category = document.getElementById("gtCategory")?.value || "Tugas Mingguan";
    const title = (document.getElementById("gtTitle")?.value || "").trim();
    const deadline = (document.getElementById("gtDeadline")?.value || "").trim();
    const note = (document.getElementById("gtNote")?.value || "").trim();

    if (!title) {
      showToast("Judul tugas wajib diisi!");
      return;
    }

    try {
      await addDoc(collection(db, "study_groups", grp.id, "tasks"), {
        course,
        category,
        title,
        deadline,
        note,
        createdBy: currentUser.uid,
        createdByName: currentUser.displayName || "Admin",
        createdAt: serverTimestamp()
      });
      const tEl = document.getElementById("gtTitle");
      const dEl = document.getElementById("gtDeadline");
      const nEl = document.getElementById("gtNote");
      if (tEl) tEl.value = "";
      if (dEl) dEl.value = "";
      if (nEl) nEl.value = "";
      adminTaskModal?.classList.remove("open");
      showToast("Tugas terkirim ke seluruh anggota grup!");
    } catch (_) {
      showToast("Gagal mengirim tugas kelas");
    }
  });

  if (typeof auth !== "undefined" && auth) {
    onAuthStateChanged(auth, user => {
      currentUser = user;
      updateDrawerAuthInfo(user);
      updateGroupHeaderUI();
      renderClassTasks();
      listenUserGroups(user ? user.uid : null);
    });
  }

  // Wiring khusus view Tanya AI pada taskbar
  const aiViewCourse = document.getElementById("tanyaAiViewCourseFilter");
  const aiViewInput = document.getElementById("tanyaAiViewQuestionInput");
  const aiViewSearchBtn = document.getElementById("tanyaAiViewSearchBtn");
  const aiViewChips = document.getElementById("tanyaAiViewChips");
  const aiViewCopyBtn = document.getElementById("tanyaAiViewCopyPromptBtn");
  const aiViewResult = document.getElementById("tanyaAiViewResultBox");

  function renderTanyaAiViewChips(courseVal) {
    if (!aiViewChips || typeof COURSE_QUICK_CHIPS === "undefined") return;
    const list = COURSE_QUICK_CHIPS[courseVal] || COURSE_QUICK_CHIPS.all;
    aiViewChips.innerHTML = list.map(item =>
      `<button type="button" class="qa-chip" data-q="${escapeQaHtml(item.q)}">${escapeQaHtml(item.label)}</button>`
    ).join("");
    aiViewChips.querySelectorAll(".qa-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const presetQ = chip.dataset.q || "";
        if (aiViewInput) aiViewInput.value = presetQ;
        const cVal = aiViewCourse ? aiViewCourse.value : "all";
        const qStr = buildGoogleSearchQuery(presetQ, cVal);
        const gUrl = `https://www.google.com/search?q=${encodeURIComponent(qStr)}`;
        window.open(gUrl, "_blank", "noopener,noreferrer");
        if (aiViewResult) {
          aiViewResult.innerHTML = `<div class="qa-result-card"><div class="qa-result-meta"><span>PENCARIAN GOOGLE DIBUKA</span><span>${escapeQaHtml(cVal === "all" ? "Semua Matkul" : cVal)}</span></div><div class="qa-result-title">Kueri: "${escapeQaHtml(qStr)}"</div><div class="qa-result-actions"><a href="${escapeQaHtml(gUrl)}" target="_blank" rel="noopener noreferrer" class="qa-google-link">Buka Hasil di Google</a></div></div>`;
        }
      });
    });
  }

  function runTanyaAiViewSearch() {
    const qText = aiViewInput?.value || "";
    const cVal = aiViewCourse ? aiViewCourse.value : "all";
    const qStr = buildGoogleSearchQuery(qText, cVal);
    const gUrl = `https://www.google.com/search?q=${encodeURIComponent(qStr)}`;
    window.open(gUrl, "_blank", "noopener,noreferrer");
    if (aiViewResult) {
      aiViewResult.innerHTML = `<div class="qa-result-card"><div class="qa-result-meta"><span>PENCARIAN GOOGLE DIBUKA</span><span>${escapeQaHtml(cVal === "all" ? "Semua Matkul" : cVal)}</span></div><div class="qa-result-title">Kueri: "${escapeQaHtml(qStr)}"</div><div class="qa-result-actions"><a href="${escapeQaHtml(gUrl)}" target="_blank" rel="noopener,noreferrer" class="qa-google-link">Buka Hasil di Google</a></div></div>`;
    }
  }

  aiViewSearchBtn?.addEventListener("click", runTanyaAiViewSearch);
  aiViewInput?.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      runTanyaAiViewSearch();
    }
  });
  aiViewCourse?.addEventListener("change", () => renderTanyaAiViewChips(aiViewCourse.value || "all"));
  aiViewCopyBtn?.addEventListener("click", () => {
    const tText = (aiViewInput?.value || "").trim() || "konsep utama pertemuan ini";
    const cVal = aiViewCourse && aiViewCourse.value !== "all" ? aiViewCourse.value : "mata kuliah";
    const promptTxt = `Jelaskan secara jelas dan ringkas mengenai "${tText}" pada ${cVal}, sertakan definisi, rumus/kaidah penting, dan 1 contoh penerapan.`;
    navigator.clipboard?.writeText(promptTxt).then(() => showToast("Prompt disalin! Siap ditempel ke AI"));
  });
  renderTanyaAiViewChips(aiViewCourse ? aiViewCourse.value : "all");

  switchSingleView("beranda", { scrollTop: false });
  updateGroupHeaderUI();
  renderClassTasks();
})();
