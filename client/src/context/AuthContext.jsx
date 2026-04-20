import { createContext, useContext, useMemo, useState } from "react";
import { createAuthApi, api } from "../api/axios";

const AuthContext = createContext(null);

const TOKEN_KEY = "library_tokens";
const USER_KEY = "library_user";

export const AuthProvider = ({ children }) => {
  const [tokens, setTokensState] = useState(() => {
    const raw = localStorage.getItem(TOKEN_KEY);
    return raw ? JSON.parse(raw) : null;
  });
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  });

  const setTokens = (next) => {
    const value = {
      accessToken: next.accessToken,
      refreshToken: next.refreshToken || tokens?.refreshToken,
    };
    setTokensState(value);
    localStorage.setItem(TOKEN_KEY, JSON.stringify(value));
  };

  const login = (payload) => {
    setTokens(payload);
    setUser(payload.user);
    localStorage.setItem(USER_KEY, JSON.stringify(payload.user));
  };

  const logout = async () => {
    try {
      if (tokens?.refreshToken) {
        await api.post("/auth/logout", { refreshToken: tokens.refreshToken });
      }
    } catch (_) {}
    setTokensState(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  };

  const authApi = useMemo(
    () => createAuthApi(() => tokens, setTokens, logout),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tokens]
  );

  return (
    <AuthContext.Provider value={{ tokens, user, setUser, login, logout, authApi }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
