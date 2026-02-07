// auth.js — Auth functions + auth page UI wiring + guards
// Requires: supabase-js CDN + supabase.js (window.sb)

function isReady() {
  return !!(window.sb && window.sb.auth);
}

function setMsg(msgEl, text) {
  if (msgEl) msgEl.textContent = text || "";
}

async function signUp(email, password) {
  return window.sb.auth.signUp({ email, password });
}

async function signIn(email, password) {
  return window.sb.auth.signInWithPassword({ email, password });
}

async function signOut() {
  return window.sb.auth.signOut();
}

async function getSession() {
  const { data, error } = await window.sb.auth.getSession();
  if (error) return null;
  return data.session || null;
}

function isAuthPage() {
  // Auth page is detected by presence of auth form buttons
  return !!document.getElementById("btnSignIn") && !!document.getElementById("btnSignUp");
}

function isProtectedPage() {
  // Only these pages require login (your rule)
  const path = (window.location.pathname || "").toLowerCase();
  return path.endsWith("/profile.html") || path.endsWith("/certificates.html") ||
         path.endsWith("profile.html") || path.endsWith("certificates.html");
}

async function requireAuthOrRedirect() {
  const session = await getSession();
  if (!session) {
    // keep where they were trying to go
    const next = encodeURIComponent(window.location.pathname.split("/").pop() || "profile.html");
    window.location.href = `./auth.html?next=${next}`;
    return null;
  }
  return session;
}

document.addEventListener("DOMContentLoaded", async () => {
  // If Supabase isn't ready, don't crash everything
  if (!isReady()) {
    // If we're on auth page, show a useful message
    const msgEl = document.getElementById("authMsg");
    if (msgEl) {
      setMsg(msgEl, "Auth is not configured. Check supabase.js and ensure it loads before auth.js.");
    }
    return;
  }

  // 1) Guard protected pages (Profile + Certificates ONLY)
  if (isProtectedPage()) {
    const session = await requireAuthOrRedirect();
    if (!session) return; // redirected
  }

  // 2) If user is already signed in and opens auth.html, send them to Profile
  if (isAuthPage()) {
    const session = await getSession();
    if (session) {
      window.location.href = "./profile.html";
      return;
    }
  }

  // 3) Wire Sign Out button (Profile)
  const signOutBtn = document.getElementById("signOutBtn");
  if (signOutBtn) {
    signOutBtn.addEventListener("click", async () => {
      try {
        await signOut();
      } finally {
        window.location.href = "./index.html";
      }
    });
  }

  // 4) Auth page wiring (auth.html)
  const btnIn = document.getElementById("btnSignIn");
  const btnUp = document.getElementById("btnSignUp");

  if (btnIn && btnUp) {
    const emailEl = document.getElementById("authEmail");
    const passEl = document.getElementById("authPass");
    const msgEl = document.getElementById("authMsg");

    const nextParam = new URLSearchParams(window.location.search).get("next");
    const nextSafe =
      nextParam && /^[a-z0-9._-]+\.html$/i.test(nextParam) ? `./${nextParam}` : "./profile.html";

    const getCreds = () => {
      const email = (emailEl?.value || "").trim();
      const password = passEl?.value || "";
      return { email, password };
    };

    const disable = (v) => {
      btnIn.disabled = !!v;
      btnUp.disabled = !!v;
    };

    const doSignIn = async () => {
      const { email, password } = getCreds();

      if (!email || !password) {
        setMsg(msgEl, "Enter email and password.");
        return;
      }

      disable(true);
      setMsg(msgEl, "Signing in...");

      const { error } = await signIn(email, password);

      if (error) {
        disable(false);
        setMsg(msgEl, error.message);
        return;
      }

      setMsg(msgEl, "Signed in. Redirecting...");
      window.location.href = nextSafe;
    };

    const doSignUp = async () => {
      const { email, password } = getCreds();

      if (!email || !password) {
        setMsg(msgEl, "Enter email and password.");
        return;
      }

      if (password.length < 6) {
        setMsg(msgEl, "Password must be at least 6 characters.");
        return;
      }

      disable(true);
      setMsg(msgEl, "Creating account...");

      const { data, error } = await signUp(email, password);

      if (error) {
        disable(false);
        setMsg(msgEl, error.message);
        return;
      }

      // Supabase may require email confirmation depending on your settings
      const needsConfirm = !data?.session;
      disable(false);

      if (needsConfirm) {
        setMsg(msgEl, "Account created. Check your email to confirm, then sign in.");
      } else {
        setMsg(msgEl, "Account created. Redirecting...");
        window.location.href = nextSafe;
      }
    };

    btnIn.addEventListener("click", doSignIn);
    btnUp.addEventListener("click", doSignUp);

    // Enter key submits Sign In
    if (passEl) {
      passEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") doSignIn();
      });
    }
    if (emailEl) {
      emailEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") doSignIn();
      });
    }
  }
});
