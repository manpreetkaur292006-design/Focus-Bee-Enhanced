import { createContext, useContext, useEffect, useState } from "react";
import { api, clearTokens, getAccessToken, setTokens } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On page load, restore the session if a token exists.
  useEffect(() => {
    if (!getAccessToken()) {
      setLoading(false);
      return;
    }
    api
      .get("/api/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => clearTokens())
      .finally(() => setLoading(false));
  }, []);

  // The API layer fires this when the refresh token also expires.
  useEffect(() => {
    const onLogout = () => setUser(null);
    window.addEventListener("fb:logout", onLogout);
    return () => window.removeEventListener("fb:logout", onLogout);
  }, []);

  const authenticate = async (path, body) => {
    const data = await api.post(path, body);
    setTokens(data);
    setUser(data.user);
    return data.user;
  };

  const login = (body) => authenticate("/api/auth/login", body);
  const register = (body) => authenticate("/api/auth/register", body);

  const logout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch {
      // logging out locally is enough if the server cannot be reached
    }
    clearTokens();
    setUser(null);
  };

  const updateUser = (patch) => setUser((u) => ({ ...u, ...patch }));

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
