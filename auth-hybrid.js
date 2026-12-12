// Modul Autentikasi Hybrid & Pengaturan Terpadu A-KURASI
const INTERNAL_DOMAIN = "akurasi.app";
const WEB_THEME_STORAGE_KEY = "akurasi_web_theme_mode";

function notify(msg) {
  const toast = document.getElementById("toast");
  if (toast) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__hybridAuthToastTimer);
    window.__hybridAuthToastTimer = setTimeout(() => toast.classList.remove("show"), 3400);
  } else {
    alert(msg);
  }
}

function normalizeUsername(raw) {
  return String(raw || "").trim().toLowerCase().replace(/[^a-z0-9._]/g, "");
}

function normalizeNim(raw) {
  return String(raw || "").trim().replace(/\s+/g, "");
}

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("open");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("open");
}

function closeLeftDrawer() {
  document.getElementById("navDrawer")?.classList.remove("open");
  document.getElementById("navDrawerBackdrop")?.classList.remove("open");
}

// --- MANAJEMEN TEMA WEB (DEFAULT BIRU VS PCB + GELAP/TERANG) ---
function applyWebTheme(themeName, silent = false) {
  const chosen = themeName === "blue" ? "blue" : "pcb";
  if (chosen === "blue") {
    document.body.classList.add("theme-blue");
  } else {
    document.body.classList.remove("theme-blue");
  }
  localStorage.setItem(WEB_THEME_STORAGE_KEY, chosen);

  const blueBtn = document.getElementById("selectBlueThemeBtn");
  const pcbBtn = document.getElementById("selectPcbThemeBtn");
  if (blueBtn && pcbBtn) {
    blueBtn.classList.toggle("active", chosen === "blue");
    pcbBtn.classList.toggle("active", chosen === "pcb");
  }

  if (!silent) {
    notify(chosen === "blue" ? "Tema Default (Biru) diaktifkan." : "Tema PCB Teknik Elektro diaktifkan.");
  }
}

function syncDarkLightButtonText() {
  const btn = document.getElementById("settingsToggleDarkLightBtn");
  if (!btn) return;
  const isLight = document.body.classList.contains("light-mode");
  btn.textContent = isLight ? "Mode Tampilan: Terang (Ketuk untuk Gelap)" : "Mode Tampilan: Gelap (Ketuk untuk Terang)";
}

// Terapkan tema tersimpan segera saat skrip dimuat
applyWebTheme(localStorage.getItem(WEB_THEME_STORAGE_KEY) || "pcb", true);

async function resolveFirebaseModules() {
  let version = "10.12.2";
  const loadedRes = performance
    .getEntriesByType("resource")
    .map((r) => r.name)
    .find((url) => /firebasejs\/([0-9]+\.[0-9]+\.[0-9]+)\//.test(url));

  if (loadedRes) {
    const m = loadedRes.match(/firebasejs\/([0-9]+\.[0-9]+\.[0-9]+)\//);
    if (m) version = m[1];
  } else {
    try {
      const res = await fetch("app.js");
      if (res.ok) {
        const text = await res.text();
        const m = text.match(/firebasejs\/([0-9]+\.[0-9]+\.[0-9]+)\//);
        if (m) version = m[1];
      }
    } catch (_) {}
  }

  const base = `https://www.gstatic.com/firebasejs/${version}`;
  const [appMod, authMod, fsMod] = await Promise.all([
    import(`${base}/firebase-app.js`),
    import(`${base}/firebase-auth.js`),
    import(`${base}/firebase-firestore.js`)
  ]);
  return { appMod, authMod, fsMod };
}

async function waitForPrimaryApp(appMod) {
  for (let i = 0; i < 25; i++) {
    try {
      return appMod.getApp();
    } catch (_) {
      await new Promise((r) => setTimeout(r, 150));
    }
  }
  throw new Error("Instance Firebase utama dari app.js belum terinisialisasi.");
}

(async function initHybridAuth() {
  const { appMod, authMod, fsMod } = await resolveFirebaseModules();
  const app = await waitForPrimaryApp(appMod);
  const auth = authMod.getAuth(app);
  const db = fsMod.getFirestore(app);
  const googleProvider = new authMod.GoogleAuthProvider();

  const {
    EmailAuthProvider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    linkWithPopup,
    linkWithCredential,
    unlink,
    updateProfile,
    updatePassword,
    onAuthStateChanged
  } = authMod;

  const { doc, getDoc, setDoc, deleteDoc, serverTimestamp } = fsMod;

  // Intercept tombol Masuk / Daftar di topbar agar membuka modal hybrid
  const loginTriggerBtn = document.getElementById("googleLoginBtn");
  if (loginTriggerBtn) {
    loginTriggerBtn.addEventListener(
      "click",
      (e) => {
        if (!auth.currentUser) {
          e.preventDefault();
          e.stopImmediatePropagation();
          openModal("hybridAuthModal");
        }
      },
      true
    );
  }

  // Tombol Pengaturan Terpadu di dalam Menu Slide (Hamburger) Kiri
  document.getElementById("drawerSettingsBtn")?.addEventListener("click", () => {
    closeLeftDrawer();
    syncUnifiedSettingsUI();
    openModal("unifiedSettingsModal");
  });

  document.getElementById("closeUnifiedSettingsModalBtn")?.addEventListener("click", () => {
    closeModal("unifiedSettingsModal");
  });

  // Aksi di dalam Modal Pengaturan Terpadu:
  // 1. Bagian Akun
  document.getElementById("settingsOpenAccountBtn")?.addEventListener("click", async () => {
    closeModal("unifiedSettingsModal");
    await refreshAccountSettingsUI();
    openModal("accountSettingsModal");
  });

  document.getElementById("settingsOpenLoginBtn")?.addEventListener("click", () => {
    closeModal("unifiedSettingsModal");
    openModal("hybridAuthModal");
  });

  // 2. Bagian Tema (Default Biru & PCB + Gelap/Terang)
  document.getElementById("selectBlueThemeBtn")?.addEventListener("click", () => applyWebTheme("blue"));
  document.getElementById("selectPcbThemeBtn")?.addEventListener("click", () => applyWebTheme("pcb"));

  document.getElementById("settingsToggleDarkLightBtn")?.addEventListener("click", () => {
    const legacyBtn = document.getElementById("themeToggleBtn") || document.getElementById("drawerThemeBtn");
    if (legacyBtn) {
      legacyBtn.click();
    } else {
      document.body.classList.toggle("light-mode");
    }
    setTimeout(syncDarkLightButtonText, 40);
  });

  // 3. Bagian Pengaturan Lainnya
  document.getElementById("settingsManageGroupBtn")?.addEventListener("click", () => {
    closeModal("unifiedSettingsModal");
    const groupBtn = document.getElementById("openGroupModalBtn") || document.getElementById("drawerGroupManageBtn");
    if (groupBtn) {
      groupBtn.click();
    } else {
      openModal("groupManageModal");
    }
  });

  document.getElementById("settingsRespondentBtn")?.addEventListener("click", () => {
    closeModal("unifiedSettingsModal");
    const respBtn = document.getElementById("openModalBtn") || document.getElementById("drawerRespondentBtn");
    if (respBtn) {
      respBtn.click();
    } else {
      openModal("feedbackModal");
    }
  });

  document.getElementById("settingsResetFilterBtn")?.addEventListener("click", () => {
    closeModal("unifiedSettingsModal");
    document.getElementById("resetFilterBtn")?.click();
    if (typeof window.switchPortalSingleView === "function") {
      window.switchPortalSingleView("beranda");
    }
    notify("Tampilan dikembalikan ke Beranda.");
  });

  document.getElementById("closeHybridAuthModalBtn")?.addEventListener("click", () => closeModal("hybridAuthModal"));
  document.getElementById("closeAccountSettingsModalBtn")?.addEventListener("click", () => closeModal("accountSettingsModal"));

  // Switch Tab Masuk Akun vs Daftar Baru
  document.querySelectorAll("[data-auth-mode]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      document.querySelectorAll("[data-auth-mode]").forEach((b) => b.classList.remove("active"));
      tabBtn.classList.add("active");
      const mode = tabBtn.getAttribute("data-auth-mode");
      document.getElementById("hybridLoginForm").style.display = mode === "login" ? "block" : "none";
      document.getElementById("hybridRegisterForm").style.display = mode === "register" ? "block" : "none";
    });
  });

  // REGISTRASI AKUN BARU (NIM + USERNAME + PASSWORD)
  document.getElementById("hybridRegisterForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fullName = document.getElementById("regFullNameInput").value.trim();
    const nim = normalizeNim(document.getElementById("regNimInput").value);
    const username = normalizeUsername(document.getElementById("regUsernameInput").value);
    const password = document.getElementById("regPasswordInput").value;

    if (!fullName || nim.length < 6 || username.length < 3 || password.length < 6) {
      return notify("Pastikan Nama, NIM, Username (min. 3 karakter), dan Password (min. 6 karakter) valid.");
    }

    const submitBtn = document.getElementById("submitHybridRegisterBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Mendaftarkan...";

    try {
      const [nimSnap, userSnap] = await Promise.all([
        getDoc(doc(db, "login_lookup", nim.toLowerCase())),
        getDoc(doc(db, "login_lookup", username))
      ]);

      if (nimSnap.exists()) throw new Error("NIM sudah terdaftar. Silakan masuk atau gunakan NIM lain.");
      if (userSnap.exists()) throw new Error("Username sudah digunakan mahasiswa lain.");

      const authEmail = `${nim.toLowerCase()}@${INTERNAL_DOMAIN}`;
      const cred = await createUserWithEmailAndPassword(auth, authEmail, password);
      const user = cred.user;

      await updateProfile(user, { displayName: `${fullName} (${nim})` });

      await Promise.all([
        setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          namaLengkap: fullName,
          nim,
          username,
          authEmail,
          googleEmail: null,
          isGoogleLinked: false,
          hasPassword: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        }),
        setDoc(doc(db, "login_lookup", nim.toLowerCase()), { authEmail, uid: user.uid, type: "nim" }),
        setDoc(doc(db, "login_lookup", username), { authEmail, uid: user.uid, type: "username" })
      ]);

      closeModal("hybridAuthModal");
      notify("Akun berhasil dibuat! Hubungkan Google lewat Menu Hamburger > Pengaturan.");
    } catch (err) {
      notify(err.message || "Gagal membuat akun.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Buat Akun Mahasiswa";
    }
  });

  // LOGIN MANUAL MENGGUNAKAN NIM ATAU USERNAME + PASSWORD
  document.getElementById("hybridLoginForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const identifier = document.getElementById("loginIdentifierInput").value.trim().toLowerCase();
    const password = document.getElementById("loginPasswordInput").value;
    if (!identifier || !password) return;

    const submitBtn = document.getElementById("submitHybridLoginBtn");
    submitBtn.disabled = true;
    submitBtn.textContent = "Memeriksa...";

    try {
      let authEmail = identifier.includes("@") ? identifier : null;
      if (!authEmail) {
        const lookupSnap = await getDoc(doc(db, "login_lookup", identifier));
        if (!lookupSnap.exists()) {
          throw new Error("NIM atau Username tidak ditemukan.");
        }
        authEmail = lookupSnap.data().authEmail;
      }

      await signInWithEmailAndPassword(auth, authEmail, password);
      closeModal("hybridAuthModal");
      notify("Berhasil masuk ke portal A KURASI.");
    } catch (err) {
      notify(
        err.code === "auth/wrong-password" || err.code === "auth/invalid-credential"
          ? "Password salah. Silakan periksa kembali."
          : err.message || "Gagal masuk."
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Masuk dengan NIM / Username";
    }
  });

  // MASUK / DAFTAR VIA GOOGLE
  document.getElementById("hybridGoogleSignInBtn")?.addEventListener("click", async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      closeModal("hybridAuthModal");

      const userDocRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userDocRef);

      if (!userSnap.exists() || !userSnap.data().nim) {
        await setDoc(
          userDocRef,
          {
            uid: user.uid,
            namaLengkap: user.displayName || "Mahasiswa UNPAM",
            nim: "",
            username: "",
            authEmail: "",
            googleEmail: user.email || "",
            isGoogleLinked: true,
            hasPassword: false,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          },
          { merge: true }
        );

        await refreshAccountSettingsUI();
        openModal("accountSettingsModal");
        notify("Berhasil masuk Google! Lengkapi NIM, Username & Password cadangan Anda.");
      } else {
        notify("Berhasil masuk dengan akun Google terhubung.");
      }
    } catch (err) {
      notify(err.message || "Login Google dibatalkan atau gagal.");
    }
  });

  // HUBUNGKAN AKUN GOOGLE
  document.getElementById("linkGoogleAccountBtn")?.addEventListener("click", async () => {
    const user = auth.currentUser;
    if (!user) return;
    try {
      const res = await linkWithPopup(user, googleProvider);
      const gProviderData = res.user.providerData.find((p) => p.providerId === "google.com");
      const googleEmail = gProviderData?.email || res.user.email || "";

      await setDoc(
        doc(db, "users", user.uid),
        {
          googleEmail,
          isGoogleLinked: true,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );

      await refreshAccountSettingsUI();
      notify(`Akun Google (${googleEmail}) berhasil ditautkan!`);
    } catch (err) {
      if (err.code === "auth/credential-already-in-use") {
        notify("Akun Google ini sudah terhubung ke akun mahasiswa lain.");
      } else {
        notify(err.message || "Gagal menautkan akun Google.");
      }
    }
  });

  // PUTUSKAN TAUTAN GOOGLE
  document.getElementById("unlinkGoogleAccountBtn")?.addEventListener("click", async () => {
    const user = auth.currentUser;
    if (!user) return;
    const hasPassProvider = user.providerData.some((p) => p.providerId === "password");
    if (!hasPassProvider) {
      return notify("Buat password cadangan terlebih dahulu sebelum memutus tautan Google.");
    }

    try {
      await unlink(user, "google.com");
      await setDoc(
        doc(db, "users", user.uid),
        {
          googleEmail: null,
          isGoogleLinked: false,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      );

      await refreshAccountSettingsUI();
      notify("Tautan akun Google berhasil diputuskan.");
    } catch (err) {
      notify(err.message || "Gagal memutus tautan Google.");
    }
  });

  // SIMPAN IDENTITAS NIM, USERNAME & PASSWORD CADANGAN
  document.getElementById("completeProfileIdentityForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return;

    const newNim = normalizeNim(document.getElementById("setNimInput").value);
    const newUsername = normalizeUsername(document.getElementById("setUsernameInput").value);
    const newPassword = document.getElementById("setNewPasswordInput").value;

    if (newNim.length < 6 || newUsername.length < 3) {
      return notify("NIM minimal 6 digit dan Username minimal 3 karakter.");
    }

    const btn = document.getElementById("saveProfileIdentityBtn");
    btn.disabled = true;
    btn.textContent = "Menyimpan...";

    try {
      const userRef = doc(db, "users", user.uid);
      const oldSnap = await getDoc(userRef);
      const oldData = oldSnap.exists() ? oldSnap.data() : {};

      if (newNim.toLowerCase() !== (oldData.nim || "").toLowerCase()) {
        const nimCheck = await getDoc(doc(db, "login_lookup", newNim.toLowerCase()));
        if (nimCheck.exists() && nimCheck.data().uid !== user.uid) {
          throw new Error("NIM tersebut sudah dipakai akun lain.");
        }
      }
      if (newUsername !== (oldData.username || "")) {
        const userCheck = await getDoc(doc(db, "login_lookup", newUsername));
        if (userCheck.exists() && userCheck.data().uid !== user.uid) {
          throw new Error("Username tersebut sudah dipakai akun lain.");
        }
      }

      const authEmail = `${newNim.toLowerCase()}@${INTERNAL_DOMAIN}`;
      const hasPassProvider = user.providerData.some((p) => p.providerId === "password");

      if (!hasPassProvider) {
        if (newPassword.length < 6) {
          throw new Error("Masukkan password baru (minimal 6 karakter) untuk mengaktifkan login NIM/Username.");
        }
        const cred = EmailAuthProvider.credential(authEmail, newPassword);
        await linkWithCredential(user, cred);
      } else if (newPassword.length >= 6) {
        await updatePassword(user, newPassword);
      }

      if (oldData.nim && oldData.nim.toLowerCase() !== newNim.toLowerCase()) {
        await deleteDoc(doc(db, "login_lookup", oldData.nim.toLowerCase())).catch(() => {});
      }
      if (oldData.username && oldData.username !== newUsername) {
        await deleteDoc(doc(db, "login_lookup", oldData.username)).catch(() => {});
      }

      const namaLengkap = oldData.namaLengkap || user.displayName || "Mahasiswa UNPAM";
      await updateProfile(user, { displayName: `${namaLengkap} (${newNim})` });

      await Promise.all([
        setDoc(
          userRef,
          {
            uid: user.uid,
            namaLengkap,
            nim: newNim,
            username: newUsername,
            authEmail,
            hasPassword: true,
            updatedAt: serverTimestamp()
          },
          { merge: true }
        ),
        setDoc(doc(db, "login_lookup", newNim.toLowerCase()), { authEmail, uid: user.uid, type: "nim" }),
        setDoc(doc(db, "login_lookup", newUsername), { authEmail, uid: user.uid, type: "username" })
      ]);

      document.getElementById("setNewPasswordInput").value = "";
      await refreshAccountSettingsUI();
      notify("Identitas NIM, Username & Password berhasil diperbarui!");
    } catch (err) {
      notify(err.message || "Gagal menyimpan profil.");
    } finally {
      btn.disabled = false;
      btn.textContent = "Simpan Identitas & Password";
    }
  });

  async function refreshAccountSettingsUI() {
    const user = auth.currentUser;
    if (!user) return;

    const snap = await getDoc(doc(db, "users", user.uid));
    const data = snap.exists() ? snap.data() : {};
    const gProvider = user.providerData.find((p) => p.providerId === "google.com");
    const isLinked = Boolean(gProvider);
    const googleEmail = gProvider?.email || data.googleEmail || "Belum terhubung";

    document.getElementById("accSummaryName").textContent = data.namaLengkap || user.displayName || "-";
    document.getElementById("accSummaryNim").textContent = data.nim || "(Belum diisi)";
    document.getElementById("accSummaryUsername").textContent = data.username || "(Belum diisi)";
    document.getElementById("accSummaryGoogleEmail").textContent = googleEmail;

    const badge = document.getElementById("accGoogleLinkStatusBadge");
    const linkBtn = document.getElementById("linkGoogleAccountBtn");
    const unlinkBtn = document.getElementById("unlinkGoogleAccountBtn");

    if (isLinked) {
      badge.textContent = "Terhubung dengan Google";
      badge.className = "account-link-badge linked";
      linkBtn.style.display = "none";
      unlinkBtn.style.display = "inline-flex";
    } else {
      badge.textContent = "Google Belum Terhubung";
      badge.className = "account-link-badge unlinked";
      linkBtn.style.display = "inline-flex";
      unlinkBtn.style.display = "none";
    }

    document.getElementById("setNimInput").value = data.nim || "";
    document.getElementById("setUsernameInput").value = data.username || "";
  }

  function syncUnifiedSettingsUI() {
    const user = auth.currentUser;
    const brief = document.getElementById("settingsAccountBrief");
    const openAccBtn = document.getElementById("settingsOpenAccountBtn");
    const openLoginBtn = document.getElementById("settingsOpenLoginBtn");

    if (user) {
      if (brief) brief.textContent = `Masuk sebagai: ${user.displayName || user.email || "Mahasiswa"}`;
      if (openAccBtn) openAccBtn.style.display = "inline-flex";
      if (openLoginBtn) openLoginBtn.style.display = "none";
    } else {
      if (brief) brief.textContent = "Status: Mode Tamu (Belum masuk akun)";
      if (openAccBtn) openAccBtn.style.display = "none";
      if (openLoginBtn) openLoginBtn.style.display = "inline-flex";
    }

    applyWebTheme(localStorage.getItem(WEB_THEME_STORAGE_KEY) || "pcb", true);
    syncDarkLightButtonText();
  }

  onAuthStateChanged(auth, async (user) => {
    const subLabel = document.getElementById("userSubLabel");
    syncUnifiedSettingsUI();
    if (user) {
      const snap = await getDoc(doc(db, "users", user.uid)).catch(() => null);
      if (snap && snap.exists() && subLabel) {
        const d = snap.data();
        subLabel.textContent = `@${d.username || "mahasiswa"} • ${d.isGoogleLinked ? "Google Terhubung" : "Akun Lokal"}`;
      }
    }
  });
})();
