import React, { createContext, useContext, useState, useEffect } from "react";
import { api } from "@/services/api";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  sessionId: string | null;
  loading: boolean;
  login: (token: string, user: User, sessionId?: string) => void;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        // Verify httpOnly cookie or stored token against backend session store
        const res = await api.get("/auth/me");
        if (active && res.data?.authenticated && res.data?.user) {
          setUser(res.data.user);
          setSessionId(res.data.sessionId || null);
          setToken(localStorage.getItem("jac_admin_token") || "cookie-session");
          localStorage.setItem("jac_admin_user", JSON.stringify(res.data.user));
        }
      } catch {
        if (active) {
          localStorage.removeItem("jac_admin_token");
          localStorage.removeItem("jac_admin_user");
          setToken(null);
          setUser(null);
          setSessionId(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const login = (newToken: string, newUser: User, newSessionId?: string) => {
    localStorage.setItem("jac_admin_token", newToken);
    localStorage.setItem("jac_admin_user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
    setSessionId(newSessionId || null);
  };

  const logout = async () => {
    try {
      await api.delete("/auth/logout");
    } catch {
      // ignore
    } finally {
      localStorage.removeItem("jac_admin_token");
      localStorage.removeItem("jac_admin_user");
      setToken(null);
      setUser(null);
      setSessionId(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        sessionId,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
