// src/types/auth.types.ts
export type UserRole = "admin" | "chef" | "customer";
export type ChefType = "restaurant" | "housewife";

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: UserRole;
  chefType?: ChefType | null; // only for role === "chef"
  specialty?: string | null;
  address?: string | null;
  mustChangePassword?: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

/** `identifier` is email for everyone, OR phone for housewife chefs. */
export interface LoginPayload {
  identifier: string;
  password: string;
}

/** Backward-compat alias if anything still sends `{ email, password }`. */
export type LegacyLoginPayload = { email: string; password: string };

export interface LoginResponse {
  message: string;
  user: User;
  token: string;
  mustChangePassword?: boolean;
}

export interface RegisterCustomerPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
}

export type RegisterAdminPayload = RegisterCustomerPayload;

export interface RegisterResponse {
  message: string;
  user: User;
  token: string;
}

export interface ChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
}

export interface CreateChefPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
  specialty?: string;
  address?: string;
  chefType: ChefType; // required
}

export interface UpdateChefPayload {
  name?: string;
  phone?: string;
  specialty?: string;
  address?: string;
  isActive?: boolean;
  chefType?: ChefType;
  password?: string;
}

export interface CreateChefResponse {
  message: string;
  chef: User;
  credentials: {
    email: string;
    phone: string | null;
    password: string;
    loginWith: string[]; // ['email'] | ['email', 'phone']
  };
}

// src/types/auth.types.ts (add this at the bottom)

export interface PagedUsersResponse {
  total: number;
  page: number;
  pages: number;
  users: User[];
}

/** For UI: which tab / filter. `"all"` is a UI-only convenience. */
export type ChefFilter = ChefType | "all";