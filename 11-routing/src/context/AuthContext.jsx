import { createContext, use, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const AuthContext = createContext(null);

const isStoredUser = (value) => value === null || typeof value === 'string';

// A pretend login: we only store a display name. A real app would call an API
// and keep a token. The shape of the context stays the same.
export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('user', null, isStoredUser);

  const login = useCallback((name) => setUser(name.trim()), [setUser]);
  const logout = useCallback(() => setUser(null), [setUser]);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);

  return <AuthContext value={value}>{children}</AuthContext>;
}

export function useAuth() {
  const context = use(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used inside an <AuthProvider>.');
  }
  return context;
}
