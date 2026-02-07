// core.js — Learn Rialo shared logic (safe on ALL pages)
// Requires: styles + optional supabase.js (window.sb). Works without backend too.

document.addEventListener("DOMContentLoaded", async () => {
  // Shared UI (only if elements exist)
  if (document.getElementById("navBtn") && document.getElementById("navMenu")) setupNav();
  if (document.getElementById("modal") && document.getElementById("closeModal") && document.getElementById("modalOk")) setupModal();

  // Year (footer)
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ✅ Enforce module order (public but linear)
  enforceModuleOrder();

  // Home page widgets
  if (document.getElementById("statModules") && document.getElementById("statLessons") && document.getElementById("statPercent")) {
    renderProgress();

    // optional refresh (safe)
    window.addEventListener("focus", () => {
      renderProgress();
      renderFeed();
    });

    // safe interval
    setInterval(() => {
      if (document.getElementById("statModules")) renderProgress();
    }, 2000);
  }

  // Home page modals (only if buttons exist)
  const openProgressBtn = document.getElementById("openProgress");
  if (openProgressBtn) {
    openProgressBtn.addEventListener("click", () => {
      const p = computeProgress();
      openModal(
        "Your progress",
        `
          <p><strong>Modules completed:</strong> ${p.modulesCompleted}/3</p>
          <p><strong>Lessons completed:</strong> ${p.lessonsCompleted}/${p.totalLessons}</p>
          <p><strong>Overall progress:</strong> ${p.percent}%</p>
          <hr style="border:0;border-top:1px solid rgba(233,237,246,.10);margin:12px 0;">
          <p style="margin:0">Stored locally on this browser (no backend).</p>
        `
      );
    });
  }

  const openAboutBtn = document.getElementById("openAbout");
  if (openAboutBtn) {
    openAboutBtn.addEventListener("click", () => {
      openModal(
        "About Learn Rialo",
        `
          <p>Learning hub for newbies + community members.</p>
          <p>Tracks → Quizzes → Certificates.</p>
          <p style="margin:0">Backend is optional (accounts, verification, live feed sync).</p>
        `
      );
    });
  }

  // Quick cards + Reset (only if present)
  if (document.querySelector("[data-toast]")) setupQuickCards();

  // Feed (only if present)
  renderFeed();

  // Init page-specific sections safely
  await initProfilePage();
  initUpdatesPage();
  await initCertificatesPage();
});

/* =========================
   Module order enforcement (PUBLIC but LINEAR)
   ========================= */
function enforceModuleOrder() {
  const path = (window.location.pathname || "").toLowerCase();

  const m1Done = isTrackLessonsComplete(1);
  const m2Done = isTrackLessonsComplete(2);

  if (path.endsWith("module2.html") && !m1Done) {
    toast("Finish Track 01 before starting Track 02.");
    window.location.href = "./module1.html";
    return;
  }

  if (path.endsWith("module3.html") && !m2Done) {
    toast("Finish Track 02 before starting Track 03.");
    window.location.href = "./module2.html";
    return;
  }

  const module2Link = document.querySelector('a[href="module2.html"], a[href="./module2.html"]');
  if (module2Link && !m1Done) {
    module2Link.addEventListener("click", (e) => {
      e.preventDefault();
      toast("Finish Track 01 before starting Track 02.");
      window.location.href = "./module1.html";
    });
  }

  const module3Link = document.querySelector('a[href="module3.html"], a[href="./module3.html"]');
  if (module3Link && !m2Done) {
    module3Link.addEventListener("click", (e) => {
      e.preventDefault();
      toast("Finish Track 02 before starting Track 03.");
      window.location.href = "./module2.html";
    });
  }
}

function isTrackLessonsComplete(trackNum) {
  const total = trackNum === 1 ? 4 : trackNum === 2 ? 5 : 4;
  const key = `module${trackNum}_completed_lessons`;
  const arr = safeJson(localStorage.getItem(key), []);
  return Array.isArray(arr) && arr.length >= total;
}

/* ---------- Navigation ---------- */
function setupNav() {
  const navBtn = document.getElementById("navBtn");
  const navMenu = document.getElementById("navMenu");
  if (!navBtn || !navMenu) return;

  navBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("show");
    navBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".navLink").forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href") || "";
      const hasHash = href.includes("#");
      if (!hasHash) return;

      const [base, hash] = href.split("#");
      const hashTarget = hash ? `#${hash}` : "";

      const currentFile = (window.location.pathname.split("/").pop() || "").toLowerCase();
      const baseFile = (base.split("/").pop() || "").toLowerCase();

      const samePage =
        href.startsWith("#") ||
        (!baseFile && !!hashTarget) ||
        (baseFile === currentFile && !!hashTarget);

      if (samePage) {
        e.preventDefault();
        document.querySelector(hashTarget)?.scrollIntoView({ behavior: "smooth" });
        navMenu.classList.remove("show");
        navBtn.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!navMenu.classList.contains("show")) return;
    const isInside = navMenu.contains(e.target) || navBtn.contains(e.target);
    if (!isInside) {
      navMenu.classList.remove("show");
      navBtn.setAttribute("aria-expanded", "false");
    }
  });
}

/* ---------- Progress ---------- */
function renderProgress() {
  const p = computeProgress();
  setText("statModules", p.modulesCompleted);
  setText("statLessons", p.lessonsCompleted);
  setText("statPercent", `${p.percent}%`);
}

function computeProgress() {
  const certs = safeJson(localStorage.getItem("rialoAcademyCerts"), []);
  const modulesCompleted = Array.isArray(certs) ? certs.length : 0;

  const m1 = safeJson(localStorage.getItem("module1_completed_lessons"), []);
  const m2 = safeJson(localStorage.getItem("module2_completed_lessons"), []);
  const m3 = safeJson(localStorage.getItem("module3_completed_lessons"), []);

  const lessonsCompleted =
    (Array.isArray(m1) ? m1.length : 0) +
    (Array.isArray(m2) ? m2.length : 0) +
    (Array.isArray(m3) ? m3.length : 0);

  const totalLessons = 13;
  const percent = totalLessons > 0 ? Math.round((lessonsCompleted / totalLessons) * 100) : 0;

  return { modulesCompleted, lessonsCompleted, totalLessons, percent };
}

/* ---------- Live Feed (local) ---------- */
function renderFeed() {
  const list = document.getElementById("feedList");
  const empty = document.getElementById("feedEmpty");
  if (!list || !empty) return;

  const posts = safeJson(localStorage.getItem("rialoFeedPosts"), []);

  if (!Array.isArray(posts) || posts.length === 0) {
    list.innerHTML = "";
    empty.style.display = "block";
    return;
  }

  empty.style.display = "none";
  list.innerHTML = posts
    .map(
      (p) => `
      <div class="tItem">
        <div class="tBadge"><i class="fa-solid fa-rss"></i></div>
        <div class="tBody">
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.body)}</p>
        </div>
      </div>
    `
    )
    .join("");
}

/* ---------- Quick cards + Reset ---------- */
function setupQuickCards() {
  document.querySelectorAll("[data-toast]").forEach((btn) => {
    btn.addEventListener("click", () => toast(btn.getAttribute("data-toast")));
  });

  const resetBtn = document.getElementById("resetData");
  if (!resetBtn) return;

  resetBtn.addEventListener("click", () => {
    openModal(
      "Reset progress?",
      `
        <p>This clears certificates, progress, and local feed posts from this browser.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
          <button class="btn primary" id="confirmReset">Yes, reset</button>
          <button class="btn ghost" id="cancelReset">Cancel</button>
        </div>
      `
    );

    setTimeout(() => {
      document.getElementById("confirmReset")?.addEventListener("click", () => {
        localStorage.removeItem("rialoAcademyCerts");
        localStorage.removeItem("module1_completed_lessons");
        localStorage.removeItem("module2_completed_lessons");
        localStorage.removeItem("module3_completed_lessons");
        localStorage.removeItem("rialoFeedPosts");
        localStorage.removeItem("rialoUpdates");
        localStorage.removeItem("rialoAdminMode");
        localStorage.removeItem("rialoProfile");

        renderProgress();
        renderFeed();
        closeModal();
        toast("Reset complete.");
      });

      document.getElementById("cancelReset")?.addEventListener("click", closeModal);
    }, 0);
  });
}

/* ---------- Modal ---------- */
function setupModal() {
  const modal = document.getElementById("modal");
  if (!modal) return;

  document.getElementById("closeModal")?.addEventListener("click", closeModal);
  document.getElementById("modalOk")?.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

function openModal(title, html) {
  const modal = document.getElementById("modal");
  if (!modal) return;

  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");

  if (titleEl) titleEl.textContent = title;
  if (bodyEl) bodyEl.innerHTML = html;

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const modal = document.getElementById("modal");
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

/* ---------- Toast ---------- */
let toastTimer = null;
function toast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.style.display = "none"), 2200);
}

/* =========================
   Certificates issuance
   ========================= */
async function saveCertificate(track_id, score) {
  const fallbackLocal = (email = "Student", extra = {}) => {
    const certs = JSON.parse(localStorage.getItem("rialoAcademyCerts") || "[]");

    if (!certs.some((c) => c.module === track_id)) {
      certs.push({
        module: track_id,
        score,
        studentName: extra.studentName || email || "Rialo Learner",
        avatarUrl: extra.avatarUrl || "",
        date: new Date().toISOString(),
        backend: "local",
        ...extra,
      });
      localStorage.setItem("rialoAcademyCerts", JSON.stringify(certs));
    }

    toast("🎉 Certificate issued");
    window.location.href = "./certificates.html";
  };

  try {
    if (!window.sb?.auth || typeof window.sb.from !== "function") {
      return fallbackLocal("Rialo Learner", { reason: "no_supabase_client", studentName: "Rialo Learner", avatarUrl: "" });
    }

    const { data: userData, error: userErr } = await window.sb.auth.getUser();
    if (userErr) console.error("auth.getUser error:", userErr);

    const user = userData?.user || null;
    if (!user) {
      toast("Sign in required");
      window.location.href = "./auth.html";
      return;
    }

    const prof = await fetchMyProfile(user.id);
    const displayName = (prof?.username || prof?.full_name || "Rialo Learner").trim();
    const avatarUrl = (prof?.avatar_url || "").trim();

    const { error } = await window.sb.from("certificates").insert({ user_id: user.id, track_id, score });

    if (error) {
      console.error("Supabase insert certificate error:", error);

      if (error.code === "23505") {
        toast("Certificate already exists");
        window.location.href = "./certificates.html";
        return;
      }

      return fallbackLocal(user.email, {
        reason: "supabase_error",
        supabase_message: error.message || String(error),
        studentName: displayName,
        avatarUrl,
      });
    }

    fallbackLocal(user.email, { backend: "supabase", studentName: displayName, avatarUrl });
  } catch (e) {
    console.error("saveCertificate exception:", e);
    return fallbackLocal("Rialo Learner", { reason: "exception", message: String(e), studentName: "Rialo Learner", avatarUrl: "" });
  }
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = String(value);
}

function safeJson(str, fallback) {
  try {
    const v = JSON.parse(str);
    return v ?? fallback;
  } catch {
    return fallback;
  }
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* ---------- Certificate Logo Helpers ---------- */
/**
 * Makes the certificate logo render consistently (preview + PDF):
 * - Uses object-fit:contain with padding (no awkward cropping)
 * - Converts ./rialo-logo.png to a dataURL when possible (helps html2canvas + avoids CORS surprises)
 */
let __rialoLogoDataUrlCache = null;

async function getRialoLogoDataUrl(src = "./rialo-logo.png") {
  try {
    if (__rialoLogoDataUrlCache) return __rialoLogoDataUrlCache;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";

    const p = new Promise((resolve, reject) => {
      img.onload = () => resolve(true);
      img.onerror = () => reject(new Error("logo_load_failed"));
    });

    img.src = src;
    await p;

    const canvas = document.createElement("canvas");
    const size = 256;
    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext("2d");
    if (!ctx) return src;

    ctx.clearRect(0, 0, size, size);

    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;

    const pad = 18;
    const maxW = size - pad * 2;
    const maxH = size - pad * 2;
    const scale = Math.min(maxW / iw, maxH / ih);

    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (size - dw) / 2;
    const dy = (size - dh) / 2;

    ctx.drawImage(img, dx, dy, dw, dh);

    __rialoLogoDataUrlCache = canvas.toDataURL("image/png");
    return __rialoLogoDataUrlCache;
  } catch {
    return src;
  }
}

function buildCertificateLogoBadge(logoSrc) {
  return `
    <div style="
      width:44px;height:44px;border-radius:14px;
      background:rgba(255,255,255,.55);
      border:1px solid rgba(12,15,16,.10);
      box-shadow: inset 0 0 0 1px rgba(47,212,198,.12);
      display:flex;align-items:center;justify-content:center;
      overflow:hidden;
    ">
      <img src="${escapeAttr(logoSrc)}" alt="Rialo"
        style="
          width:100%;height:100%;
          padding:8px;
          object-fit:contain;
          display:block;
          filter: drop-shadow(0 2px 6px rgba(0,0,0,.06));
        " />
    </div>
  `;
}

/* =========================
   Supabase Profile Helpers
   ========================= */
async function getAuthedUser() {
  try {
    if (!window.sb?.auth) return null;
    const { data } = await window.sb.auth.getUser();
    return data?.user || null;
  } catch (e) {
    console.warn("getAuthedUser failed", e);
    return null;
  }
}

async function fetchMyProfile(userId) {
  try {
    if (!window.sb) return null;
    const { data, error } = await window.sb.from("profiles").select("user_id, username, full_name, avatar_url").eq("user_id", userId).maybeSingle();
    if (error) {
      console.warn("fetchMyProfile error", error);
      return null;
    }
    return data || null;
  } catch (e) {
    console.warn("fetchMyProfile failed", e);
    return null;
  }
}

async function upsertMyProfile(profile) {
  const { error } = await window.sb.from("profiles").upsert(profile, { onConflict: "user_id" });
  if (error) throw error;
}

async function uploadAvatarAndGetUrl(userId, file) {
  const ext = (file?.name?.split(".").pop() || "png").toLowerCase();
  const safeExt = ext.replace(/[^a-z0-9]/g, "") || "png";
  const path = `${userId}/avatar.${safeExt}`;

  const { error: upErr } = await window.sb.storage.from("avatars").upload(path, file, { upsert: true, contentType: file.type || "image/png" });
  if (upErr) throw upErr;

  const { data } = window.sb.storage.from("avatars").getPublicUrl(path);
  return data.publicUrl;
}

/* =========================
   Profile page logic
   ========================= */
async function initProfilePage() {
  const isProfile = !!document.querySelector(".profilePage");
  if (!isProfile) return;

  const pName = document.getElementById("pName");
  const pEmail = document.getElementById("pEmail");
  const avatarLetter = document.getElementById("avatarLetter");
  const avatarImg = document.getElementById("avatarImg");

  const user = await getAuthedUser();
  if (!user) {
    toast("Please sign in.");
    window.location.href = "./auth.html?next=profile.html";
    return;
  }

  const userEmail = (user.email || "").trim();
  if (pEmail) pEmail.textContent = userEmail || "—";

  let profile = await fetchMyProfile(user.id);

  const applyProfileToUI = (prof) => {
    const displayName = (prof?.username || prof?.full_name || "Rialo Learner").trim();
    if (pName) pName.textContent = displayName;

    if (prof?.avatar_url && avatarImg) {
      avatarImg.src = prof.avatar_url;
      avatarImg.style.display = "block";
      if (avatarLetter) avatarLetter.style.display = "none";
    } else {
      if (avatarImg) avatarImg.style.display = "none";
      if (avatarLetter) {
        avatarLetter.style.display = "block";
        avatarLetter.textContent = (displayName || "R").slice(0, 1).toUpperCase();
      }
    }
  };

  const openProfileModalSupabase = (existingProfile) => {
    openModal(
      existingProfile ? "Edit profile" : "Complete your profile",
      `
        <label style="display:block;margin-bottom:10px;">
          <span style="display:block;font-size:12px;color:rgba(12,15,16,.65);margin-bottom:6px;">Username *</span>
          <input id="profUsername" value="${escapeAttr(existingProfile?.username || "")}" placeholder="e.g. ConvertYourBets"
            style="width:100%;padding:12px;border-radius:16px;border:1px solid rgba(12,15,16,.14);background:rgba(255,255,255,.6);color:#0c0f10;outline:none;">
        </label>

        <label style="display:block;margin-bottom:10px;">
          <span style="display:block;font-size:12px;color:rgba(12,15,16,.65);margin-bottom:6px;">Profile picture</span>
          <input id="profAvatar" type="file" accept="image/*" />
          <small style="display:block;color:rgba(12,15,16,.65);margin-top:6px;">PNG/JPG recommended.</small>
        </label>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
          <button class="btn primary" id="saveProfileNow">Save</button>
          <button class="btn ghost" id="cancelProfileNow">Cancel</button>
        </div>
      `
    );

    setTimeout(() => {
      document.getElementById("cancelProfileNow")?.addEventListener("click", closeModal);

      document.getElementById("saveProfileNow")?.addEventListener("click", async () => {
        const username = (document.getElementById("profUsername")?.value || "").trim();
        const file = document.getElementById("profAvatar")?.files?.[0] || null;

        if (!username) return toast("Username is required.");

        try {
          let avatar_url = existingProfile?.avatar_url || null;
          if (file) avatar_url = await uploadAvatarAndGetUrl(user.id, file);

          await upsertMyProfile({ user_id: user.id, username, full_name: username, avatar_url });

          closeModal();
          toast("Profile saved.");
          profile = await fetchMyProfile(user.id);
          applyProfileToUI(profile);
        } catch (e) {
          console.error("Profile save failed:", e);
          toast("Failed to save profile.");
        }
      });
    }, 0);
  };

  if (!profile) {
    openProfileModalSupabase(null);
    applyProfileToUI({ username: "Rialo Learner" });
  } else {
    applyProfileToUI(profile);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#editProfileBtn");
    if (!btn) return;
    e.preventDefault();
    openProfileModalSupabase(profile);
  });

  const certs = safeJson(localStorage.getItem("rialoAcademyCerts"), []);
  const modulesCompleted = Array.isArray(certs) ? certs.length : 0;

  const m1 = safeJson(localStorage.getItem("module1_completed_lessons"), []);
  const m2 = safeJson(localStorage.getItem("module2_completed_lessons"), []);
  const m3 = safeJson(localStorage.getItem("module3_completed_lessons"), []);

  const startedModules =
    (Array.isArray(m1) && m1.length ? 1 : 0) +
    (Array.isArray(m2) && m2.length ? 1 : 0) +
    (Array.isArray(m3) && m3.length ? 1 : 0);

  const inProgress = Math.max(0, startedModules - modulesCompleted);

  setText("statCerts", modulesCompleted);
  setText("statCompleted", modulesCompleted);
  setText("statInProgress", inProgress);
  setText("statTotal", 3);

  const courses = [
    { id: 1, title: "Track 01 — Foundations", total: 4, done: Array.isArray(m1) ? m1.length : 0 },
    { id: 2, title: "Track 02 — Network & Identity", total: 5, done: Array.isArray(m2) ? m2.length : 0 },
    { id: 3, title: "Track 03 — Ecosystem", total: 4, done: Array.isArray(m3) ? m3.length : 0 },
  ];

  const anyStarted = courses.some((c) => c.done > 0);
  const empty = document.getElementById("progressEmpty");
  const list = document.getElementById("courseList");

  if (list && empty) {
    if (!anyStarted) {
      empty.style.display = "block";
      list.innerHTML = "";
    } else {
      empty.style.display = "none";
      list.innerHTML = courses
        .filter((c) => c.done > 0)
        .map((c) => {
          const pct = Math.max(0, Math.min(100, Math.round((c.done / c.total) * 100)));
          return `
            <div class="pCourse">
              <div>
                <h3>${escapeHtml(c.title)}</h3>
                <small>${c.done}/${c.total} checkpoints • ${pct}%</small>
              </div>
              <div class="pBar" aria-label="Progress bar">
                <span style="width:${pct}%"></span>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }
}

/* =========================
   Updates page logic
   ✅ Uses YOUR 8 updates
   ✅ Removes/hides admin UI (no “Admin mode: OFF” shown)
   ✅ No localStorage for updates
   ========================= */
function initUpdatesPage() {
  const isUpdates = !!document.querySelector(".updatesPage");
  if (!isUpdates) return;

  const listEl = document.getElementById("uList");
  const emptyEl = document.getElementById("uEmpty");
  const searchEl = document.getElementById("uSearch");
  const tabsEl = document.getElementById("uTabs");

  if (!listEl || !emptyEl || !searchEl || !tabsEl) return;

  // Hide admin-only UI if it exists in the HTML
  const adminBtn = document.getElementById("openAdminPost");
  if (adminBtn) adminBtn.style.display = "none";
  const adminToggleRow = document.querySelector(".uAdminToggle");
  if (adminToggleRow) adminToggleRow.style.display = "none";

  // Your provided updates (edit here whenever you want to change them)
  const RIALO_UPDATES = [
    {
      id: "u_keplr",
      title: "Rialo Integrates Keplr Wallet",
      body:
        "Rialo has announced an official integration with Keplr Wallet, making Keplr a supported wallet for interacting with the network. This collaboration improves onboarding, wallet connectivity, and overall user experience as Rialo moves closer to mainnet readiness. It also signals a focus on interoperability and mature ecosystem tooling.",
      tag: "announcement",
      pinned: true,
      author: "Admin",
      date: new Date().toISOString(),
    },
    {
      id: "u_seed",
      title: "$20M Seed Funding to Accelerate Development",
      body:
        "The team behind Rialo, Subzero Labs, raised $20 million in seed funding led by Pantera Capital, with participation from Coinbase Ventures and other major investors. The funding supports long-term infrastructure development, ecosystem growth, and enterprise-grade use cases.",
      tag: "news",
      pinned: false,
      author: "Admin",
      date: new Date().toISOString(),
    },
    {
      id: "u_real_world",
      title: "Built for Real-World Applications",
      body:
        "Rialo is designed specifically for real-world use, allowing smart contracts to interact directly with external systems and live data sources. This removes the need for complex oracle stacks and makes it easier to build applications that react to real-time events.",
      tag: "update",
      pinned: false,
      author: "Admin",
      date: new Date().toISOString(),
    },
    {
      id: "u_automation",
      title: "Native Automation and Reactive Contracts",
      body:
        "Developers on Rialo can build applications that automatically execute actions when predefined conditions are met. These reactive and scheduled transactions are handled natively by the network, enabling advanced automation without relying on off-chain bots or cron jobs.",
      tag: "update",
      pinned: false,
      author: "Admin",
      date: new Date().toISOString(),
    },
    {
      id: "u_privacy",
      title: "Confidential Computation and Privacy by Design",
      body:
        "Rialo is introducing privacy-preserving computation directly into the protocol. This allows sensitive data such as credentials, API keys, and business logic to be used securely onchain, expanding the types of applications that can safely operate on a public blockchain.",
      tag: "announcement",
      pinned: false,
      author: "Admin",
      date: new Date().toISOString(),
    },
    {
      id: "u_rwa",
      title: "Real-World Assets That Stay Connected",
      body:
        "Unlike static token representations, Rialo enables real-world assets to remain dynamically linked to live data. Assets can update, respond to external conditions, and trigger automated logic, unlocking more realistic financial and enterprise use cases.",
      tag: "update",
      pinned: false,
      author: "Admin",
      date: new Date().toISOString(),
    },
    {
      id: "u_dev_first",
      title: "Developer-First Architecture",
      body:
        "Rialo reduces development complexity by integrating core infrastructure natively. Features like automation, data access, and execution logic are part of the base layer, lowering costs and shortening build times for developers.",
      tag: "tip",
      pinned: false,
      author: "Admin",
      date: new Date().toISOString(),
    },
    {
      id: "u_momentum",
      title: "Ecosystem Expansion and Mainnet Momentum",
      body:
        "With wallet integrations, funding milestones, and active development, Rialo’s ecosystem is steadily expanding. Community activity and partner announcements indicate growing momentum as the network prepares for broader adoption.",
      tag: "news",
      pinned: false,
      author: "Admin",
      date: new Date().toISOString(),
    },
  ];

  let state = { tag: "all", q: "" };

  function formatDate(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return "";
    return d.toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function badgeForTag(tag) {
    const t = String(tag || "update").toLowerCase();
    const map = {
      announcement: { cls: "announcement", icon: "fa-bullhorn", label: "Announcement" },
      news: { cls: "news", icon: "fa-newspaper", label: "News" },
      tip: { cls: "tip", icon: "fa-lightbulb", label: "Tip" },
      update: { cls: "update", icon: "fa-rotate", label: "Update" },
    };
    return map[t] || map.update;
  }

  function loadUpdates() {
    return [...RIALO_UPDATES].sort((a, b) => {
      const ap = a.pinned ? 1 : 0;
      const bp = b.pinned ? 1 : 0;
      if (ap !== bp) return bp - ap;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }

  function applyFilters(posts) {
    const q = state.q.trim().toLowerCase();
    const tag = state.tag;

    return posts.filter((p) => {
      const matchesTag = tag === "all" || String(p.tag).toLowerCase() === tag;
      const matchesQ =
        !q || String(p.title).toLowerCase().includes(q) || String(p.body).toLowerCase().includes(q);
      return matchesTag && matchesQ;
    });
  }

  function render() {
    const all = loadUpdates();
    const posts = applyFilters(all);

    if (!posts.length) {
      listEl.innerHTML = "";
      emptyEl.style.display = "block";
      return;
    }

    emptyEl.style.display = "none";

    listEl.innerHTML = posts
      .map((p) => {
        const tagMeta = badgeForTag(p.tag);
        const pinBadge = p.pinned
          ? `<span class="uBadge pin"><i class="fa-solid fa-thumbtack"></i> Pinned</span>`
          : "";
        const tagBadge = `<span class="uBadge ${tagMeta.cls}"><i class="fa-solid ${tagMeta.icon}"></i> ${tagMeta.label}</span>`;

        return `
          <article class="uCard" data-id="${escapeAttr(p.id)}">
            <div class="uBadges">
              ${pinBadge}
              ${tagBadge}
            </div>

            <h3 class="uTitle">${escapeHtml(p.title)}</h3>
            <p class="uBody">${escapeHtml(p.body)}</p>

            <div class="uMeta">
              <span>${escapeHtml(formatDate(p.date))}</span>
              <span>${escapeHtml(p.author || "Admin")}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Tabs
  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".uTab");
    if (!btn) return;

    tabsEl.querySelectorAll(".uTab").forEach((t) => t.classList.remove("isActive"));
    btn.classList.add("isActive");

    state.tag = btn.dataset.tag;
    render();
  });

  // Search
  searchEl.addEventListener("input", () => {
    state.q = searchEl.value || "";
    render();
  });

  render();
}

/* =========================
   Certificates page logic
   - ✅ Replace "R" badge with the Rialo logo (rialo-logo.png)
   - ✅ Works in preview + PDF download
   ========================= */
async function initCertificatesPage() {
  const isCertPage = !!document.querySelector(".certPage");
  if (!isCertPage) return;

  const empty = document.getElementById("cEmpty");
  const grid = document.getElementById("cGrid");
  if (!empty || !grid) return;

  let user = null;
  let profile = null;

  try {
    if (window.sb?.auth) {
      const { data } = await window.sb.auth.getUser();
      user = data?.user || null;
      if (user?.id) profile = await fetchMyProfile(user.id);
    }
  } catch (e) {
    console.warn("Certificates: failed to load user/profile", e);
  }

  const studentName = (profile?.username || profile?.full_name || "Rialo Learner").trim();
  const avatarUrl = (profile?.avatar_url || "").trim();

  // Logo source (your favicon already uses ./rialo-logo.png)
  const RIALO_LOGO_SRC = "./rialo-logo.png";

  // Pull latest certs from Supabase (source of truth)
  try {
    if (window.sb?.auth && user?.id) {
      const { data, error } = await window.sb
        .from("certificates")
        .select("*")
        .eq("user_id", user.id)
        .order("issued_at", { ascending: false });

      if (!error && Array.isArray(data)) {
        localStorage.setItem(
          "rialoAcademyCerts",
          JSON.stringify(
            data.map((c) => ({
              module: c.track_id,
              score: c.score,
              date: c.issued_at,
              studentName,
              avatarUrl,
              backend: "supabase",
            }))
          )
        );
      }
    }
  } catch {
    // ignore; page still works from local cache
  }

  const certs = safeJson(localStorage.getItem("rialoAcademyCerts"), []);
  if (!Array.isArray(certs) || certs.length === 0) {
    empty.style.display = "block";
    grid.style.display = "none";
    grid.innerHTML = "";
    return;
  }

  certs.forEach((c) => {
    if (!c.studentName) c.studentName = studentName;
    if (!c.avatarUrl) c.avatarUrl = avatarUrl;
  });
  localStorage.setItem("rialoAcademyCerts", JSON.stringify(certs));

  empty.style.display = "none";
  grid.style.display = "grid";

  const fmtDate = (iso) => {
    const d = iso ? new Date(iso) : null;
    if (!d || isNaN(d)) return "—";
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  };

  const fmtDateTime = (iso) => {
    const d = iso ? new Date(iso) : null;
    if (!d || isNaN(d)) return "—";
    return d.toLocaleString(undefined, { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  const avatarChip = (name, avatar) => {
    const nm = (name || "R").trim();
    const av = (avatar || "").trim();

    if (av) {
      return `<img src="${escapeAttr(av)}" alt="" style="width:42px;height:42px;border-radius:999px;object-fit:cover;border:2px solid rgba(47,212,198,.40);" />`;
    }
    return `<div style="width:42px;height:42px;border-radius:999px;display:grid;place-items:center;font-weight:1000;background:rgba(47,212,198,.16);color:#0c0f10;border:2px solid rgba(47,212,198,.35);">
              ${(nm[0] || "R").toUpperCase()}
            </div>`;
  };

  // Official Seal (inline SVG, no external assets)
  const sealSVG = `
    <svg width="74" height="74" viewBox="0 0 74 74" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Official Seal">
      <defs>
        <radialGradient id="g" cx="30%" cy="30%" r="80%">
          <stop offset="0%" stop-color="rgba(47,212,198,.55)"/>
          <stop offset="55%" stop-color="rgba(47,212,198,.20)"/>
          <stop offset="100%" stop-color="rgba(12,15,16,.10)"/>
        </radialGradient>
      </defs>
      <circle cx="37" cy="37" r="34" fill="url(#g)" stroke="rgba(12,15,16,.22)" stroke-width="2"/>
      <circle cx="37" cy="37" r="26" fill="transparent" stroke="rgba(12,15,16,.18)" stroke-width="2" stroke-dasharray="2 6"/>
      <circle cx="37" cy="37" r="18" fill="rgba(255,255,255,.65)" stroke="rgba(12,15,16,.10)" stroke-width="2"/>
      <path d="M37 22l3.4 7.1 7.8.8-5.9 5.1 1.7 7.7-7-3.9-7 3.9 1.7-7.7-5.9-5.1 7.8-.8L37 22z"
            fill="rgba(12,15,16,.75)"/>
      <text x="37" y="55" text-anchor="middle"
            font-size="9.5" font-weight="900"
            fill="rgba(12,15,16,.72)"
            font-family="ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial">
        LEARN RIALO
      </text>
    </svg>
  `;

  // ✅ Logo badge HTML (used in preview)
  // Use a padded, contained logo so it blends nicely.
  const resolvedLogoSrc = await getRialoLogoDataUrl(RIALO_LOGO_SRC);
  const logoBadgeHTML = buildCertificateLogoBadge(resolvedLogoSrc);

  grid.innerHTML = certs
    .map((c, idx) => {
      const dateText = fmtDate(c?.date);
      const score = Number.isFinite(+c?.score) ? `${Math.round(+c.score)}%` : "—";
      const student = (c?.studentName || "Rialo Learner").trim();
      const module = c?.module || `Certificate #${idx + 1}`;
      const av = (c?.avatarUrl || "").trim();

      return `
        <article class="cCard">
          <div class="cCardTop">
            <div style="display:flex;align-items:center;gap:10px;">
              ${avatarChip(student, av)}
              <div>
                <h3 class="cTitle">${escapeHtml(module)}</h3>
                <p class="cSub">Awarded to: ${escapeHtml(student)}</p>
              </div>
            </div>
            <div class="cBadge" title="Certificate">
              <i class="fa-solid fa-certificate"></i>
            </div>
          </div>

          <div class="cRows">
            <div class="cRow"><span>Score</span><strong>${escapeHtml(score)}</strong></div>
            <div class="cRow"><span>Date</span><strong>${escapeHtml(dateText)}</strong></div>
          </div>

          <div class="cActions">
            <button class="btn primary" data-action="view" data-idx="${idx}">
              View <i class="fa-solid fa-eye"></i>
            </button>
            <button class="btn ghost" data-action="download" data-idx="${idx}">
              Download PDF <i class="fa-solid fa-download"></i>
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  function renderCertificateHTML(cert, issuedText) {
    const name = (cert.studentName || "Rialo Learner").trim();
    const module = cert.module || "Track Completion";
    const score = Number.isFinite(+cert.score) ? Math.round(+cert.score) : null;
    const avatar = (cert.avatarUrl || "").trim();

    const avatarHTML = avatar
      ? `<img src="${escapeAttr(avatar)}" alt="" style="width:70px;height:70px;border-radius:999px;object-fit:cover;border:3px solid rgba(47,212,198,.45);" />`
      : `<div style="width:70px;height:70px;border-radius:999px;display:grid;place-items:center;font-weight:1000;font-size:22px;background:rgba(47,212,198,.18);color:#0c0f10;border:3px solid rgba(47,212,198,.45);">
           ${(name[0] || "R").toUpperCase()}
         </div>`;

    return `
      <div id="certPrintable" style="
        background:#fff;border-radius:18px;overflow:hidden;
        border:1px solid rgba(12,15,16,.10);
        box-shadow:0 18px 60px rgba(0,0,0,.12);
        position:relative;
      ">
        <div style="
          padding:22px 24px;
          background:linear-gradient(135deg, rgba(47,212,198,.22), rgba(47,212,198,.08));
          border-bottom:1px solid rgba(12,15,16,.08);
          display:flex;align-items:center;justify-content:space-between;gap:12px;
        ">
          <div style="display:flex;align-items:center;gap:12px;">
            ${logoBadgeHTML}
            <div>
              <div style="font-weight:1000;color:#0c0f10;">Learn Rialo</div>
              <div style="font-size:12px;color:rgba(12,15,16,.65);font-weight:900;">Certificate of Completion</div>
            </div>
          </div>

          <div style="text-align:right;font-size:12px;color:rgba(12,15,16,.70);">
            <div><strong>Issued:</strong> ${escapeHtml(issuedText)}</div>
            <div><strong>Status:</strong> Completed</div>
          </div>
        </div>

        <div style="padding:30px 34px 34px;text-align:center;">
          <div style="letter-spacing:.22em;font-size:12px;font-weight:1000;color:rgba(12,15,16,.55);">
            THIS CERTIFIES THAT
          </div>

          <div style="margin-top:16px;display:flex;justify-content:center;align-items:center;gap:14px;flex-wrap:wrap;">
            ${avatarHTML}
            <div style="font-size:30px;font-weight:1000;color:#0c0f10;">${escapeHtml(name)}</div>
          </div>

          <p style="margin:12px auto 0;max-width:820px;color:rgba(12,15,16,.72);font-size:15px;line-height:1.6;">
            has successfully completed the learning track below and demonstrated understanding of the core concepts through the final assessment.
          </p>

          <div style="margin-top:12px;font-size:16px;color:rgba(12,15,16,.72);">
            <strong>Module:</strong> ${escapeHtml(module)}
          </div>

          <div style="margin-top:18px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            ${score !== null ? `<div style="padding:10px 14px;border-radius:999px;border:1px solid rgba(12,15,16,.10);font-weight:900;">Score: ${escapeHtml(score + "%")}</div>` : ""}
            <div style="padding:10px 14px;border-radius:999px;border:1px solid rgba(12,15,16,.10);font-weight:900;">Platform: Learn Rialo</div>
          </div>

          <div style="margin-top:26px;border-top:1px solid rgba(12,15,16,.10);padding-top:18px;display:flex;justify-content:center;">
            <div style="text-align:center;">
              <div style="display:inline-block;filter: drop-shadow(0 10px 18px rgba(0,0,0,.12));">
                ${sealSVG}
              </div>
              <div style="margin-top:6px;font-size:12px;font-weight:900;color:rgba(12,15,16,.70);letter-spacing:.08em;">
                OFFICIAL SEAL
              </div>
            </div>
          </div>

          <div style="margin-top:10px;color:rgba(12,15,16,.55);font-size:11px;">
            This certificate is generated by Learn Rialo.
          </div>
        </div>
      </div>
    `;
  }

  function openCertificatePreview(cert, issuedText) {
    openModal(
      "Certificate",
      `
        <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <button class="btn primary" id="certDownloadBtn">
            Download PDF <i class="fa-solid fa-download"></i>
          </button>
        </div>

        ${renderCertificateHTML(cert, issuedText)}
      `
    );

    setTimeout(() => {
      document.getElementById("certDownloadBtn")?.addEventListener("click", async () => {
        try {
          toast("Preparing PDF...");
          await downloadCertificatePDF(cert, issuedText);
        } catch (err) {
          console.error(err);
          toast("PDF download failed.");
        }
      });
    }, 0);
  }

  grid.addEventListener("click", async (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;

    const action = btn.getAttribute("data-action");
    const idx = Number(btn.getAttribute("data-idx"));
    if (!Number.isFinite(idx)) return;

    const current = safeJson(localStorage.getItem("rialoAcademyCerts"), []);
    const cert = Array.isArray(current) ? current[idx] : null;
    if (!cert) return;

    cert.studentName = (cert.studentName || studentName || "Rialo Learner").trim();
    cert.avatarUrl = (cert.avatarUrl || avatarUrl || "").trim();

    if (action === "view") {
      openCertificatePreview(cert, fmtDateTime(cert.date));
      return;
    }

    if (action === "download") {
      try {
        toast("Preparing PDF...");
        await downloadCertificatePDF(cert, fmtDateTime(cert.date));
      } catch (err) {
        console.error(err);
        toast("PDF download failed.");
      }
      return;
    }

    /*if (action === "delete") {
      current.splice(idx, 1);
      localStorage.setItem("rialoAcademyCerts", JSON.stringify(current));
      toast("Certificate deleted.");
      location.reload();
      return;
    }*/
  });

  // expose assets for PDF builder
  window.__rialoSealSVG = sealSVG;
  window.__rialoLogoSrc = resolvedLogoSrc || RIALO_LOGO_SRC;
}

/* =========================
   PDF Download Helpers
   ========================= */

/* =========================
   Avatar Cleanup (de-halo / remove dark fringe)
   - Draws avatar onto a clean background + rounded clip
   - Returns a dataURL that looks clean in your UI
   ========================= */
const __avatarCleanCache = new Map();

async function getCleanAvatarDataUrl(src, opts = {}) {
  const {
    size = 512,
    radius = 110, // rounded-square feel
    bg = "rgba(255,255,255,0.80)", // blends with your glass UI
    padding = 34, // gives logo breathing room
    mode = "contain", // "contain" for logos, "cover" for photos
    scale = 1.0, // extra zoom if you still see edges (try 1.06)
  } = opts;

  if (!src) return "";

  const key = JSON.stringify({ src, size, radius, bg, padding, mode, scale });
  if (__avatarCleanCache.has(key)) return __avatarCleanCache.get(key);

  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";

    await new Promise((res, rej) => {
      img.onload = () => res(true);
      img.onerror = () => rej(new Error("avatar_load_failed"));
      img.src = src;
    });

    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;

    const ctx = canvas.getContext("2d");
    if (!ctx) return src;

    // Background fill (this removes dark halos on transparent edges)
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);

    // Rounded-rect clip
    const r = Math.max(0, Math.min(radius, size / 2));
    ctx.save();
    ctx.beginPath();
    const w = size, h = size;
    ctx.moveTo(r, 0);
    ctx.arcTo(w, 0, w, h, r);
    ctx.arcTo(w, h, 0, h, r);
    ctx.arcTo(0, h, 0, 0, r);
    ctx.arcTo(0, 0, w, 0, r);
    ctx.closePath();
    ctx.clip();

    // Draw image with contain/cover
    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;

    const innerW = size - padding * 2;
    const innerH = size - padding * 2;

    const s =
      mode === "cover"
        ? Math.max(innerW / iw, innerH / ih)
        : Math.min(innerW / iw, innerH / ih);

    const drawW = iw * s * scale;
    const drawH = ih * s * scale;

    const dx = (size - drawW) / 2;
    const dy = (size - drawH) / 2;

    ctx.drawImage(img, dx, dy, drawW, drawH);

    ctx.restore();

    const out = canvas.toDataURL("image/png");
    __avatarCleanCache.set(key, out);
    return out;
  } catch {
    return src; // fallback if anything fails
  }
}

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[data-src="${src}"]`);
    if (existing) return resolve(true);

    const s = document.createElement("script");
    s.src = src;
    s.async = true;
    s.setAttribute("data-src", src);
    s.onload = () => resolve(true);
    s.onerror = () => reject(new Error("Failed to load: " + src));
    document.head.appendChild(s);
  });
}

async function ensurePdfLibs() {
  if (!window.html2canvas) await loadScriptOnce("https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js");
  if (!(window.jspdf && window.jspdf.jsPDF)) await loadScriptOnce("https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js");
  if (!window.html2canvas) throw new Error("html2canvas not available");
  if (!(window.jspdf && window.jspdf.jsPDF)) throw new Error("jsPDF not available");
}

async function downloadCertificatePDF(cert, issuedText) {
  await ensurePdfLibs();

  const temp = document.createElement("div");
  temp.style.position = "fixed";
  temp.style.left = "-99999px";
  temp.style.top = "0";
  temp.style.width = "1123px";
  temp.style.background = "transparent";
  temp.style.zIndex = "-1";

  const name = (cert.studentName || "Rialo Learner").trim();
  const module = cert.module || "Track Completion";
  const score = Number.isFinite(+cert.score) ? Math.round(+cert.score) : null;
  const avatar = (cert.avatarUrl || "").trim();

  const sealSVG = typeof window.__rialoSealSVG === "string" ? window.__rialoSealSVG : "";
  const logoSrc = typeof window.__rialoLogoSrc === "string" ? window.__rialoLogoSrc : "./rialo-logo.png";  const logoBadgeHTML = buildCertificateLogoBadge(logoSrc);

  const avatarHTML = avatar
    ? `<img src="${escapeAttr(avatar)}" alt="" style="width:70px;height:70px;border-radius:999px;object-fit:cover;border:3px solid rgba(47,212,198,.45);" />`
    : `<div style="width:70px;height:70px;border-radius:999px;display:grid;place-items:center;font-weight:1000;font-size:22px;background:rgba(47,212,198,.18);color:#0c0f10;border:3px solid rgba(47,212,198,.45);">
         ${(name[0] || "R").toUpperCase()}
       </div>`;

  temp.innerHTML = `
    <div id="certPdfTarget" style="width:1123px;background:#fff;border-radius:18px;overflow:hidden;border:1px solid rgba(12,15,16,.10);box-shadow:0 18px 60px rgba(0,0,0,.12);">
      <div style="padding:22px 24px;background:linear-gradient(135deg, rgba(47,212,198,.22), rgba(47,212,198,.08));border-bottom:1px solid rgba(12,15,16,.08);display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div style="display:flex;align-items:center;gap:12px;">
          ${logoBadgeHTML}
          <div>
            <div style="font-weight:1000;color:#0c0f10;">Learn Rialo</div>
            <div style="font-size:12px;color:rgba(12,15,16,.65);font-weight:900;">Certificate of Completion</div>
          </div>
        </div>
        <div style="text-align:right;font-size:12px;color:rgba(12,15,16,.70);">
          <div><strong>Issued:</strong> ${escapeHtml(issuedText)}</div>
          <div><strong>Status:</strong> Completed</div>
        </div>
      </div>

      <div style="padding:30px 34px 34px;text-align:center;">
        <div style="letter-spacing:.22em;font-size:12px;font-weight:1000;color:rgba(12,15,16,.55);">THIS CERTIFIES THAT</div>

        <div style="margin-top:16px;display:flex;justify-content:center;align-items:center;gap:14px;flex-wrap:wrap;">
          ${avatarHTML}
          <div style="font-size:30px;font-weight:1000;color:#0c0f10;">${escapeHtml(name)}</div>
        </div>

        <p style="margin:12px auto 0;max-width:820px;color:rgba(12,15,16,.72);font-size:15px;line-height:1.6;">
          has successfully completed the learning track below and demonstrated understanding of the core concepts through the final assessment.
        </p>

        <div style="margin-top:12px;font-size:16px;color:rgba(12,15,16,.72);">
          <strong>Module:</strong> ${escapeHtml(module)}
        </div>

        <div style="margin-top:18px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          ${score !== null ? `<div style="padding:10px 14px;border-radius:999px;border:1px solid rgba(12,15,16,.10);font-weight:900;">Score: ${escapeHtml(score + "%")}</div>` : ""}
          <div style="padding:10px 14px;border-radius:999px;border:1px solid rgba(12,15,16,.10);font-weight:900;">Platform: Learn Rialo</div>
        </div>

        <div style="margin-top:26px;border-top:1px solid rgba(12,15,16,.10);padding-top:18px;display:flex;justify-content:center;">
          <div style="text-align:center;">
            <div style="display:inline-block;filter: drop-shadow(0 10px 18px rgba(0,0,0,.12));">
              ${sealSVG}
            </div>
            <div style="margin-top:6px;font-size:12px;font-weight:900;color:rgba(12,15,16,.70);letter-spacing:.08em;">
              OFFICIAL SEAL
            </div>
          </div>
        </div>

        <div style="margin-top:10px;color:rgba(12,15,16,.55);font-size:11px;">
          This certificate is generated by Learn Rialo.
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(temp);

  await new Promise((r) => setTimeout(r, 180));

  const canvas = await window.html2canvas(temp.querySelector("#certPdfTarget"), {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  const imgData = canvas.toDataURL("image/png");

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });

  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();

  const imgW = pageW;
  const imgH = (canvas.height * imgW) / canvas.width;

  let y = (pageH - imgH) / 2;
  if (y < 0) y = 0;

  pdf.addImage(imgData, "PNG", 0, y, imgW, imgH, undefined, "FAST");

  const safeName = String(module).replace(/[^a-z0-9_-]+/gi, "_");
  pdf.save(`LearnRialo_${safeName}.pdf`);

  document.body.removeChild(temp);
}
