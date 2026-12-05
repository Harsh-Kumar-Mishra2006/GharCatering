// src/api/menuApi.ts
import { axiosClient } from './axiosClient';
import type { CreateMenuPayload, Menu, UpdateMenuPayload } from '../types/menu.types';

const BASE = '/menus';

export const menuApi = {
  // ── Public / Customer ────────────────────────────────
  getActiveMenus: () =>
    axiosClient.get<{ count: number; menus: Menu[] }>(BASE).then((r) => r.data.menus),

  getMenuById: (id: number) =>
    axiosClient.get<{ menu: Menu }>(`${BASE}/${id}`).then((r) => r.data.menu),

  // ── Admin Only ───────────────────────────────────────
  adminGetAllMenus: () =>
    axiosClient.get<{ count: number; menus: Menu[] }>(`${BASE}/admin/all`).then((r) => r.data.menus),

  createMenu: (payload: CreateMenuPayload) =>
    axiosClient.post<{ message: string; menu: Menu }>(BASE, payload).then((r) => r.data),

  updateMenu: (id: number, payload: UpdateMenuPayload) =>
    axiosClient.put<{ message: string; menu: Menu }>(`${BASE}/${id}`, payload).then((r) => r.data),

  addItemsToMenu: (id: number, foodItemIds: number[]) =>
    axiosClient
      .post<{ message: string; menu: Menu }>(`${BASE}/${id}/items`, { foodItemIds })
      .then((r) => r.data),

  removeItemsFromMenu: (id: number, foodItemIds: number[]) =>
    axiosClient
      .delete<{ message: string; menu: Menu }>(`${BASE}/${id}/items`, { data: { foodItemIds } })
      .then((r) => r.data),

  deleteMenu: (id: number) =>
    axiosClient.delete<{ message: string }>(`${BASE}/${id}`).then((r) => r.data),
};