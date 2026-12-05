// src/lib/tokenStorage.ts
const TOKEN_KEY = 'fd_auth_token';
const USER_KEY = 'fd_auth_user';

/**
 * ⚠️ SECURITY NOTE
 * -----------------
 * localStorage is readable by any JS running on this origin. XSS = stolen token.
 * - Never trust the cached user object for AUTHORIZATION decisions; the AuthProvider
 *   revalidates via /auth/me on mount. UI guards must read from Context, not from here.
 * - Consider migrating to httpOnly cookies if/when the backend supports it.
 */
export const tokenStorage = {
  getToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      // localStorage can throw in private mode / disabled contexts
      return null;
    }
  },

  setToken(token: string): void {
    if (!token) return;
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {
      /* ignore quota / privacy errors */
    }
  },

  clearToken(): void {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* ignore */
    }
  },

  getUser<T>(): T | null {
    try {
      const raw = localStorage.getItem(USER_KEY);
      if (!raw || raw === 'undefined' || raw === 'null') return null;
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  },

  setUser<T>(user: T): void {
    if (user === undefined || user === null) {
      this.clearUser();
      return;
    }
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch {
      /* ignore */
    }
  },

  clearUser(): void {
    try {
      localStorage.removeItem(USER_KEY);
    } catch {
      /* ignore */
    }
  },

  clearAll(): void {
    this.clearToken();
    this.clearUser();
  },
};