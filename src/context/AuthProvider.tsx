import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AuthContext,
  type AuthStatus,
  type RegisterInput,
} from "./AuthContext";
import { authService } from "../services/authService";
import type { User } from "../types/auth.types";

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(() =>
    authService.getStoredUser(),
  );
  const [status, setStatus] = useState<AuthStatus>(() =>
    authService.hasToken() ? "loading" : "unauthenticated",
  );

  const bootstrappedRef = useRef(false);

  useEffect(() => {
    if (bootstrappedRef.current) return;
    bootstrappedRef.current = true;

    if (!authService.hasToken()) {
      setUser(null);
      setStatus("unauthenticated");
      return;
    }

    authService
      .fetchMe()
      .then((u) => {
        setUser(u);
        setStatus("authenticated");
      })
      .catch(() => {
        authService.logout();
        setUser(null);
        setStatus("unauthenticated");
      });
  }, []);

  useEffect(() => {
    const handler = () => {
      setUser(null);
      setStatus("unauthenticated");
    };
    window.addEventListener("auth:unauthorized", handler);
    return () => window.removeEventListener("auth:unauthorized", handler);
  }, []);

  const login = useCallback(
    async (identifier: string, password: string): Promise<User> => {
      setStatus("loading");
      try {
        const { user: u } = await authService.login(identifier, password);
        setUser(u);
        setStatus("authenticated");
        return u;
      } catch (err) {
        setStatus("unauthenticated");
        throw err;
      }
    },
    [],
  );

  const register = useCallback(
    async (payload: RegisterInput): Promise<User> => {
      setStatus("loading");
      try {
        const u = await authService.register(payload);
        setUser(u);
        setStatus("authenticated");
        return u;
      } catch (err) {
        setStatus("unauthenticated");
        throw err;
      }
    },
    [],
  );

  const registerAdmin = useCallback(
    async (payload: RegisterInput): Promise<User> => {
      setStatus("loading");
      try {
        const u = await authService.registerAdmin(payload);
        setUser(u);
        setStatus("authenticated");
        return u;
      } catch (err) {
        setStatus("unauthenticated");
        throw err;
      }
    },
    [],
  );

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setStatus("unauthenticated");
  }, []);

  const refreshUser = useCallback(async (): Promise<User | null> => {
    if (!authService.hasToken()) {
      setUser(null);
      setStatus("unauthenticated");
      return null;
    }
    try {
      const u = await authService.fetchMe();
      setUser(u);
      setStatus("authenticated");
      return u;
    } catch {
      authService.logout();
      setUser(null);
      setStatus("unauthenticated");
      return null;
    }
  }, []);

  const changePassword = useCallback(
    async (oldPassword: string, newPassword: string): Promise<void> => {
      await authService.changePassword({ oldPassword, newPassword });
      await refreshUser();
    },
    [refreshUser],
  );

  const value = useMemo(
    () => ({
      user,
      status,
      isAuthenticated: status === "authenticated" && !!user,
      isAdmin: user?.role === "admin",
      isChef: user?.role === "chef",
      isCustomer: user?.role === "customer",
      isRestaurantChef:
        user?.role === "chef" && user?.chefType === "restaurant",
      isHousewifeChef: user?.role === "chef" && user?.chefType === "housewife",
      mustChangePassword: !!user?.mustChangePassword,
      login,
      register,
      registerAdmin,
      logout,
      refreshUser,
      changePassword,
    }),
    [
      user,
      status,
      login,
      register,
      registerAdmin,
      logout,
      refreshUser,
      changePassword,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
