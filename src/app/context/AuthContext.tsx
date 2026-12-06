import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { getAccount } from '../api/account';
import { clearToken, getToken } from '../api/tokenStore';
import type { AdminUserDTO } from '../api/types';
import { demoLogin } from '../demo/demoSession';
import { demoUserByLogin, toAccount } from '../demo/demoUsers';

interface AuthContextType {
  user: AdminUserDTO | null;
  loading: boolean;
  /** Re-reads the signed-in account from the backend (call after login). */
  refreshUser: () => Promise<AdminUserDTO | null>;
  /** Forgets the token and the cached account. */
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUserDTO | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    // Demo accounts have no token and no server; their account is built locally.
    const demo = demoUserByLogin(demoLogin());
    if (demo) {
      const account = toAccount(demo);
      setUser(account);
      setLoading(false);
      return account;
    }
    if (!getToken()) {
      setUser(null);
      setLoading(false);
      return null;
    }
    try {
      const data = await getAccount();
      setUser(data);
      return data;
    } catch {
      // An expired or rejected token is the same as being signed out.
      clearToken();
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  return <AuthContext.Provider value={{ user, loading, refreshUser, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}