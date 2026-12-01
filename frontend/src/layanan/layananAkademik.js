const API_BASE = (import.meta.env.VITE_API_BASE_URL || "/api").replace(
  /\/+$/,
  "",
);
const SESSION_KEY = "smk-akademik-session";

export class ApiError extends Error {
  constructor(message, { status = 0, errors = {}, payload = null } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
    this.payload = payload;
  }
}

export function readStoredSession() {
  for (const storage of [window.localStorage, window.sessionStorage]) {
    try {
      const raw = storage.getItem(SESSION_KEY);
      if (raw) return { session: JSON.parse(raw), storage };
    } catch {
      storage.removeItem(SESSION_KEY);
    }
  }
  return { session: null, storage: null };
}

export function storeSession(session, remember = false) {
  clearStoredSession();
  const storage = remember ? window.localStorage : window.sessionStorage;
  storage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearStoredSession() {
  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);
}

async function request(
  path,
  { method = "GET", body, params, auth = true } = {},
) {
  const query = params ? new URLSearchParams(params).toString() : "";
  const { session } = readStoredSession();
  const headers = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth && session?.token) headers.Authorization = `Bearer ${session.token}`;

  let response;
  try {
    response = await fetch(
      `${API_BASE}/${path.replace(/^\/+/, "")}${query ? `?${query}` : ""}`,
      {
        method,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
      },
    );
  } catch {
    throw new ApiError(
      "Tidak dapat terhubung ke server akademik. Periksa koneksi backend dan alamat API.",
    );
  }

  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : null;

  if (!response.ok) {
    if (response.status === 401 && auth) {
      clearStoredSession();
      window.dispatchEvent(new CustomEvent("smk:auth-expired"));
    }
    const errors = payload?.errors || {};
    const validationMessage = Object.values(errors)
      .flat()
      .filter(Boolean)
      .join(" ");
    throw new ApiError(
      validationMessage ||
        payload?.message ||
        `Permintaan gagal (${response.status}).`,
      { status: response.status, errors, payload },
    );
  }

  return payload;
}

function list(path, params) {
  return request(path, { params }).then((payload) => ({
    data: Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.data)
        ? payload.data
        : [],
    links: payload?.links || null,
    meta: payload?.meta || null,
  }));
}

function resource(path, { method = "GET", body, params } = {}) {
  return request(path, { method, body, params });
}

async function findProfile(path, user) {
  let page = 1;
  while (page <= 100) {
    const result = await list(path, { per_page: 100, page });
    const profile = result.data.find(
      (record) => Number(record.user?.id) === Number(user.id),
    );
    if (profile) return profile;
    if (page >= Number(result.meta?.last_page || 1)) return null;
    page += 1;
  }
  return null;
}

export const api = {
  request,
  list,
  login: (credentials) =>
    request("login", { method: "POST", body: credentials, auth: false }),
  logout: () => request("logout", { method: "POST" }),
  me: () => request("me"),
  updateProfile: (body) => request("me", { method: "PUT", body }),
  changePassword: (body) => request("me/password", { method: "PUT", body }),
  dashboardStats: () => request("dashboard/stats"),
  schedules: (params) => list("jadwal-saya", params),
  grades: (params) => list("nilai-saya", params),
  report: () => request("rapor-saya"),
  studentProfile: (user) => findProfile("siswa", user),
  teacherProfile: (user) => findProfile("guru", user),
  users: (params) => list("users", params),
  students: (params) => list("siswa", params),
  teachers: (params) => list("guru", params),
  classes: (params) => list("kelas", params),
  subjects: (params) => list("mata-pelajaran", params),
  schedulesAll: (params) => list("jadwal", params),
  gradesAll: (params) => list("nilai", params),
  create: (path, body) => resource(path, { method: "POST", body }),
  update: (path, id, body) =>
    resource(`${path}/${id}`, { method: "PUT", body }),
  remove: (path, id) => resource(`${path}/${id}`, { method: "DELETE" }),
};

export const roleHome = {
  admin: "/admin/dashboard",
  guru: "/guru/dashboard",
  siswa: "/siswa/dashboard",
};
