import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import api, { getErrorMessage } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  const refreshUser = useCallback(async () => {
    try {
      const { data } = await api.get("/auth/me");
      setUser(data.data.user);
      setAuthError("");
      return data.data.user;
    } catch (error) {
      if (error.response?.status === 401) {
        setUser(null);
        setAuthError("");
        return null;
      }
      setAuthError(getErrorMessage(error));
      throw error;
    }
  }, []);

  useEffect(() => {
    refreshUser()
      .catch((error) => setAuthError(getErrorMessage(error)))
      .finally(() => setLoading(false));
  }, [refreshUser]);

  const retryAuthentication = useCallback(async () => {
    setLoading(true);
    try {
      return await refreshUser();
    } catch (error) {
      setAuthError(getErrorMessage(error));
      return null;
    } finally {
      setLoading(false);
    }
  }, [refreshUser]);

  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    setUser(data.data.user);
    setAuthError("");
    return data.data.user;
  };

  const register = async (details) => {
    const { data } = await api.post("/auth/register", details);
    setUser(data.data.user);
    setAuthError("");
    return data.data.user;
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
    setAuthError("");
  };

  const value = useMemo(() => ({
    user,
    loading,
    authError,
    login,
    logout,
    retryAuthentication,
    refreshUser,
    register,
    setUser
  }), [user, loading, authError, refreshUser, retryAuthentication]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
