// src/api/authApi.ts
import { axiosClient } from "./axiosClient";
import type {
  ChangePasswordPayload,
  ChefFilter,
  CreateChefPayload,
  CreateChefResponse,
  LoginPayload,
  LoginResponse,
  RegisterAdminPayload,
  RegisterCustomerPayload,
  RegisterResponse,
  UpdateChefPayload,
  User,
  PagedUsersResponse,
} from "../types/auth.types";

const BASE = "/auth";

export const authApi = {
  // ── Public ───────────────────────────────────────────
  login: (payload: LoginPayload) =>
    axiosClient
      .post<LoginResponse>(`${BASE}/login`, payload, { skipAuth: true })
      .then((r) => r.data),

  registerCustomer: (payload: RegisterCustomerPayload) =>
    axiosClient
      .post<RegisterResponse>(`${BASE}/register`, payload, { skipAuth: true })
      .then((r) => r.data),

  registerAdmin: (payload: RegisterAdminPayload) =>
    axiosClient
      .post<RegisterResponse>(`${BASE}/register-admin`, payload, { skipAuth: true })
      .then((r) => r.data),

  // ── Authenticated ────────────────────────────────────
  getMe: () =>
    axiosClient.get<{ user: User }>(`${BASE}/me`).then((r) => r.data.user),

  changePassword: (payload: ChangePasswordPayload) =>
    axiosClient
      .put<{ message: string }>(`${BASE}/change-password`, payload)
      .then((r) => r.data),

  // ── Admin only: chef management ──────────────────────
  createChef: (payload: CreateChefPayload) =>
    axiosClient.post<CreateChefResponse>(`${BASE}/admin/chefs`, payload).then((r) => r.data),

  getAllChefs: (chefType?: ChefFilter) =>
    axiosClient
      .get<{ count: number; chefs: User[] }>(`${BASE}/admin/chefs`, {
        params: chefType && chefType !== "all" ? { chefType } : undefined,
      })
      .then((r) => r.data.chefs),

  updateChef: (id: number, payload: UpdateChefPayload) =>
    axiosClient
      .put<{ message: string; chef: User }>(`${BASE}/admin/chefs/${id}`, payload)
      .then((r) => r.data),

  deleteChef: (id: number) =>
    axiosClient
      .delete<{ message: string }>(`${BASE}/admin/chefs/${id}`)
      .then((r) => r.data),

  getAllUsersAdmin: (params?: { role?: string; page?: number; limit?: number; search?: string }) =>
    axiosClient
      .get<PagedUsersResponse>(`${BASE}/admin/users`, { params })
      .then((r) => r.data),
};