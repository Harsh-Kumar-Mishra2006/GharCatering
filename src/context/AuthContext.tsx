// src/context/AuthContext.tsx
import { createContext } from "react";
import type { User } from "../types/auth.types";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
}

export interface AuthContextValue {
  user: User | null;
  status: AuthStatus;

  isAuthenticated: boolean;
  isAdmin: boolean;
  isChef: boolean;
  isCustomer: boolean;
  isRestaurantChef: boolean;
  isHousewifeChef: boolean;
  mustChangePassword: boolean;

  /** `identifier` is email, or phone for housewife chefs. */
  login: (identifier: string, password: string) => Promise<User>;
  register: (payload: RegisterInput) => Promise<User>;
  registerAdmin: (payload: RegisterInput) => Promise<User>;
  logout: () => void;
  refreshUser: () => Promise<User | null>;
  changePassword: (oldPassword: string, newPassword: string) => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);
