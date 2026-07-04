import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { authApi, getStoredAuthToken, setAuthToken } from '../lib/api';
import type { AuthResponse, UserProfile } from '../types';

interface AuthContextValue {
  user: UserProfile | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = getStoredAuthToken();

    if (!storedToken) {
      setLoading(false);
      return;
    }

    setToken(storedToken);
    const storedUser = localStorage.getItem('edu-platform-user');

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authApi.login({ email, password });
    const payload = response.data as AuthResponse;

    setAuthToken(payload.token);
    setToken(payload.token);
    setUser(payload.user);
    localStorage.setItem('edu-platform-user', JSON.stringify(payload.user));
  };

  const register = async (name: string, email: string, password: string) => {
    const response = await authApi.register({ name, email, password });
    const payload = response.data as UserProfile;

    setUser(payload);
    localStorage.setItem('edu-platform-user', JSON.stringify(payload));

    await login(email, password);
  };

  const logout = () => {
    setAuthToken(null);
    setToken(null);
    setUser(null);
    localStorage.removeItem('edu-platform-user');
  };

  const value = useMemo<AuthContextValue>(
    () => ({ user, token, loading, login, register, logout }),
    [loading, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
