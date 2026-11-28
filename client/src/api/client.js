// One place that talks to the backend. Adds the token and refreshes it when it expires.
export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const ACCESS_KEY = "fb_access";
const REFRESH_KEY = "fb_refresh";
const NO_REFRESH = ["/api/auth/login", "/api/auth/register", "/api/auth/refresh"];

export const getAccessToken = () => localStorage.getItem(ACCESS_KEY);

export const setTokens = ({ accessToken, refreshToken }) => {
  localStorage.setItem(ACCESS_KEY, accessToken);
  localStorage.setItem(REFRESH_KEY, refreshToken);
};

export const clearTokens = () => {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
};

let refreshing = null;

async function refreshTokens() {
  const refreshToken = localStorage.getItem(REFRESH_KEY);
  if (!refreshToken) throw new Error("No refresh token");

  const res = await fetch(`${API_URL}/api/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Session expired");

  setTokens(json.data);
}

async function request(path, { method = "GET", body, retry = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = getAccessToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Cannot reach the server. Check your connection and try again.");
  }

  let json = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }

  // Access token expired: get a new pair once, then repeat the request.
  if (res.status === 401 && retry && !NO_REFRESH.includes(path)) {
    try {
      refreshing = refreshing || refreshTokens();
      await refreshing;
    } catch {
      clearTokens();
      window.dispatchEvent(new Event("fb:logout"));
      throw new Error("Session expired, please log in again");
    } finally {
      refreshing = null;
    }
    return request(path, { method, body, retry: false });
  }

  if (!res.ok) throw new Error((json && json.message) || "Something went wrong");
  return json;
}

export const api = {
  get: (path) => request(path).then((r) => r.data),
  post: (path, body) => request(path, { method: "POST", body }).then((r) => r.data),
  put: (path, body) => request(path, { method: "PUT", body }).then((r) => r.data),
  del: (path) => request(path, { method: "DELETE" }),
};
