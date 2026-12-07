// watch-tracker.js — Pelacak Riwayat Tontonan & Bukti Rekap Belajar (A KURASI)
(function () {
  const STORAGE_WATCH_KEY = "akurasi_watch_history_v1";
  const STORAGE_STUDIED_KEY = "kurasi_studied_ids";

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_WATCH_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      localStorage.setItem(STORAGE_WATCH_KEY, JSON.stringify(list.slice(0, 60)));
    } catch (_) {}
  }

  function loadStudiedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_STUDIED_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function recordWatch(entry) {
    if (!entry || (!entry.id && !entry.title)) return;
    const list = loadHistory();
    const key = String(entry.id || entry.ytId || entry.title);
    const filtered = list.filter(item => String(item.id || item.ytId || item.title) !== key);
    filtered.unshift({
      id: entry.id || key,
      ytId: entry.ytId || "",
      course: entry.course || "Mata Kuliah",
      week: entry.week || "",
      title: entry.title || "Materi Video",
      watchedAt: new Date().toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    });
    saveHistory(filtered);
    renderHistorySummaryPanel();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderHistorySummaryPanel() {
    const container = document.getElementById("watchHistoryBody");
    if (!container) return;

    const history = loadHistory();
    const studied = loadStudiedIds();

    if (!history.length && !studied.length) {
      container.innerHTML = `
        <div class="watch-empty-note">
          Belum ada riwayat video yang diputar atau topik yang ditandai selesai.
          Buka tab <b>Topik</b> lalu putar video atau klik <b>Tandai Sudah Dipahami</b>.
        </div>`;
      return;
    }

    const itemsHtml = history.length
      ? history
          .map(
            (item, idx) => `
          <div class="watch-history-item">
            <div class="watch-history-main">
              <div class="watch-history-title">${idx + 1}. ${escapeHtml(item.title)}</div>
              <div class="watch-history-meta">${escapeHtml(item.course)}${item.week ? " &bull; " + escapeHtml(item.week) : ""}</div>
            </div>
            <div class="watch-history-time">${escapeHtml(item.watchedAt || "")}</div>
          </div>`
          )
          .join("")
      : `<div class="watch-empty-note">Tercatat <b>${studied.length}</b> topik ditandai selesai dipahami.</div>`;

    container.innerHTML = `
      <div class="watch-summary-strip">
        <span>Video diputar: <strong>${history.length}</strong></span>
        <span>Topik selesai: <strong>${studied.length}</strong></span>
        <button type="button" id="clearWatchHistoryInnerBtn" class="mini-action">Bersihkan Riwayat</button>
      </div>
      <div class="watch-history-list">${itemsHtml}</div>
    `;

    const clearBtn = document.getElementById("clearWatchHistoryInnerBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        saveHistory([]);
        renderHistorySummaryPanel();
      });
    }
  }

  async function copyProofSummary() {
    const history = loadHistory();
    const studied = loadStudiedIds();
    if (!history.length && !studied.length) return false;

    const lines = [
      "REKAP RIWAYAT BELAJAR — A KURASI (TEKNIK ELEKTRO UNPAM)",
      `Waktu Rekap: ${new Date().toLocaleString("id-ID")}`,
      `Total Topik Selesai: ${studied.length}`,
      `Total Video Diputar: ${history.length}`,
      ""
    ];
    history.forEach((item, i) => {
      lines.push(`${i + 1}. [${item.course}] ${item.title} (${item.watchedAt || "-"})`);
    });

    const text = lines.join("\n");
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}

    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }

  // Hook toggle collapse button on watchHistorySection
  document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("watchHistoryToggleBtn");
    const section = document.getElementById("watchHistorySection");
    const label = document.getElementById("watchHistoryToggleLabel");
    if (toggleBtn && section) {
      toggleBtn.addEventListener("click", () => {
        const collapsed = section.classList.toggle("collapsed");
        toggleBtn.setAttribute("aria-expanded", String(!collapsed));
        if (label) label.textContent = collapsed ? "Buka" : "Tutup";
      });
    }
    renderHistorySummaryPanel();
  });

  window.WatchTracker = {
    recordWatch,
    renderHistorySummaryPanel,
    copyProofSummary
  };
})();
