// src/services/authService.ts
import { authApi } from "../api/authApi";
import { tokenStorage } from "../lib/tokenStorage";
import type {
  ChangePasswordPayload,
  LoginPayload,
  RegisterAdminPayload,
  RegisterCustomerPayload,
  User,
} from "../types/auth.types";

export interface LoginResult {
  user: User;
  mustChangePassword: boolean;
}

export const authService = {
  async login(identifier: string, password: string): Promise<LoginResult> {
    const payload: LoginPayload = { identifier, password };
    const res = await authApi.login(payload);
    tokenStorage.setToken(res.token);
    tokenStorage.setUser(res.user);
    return {
      user: res.user,
      mustChangePassword: !!res.mustChangePassword,
    };
  },

  async register(payload: RegisterCustomerPayload): Promise<User> {
    const res = await authApi.registerCustomer(payload);
    tokenStorage.setToken(res.token);
    tokenStorage.setUser(res.user);
    return res.user;
  },

  async registerAdmin(payload: RegisterAdminPayload): Promise<User> {
    const res = await authApi.registerAdmin(payload);
    tokenStorage.setToken(res.token);
    tokenStorage.setUser(res.user);
    return res.user;
  },

  async fetchMe(): Promise<User> {
    const user = await authApi.getMe();
    tokenStorage.setUser(user);
    return user;
  },

  async changePassword(payload: ChangePasswordPayload): Promise<void> {
    await authApi.changePassword(payload);
  },

  logout(): void {
    tokenStorage.clearAll();
  },

  getStoredUser(): User | null {
    return tokenStorage.getUser<User>();
  },

  hasToken(): boolean {
    return !!tokenStorage.getToken();
  },
};