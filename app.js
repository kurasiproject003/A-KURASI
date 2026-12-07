// Konfigurasi Firebase (Silakan isi dengan kredensial proyek Firebase Anda)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "ISI_API_KEY_FIREBASE",
  authDomain: "portal-kurasi-kel4.firebaseapp.com",
  projectId: "portal-kurasi-kel4",
  storageBucket: "portal-kurasi-kel4.appspot.com",
  messagingSenderId: "ISI_SENDER_ID",
  appId: "ISI_APP_ID"
};

let db = null;
let auth = null;
try {
  if (firebaseConfig.apiKey !== "ISI_API_KEY_FIREBASE") {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
  }
} catch (err) {
  console.warn("Mode offline / lokal aktif:", err);
}

// Data Awal Bawaan (Fallback & Starter)
const defaultVideos = [
  {
    id: "v1",
    title: "Hukum Ohm dan Hukum Kirchhoff (KCL & KVL)",
    youtubeId: "mc979OhitAg",
    topic: "Dasar Teknik Elektro",
    notes: "Penjelasan konsep arus, tegangan, dan analisis simpul dasar."
  },
  {
    id: "v2",
    title: "Konsep Dasar Limit dan Turunan Fungsi",
    youtubeId: "WUvTyaaNkzM",
    topic: "Kalkulus",
    notes: "Visualisasi intuitif kalkulus diferensial untuk mahasiswa teknik."
  },
  {
    id: "v3",
    title: "Vektor, Matriks, dan Transformasi Linear",
    youtubeId: "fNk_zzaMoSs",
    topic: "Aljabar Linear",
    notes: "Pemahaman geometris ruang vektor dan perkalian matriks."
  },
  {
    id: "v4",
    title: "Struktur Percabangan dan Perulangan Python",
    youtubeId: "rfscVS0vtbw",
    topic: "Pemrograman Dasar",
    notes: "Dasar logika algoritma pemrograman terstruktur."
  }
];

const defaultSchedules = [
  { day: "Senin", course: "Kalkulus & Aljabar Linear", time: "08:00 - 11:20 WIB" },
  { day: "Selasa", course: "Fisika Dasar & Kimia Dasar", time: "08:00 - 11:20 WIB" },
  { day: "Rabu", course: "Dasar Teknik Elektro", time: "09:40 - 12:10 WIB" },
  { day: "Kamis", course: "Pemrograman Dasar (Praktikum)", time: "13:00 - 15:30 WIB" },
  { day: "Jumat", course: "Bahasa Inggris & Kewarganegaraan", time: "08:00 - 10:30 WIB" }
];

let videos = [...defaultVideos];
let selectedTopic = "Semua";
let watchHistory = JSON.parse(localStorage.getItem("k4_history") || "[]");

// Inisialisasi Tema
const root = document.documentElement;
const savedTheme = localStorage.getItem("k4_theme") || "light";
root.setAttribute("data-theme", savedTheme);

document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", next);
  localStorage.setItem("k4_theme", next);
});

// Navigasi Multi-View
function switchView(target) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  const viewEl = document.getElementById(`view-${target}`);
  if (viewEl) viewEl.classList.add("active");
  const navEl = document.querySelector(`.nav-item[data-target="${target}"]`);
  if (navEl) navEl.classList.add("active");
}

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.target));
});

document.querySelectorAll("[data-nav]").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.nav));
});

// Ekstrak ID YouTube
function extractYouTubeId(url) {
  const regExp = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}

// Render Kartu Video
function createVideoCard(video) {
  const card = document.createElement("div");
  card.className = "video-card";
  card.innerHTML = `
    <div class="thumb-wrap">
      <img src="https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg" alt="${video.title}" loading="lazy" />
      <div class="play-overlay">▶</div>
    </div>
    <div class="video-body">
      <div>
        <div class="video-topic">${video.topic}</div>
        <div class="video-title">${video.title}</div>
        <p class="video-notes">${video.notes || "Tidak ada catatan tambahan."}</p>
      </div>
      <button class="btn-primary full-width play-btn">Tonton Materi</button>
    </div>
  `;
  const triggerPlay = () => openPlayer(video);
  card.querySelector(".thumb-wrap").addEventListener("click", triggerPlay);
  card.querySelector(".play-btn").addEventListener("click", triggerPlay);
  return card;
}

function renderVideos(filterText = "") {
  const grid = document.getElementById("videoGrid");
  grid.innerHTML = "";
  const filtered = videos.filter(v =>
    v.title.toLowerCase().includes(filterText.toLowerCase()) ||
    v.topic.toLowerCase().includes(filterText.toLowerCase())
  );
  document.getElementById("videoCount").textContent = `${filtered.length} video`;
  filtered.forEach(v => grid.appendChild(createVideoCard(v)));
}

function renderTopics() {
  const topics = ["Semua", ...new Set(videos.map(v => v.topic))];
  const chipContainer = document.getElementById("topicChips");
  chipContainer.innerHTML = "";
  topics.forEach(t => {
    const btn = document.createElement("button");
    btn.className = `chip ${t === selectedTopic ? "active" : ""}`;
    btn.textContent = t;
    btn.addEventListener("click", () => {
      selectedTopic = t;
      renderTopics();
    });
    chipContainer.appendChild(btn);
  });

  const topicGrid = document.getElementById("topicVideoGrid");
  topicGrid.innerHTML = "";
  const list = selectedTopic === "Semua" ? videos : videos.filter(v => v.topic === selectedTopic);
  list.forEach(v => topicGrid.appendChild(createVideoCard(v)));
}

function renderSchedules() {
  const list = document.getElementById("scheduleList");
  list.innerHTML = "";
  defaultSchedules.forEach(item => {
    const el = document.createElement("div");
    el.className = "schedule-item";
    el.innerHTML = `
      <div>
        <strong>${item.course}</strong>
        <div class="muted-text">${item.day}</div>
      </div>
      <span class="badge">${item.time}</span>
    `;
    list.appendChild(el);
  });
}

function renderHistory() {
  const container = document.getElementById("historyList");
  container.innerHTML = "";
  if (watchHistory.length === 0) {
    container.innerHTML = `<p class="muted-text">Belum ada riwayat tontonan.</p>`;
    return;
  }
  watchHistory.forEach(v => container.appendChild(createVideoCard(v)));
}

// Floating & Dockable Video Player
const floatingPlayer = document.getElementById("floatingPlayer");
const ytIframe = document.getElementById("ytIframe");
const playerTitle = document.getElementById("playerTitle");

function openPlayer(video) {
  playerTitle.textContent = video.title;
  ytIframe.src = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`;
  floatingPlayer.classList.remove("hidden");

  // Simpan ke riwayat
  watchHistory = [video, ...watchHistory.filter(h => h.youtubeId !== video.youtubeId)].slice(0, 15);
  localStorage.setItem("k4_history", JSON.stringify(watchHistory));
  renderHistory();
}

document.getElementById("closePlayerBtn").addEventListener("click", () => {
  ytIframe.src = "";
  floatingPlayer.classList.add("hidden");
});

document.getElementById("dockToggleBtn").addEventListener("click", () => {
  floatingPlayer.classList.toggle("docked");
});

document.getElementById("heroPlayBtn").addEventListener("click", () => {
  if (videos.length > 0) openPlayer(videos[0]);
});

// Pencarian
document.getElementById("searchInput").addEventListener("input", (e) => {
  renderVideos(e.target.value);
});

// Tambah Video
document.getElementById("addVideoForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("vidTitle").value.trim();
  const url = document.getElementById("vidUrl").value.trim();
  const topic = document.getElementById("vidTopic").value;
  const notes = document.getElementById("vidNotes").value.trim();
  const youtubeId = extractYouTubeId(url);

  if (!youtubeId) {
    alert("Tautan YouTube tidak valid. Pastikan menggunakan URL video YouTube yang benar.");
    return;
  }

  const newVideo = { id: "v" + Date.now(), title, youtubeId, topic, notes };

  if (db) {
    await addDoc(collection(db, "videos"), { ...newVideo, createdAt: serverTimestamp() });
  } else {
    videos.unshift(newVideo);
    renderVideos();
    renderTopics();
  }

  e.target.reset();
  switchView("beranda");
});

document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  watchHistory = [];
  localStorage.removeItem("k4_history");
  renderHistory();
});

// Sinkronisasi Firestore Real-time jika aktif
if (db) {
  const q = query(collection(db, "videos"), orderBy("createdAt", "desc"));
  onSnapshot(q, (snapshot) => {
    const cloudVideos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    videos = cloudVideos.length > 0 ? cloudVideos : [...defaultVideos];
    renderVideos();
    renderTopics();
  });
}

// Autentikasi Google
const authBtn = document.getElementById("authBtn");
if (auth) {
  onAuthStateChanged(auth, (user) => {
    authBtn.textContent = user ? `Keluar (${user.displayName.split(" ")[0]})` : "Masuk Google";
  });
  authBtn.addEventListener("click", async () => {
    if (auth.currentUser) {
      await signOut(auth);
    } else {
      await signInWithPopup(auth, new GoogleAuthProvider());
    }
  });
} else {
  authBtn.addEventListener("click", () => {
    alert("Konfigurasi Firebase belum diisi di app.js. Saat ini berjalan dalam mode lokal.");
  });
}

// Render Awal
renderVideos();
renderTopics();
renderSchedules();
renderHistory();
