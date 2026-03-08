function getToken() {
  return localStorage.getItem("staff_token");
}

function setToken(token) {
  localStorage.setItem("staff_token", token);
}

function clearToken() {
  localStorage.removeItem("staff_token");
  localStorage.removeItem("staff_user");
}

function setUser(user) {
  if (!user) {
    localStorage.removeItem("staff_user");
    return;
  }
  localStorage.setItem("staff_user", JSON.stringify(user));
}

function getUser() {
  try {
    const raw = localStorage.getItem("staff_user");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function api(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { raw: text };
  }
  if (!res.ok) {
    const message = data?.message || `HTTP ${res.status}`;
    const err = new Error(message);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

function toast(message) {
  const el = document.getElementById("toast");
  if (!el) return alert(message);
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(el.__t);
  el.__t = setTimeout(() => el.classList.remove("show"), 2800);
}

function setBusy(el, busy, labelWhenBusy = "Đang xử lý...") {
  if (!el) return;
  if (busy) {
    el.dataset.prevText = el.textContent;
    el.textContent = labelWhenBusy;
    el.disabled = true;
    el.classList.add("is-busy");
  } else {
    if (el.dataset.prevText) el.textContent = el.dataset.prevText;
    el.disabled = false;
    el.classList.remove("is-busy");
  }
}

async function withBusy(el, fn, labelWhenBusy) {
  try {
    setBusy(el, true, labelWhenBusy);
    return await fn();
  } finally {
    setBusy(el, false);
  }
}

function confirmDanger(message) {
  return window.confirm(message || "Bạn chắc chắn?");
}

function requireRole(roles, { redirectTo } = {}) {
  const user = getUser();
  if (!user) {
    if (redirectTo) { window.location.href = redirectTo; return false; }
    toast("Vui lòng đăng nhập.");
    return false;
  }
  if (user.type === "customer" || !roles.includes(user.role)) {
    if (redirectTo) { window.location.href = redirectTo; return false; }
    toast("Bạn không có quyền xem trang này.");
    return false;
  }
  return true;
}

function requireAuth(redirectTo = "/") {
  const user = getUser();
  if (!user) {
    window.location.href = redirectTo;
    return false;
  }
  return true;
}

/** Chỉ cho phép khách (type customer). Staff redirect về / */
function requireCustomer(redirectTo = "/") {
  const user = getUser();
  if (!user) {
    window.location.href = redirectTo;
    return false;
  }
  if (user.type !== "customer") {
    window.location.href = "/";
    return false;
  }
  return true;
}

function logout(redirectTo) {
  clearToken();
  setUser(null);
  window.location.href = redirectTo || "/";
}

function updateAuthPill() {
  const user = getUser();
  const pill = document.getElementById("authPill");
  const accountLink = document.getElementById("topbarAccountLink");
  const logoutBtn = document.getElementById("topbarLogoutBtn");
  if (pill) pill.innerHTML = "Trạng thái: <strong>" + formatUserLabel() + "</strong>";
  if (accountLink) accountLink.style.display = user ? "inline-flex" : "none";
  if (logoutBtn) {
    logoutBtn.style.display = user ? "inline-flex" : "none";
    if (!logoutBtn._bound) {
      logoutBtn._bound = true;
      logoutBtn.addEventListener("click", function () {
        const u = getUser();
        logout("/");
      });
    }
  }
}

function formatUserLabel() {
  const user = getUser();
  if (!user) return "Chưa đăng nhập";
  if (user.type === "customer") return user.username ? `${user.username} (Khách)` : "Khách";
  return `${user.username} (${user.role})`;
}

window.__demo = {
  api,
  toast,
  getToken,
  setToken,
  clearToken,
  setUser,
  getUser,
  setBusy,
  withBusy,
  confirmDanger,
  requireRole,
  requireAuth,
  requireCustomer,
  formatUserLabel,
  logout,
  updateAuthPill,
};

