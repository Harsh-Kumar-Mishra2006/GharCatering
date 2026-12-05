// src/api/foodApi.ts
import { axiosClient } from './axiosClient';
import type {
  CreateFoodItemPayload,
  FoodItem,
  FoodItemFilters,
  FoodItemsGrouped,
  FoodItemsPaginated,
  UpdateFoodItemPayload,
} from '../types/food.types';

const BASE = '/food-items';

export const foodApi = {
  // ── Public (Customers) ───────────────────────────────
  list: (filters: FoodItemFilters = {}) =>
    axiosClient.get<FoodItemsPaginated>(BASE, { params: filters }).then((r) => r.data),

  grouped: () =>
    axiosClient.get<{ categories: FoodItemsGrouped }>(`${BASE}/grouped`).then((r) => r.data.categories),

  getById: (id: number) =>
    axiosClient.get<{ item: FoodItem }>(`${BASE}/${id}`).then((r) => r.data.item),

  // ── Admin Only ───────────────────────────────────────
  adminGetAll: () =>
    axiosClient.get<{ count: number; items: FoodItem[] }>(`${BASE}/admin/all`).then((r) => r.data.items),

  create: (payload: CreateFoodItemPayload) =>
    axiosClient.post<{ message: string; item: FoodItem }>(BASE, payload).then((r) => r.data),

  update: (id: number, payload: UpdateFoodItemPayload) =>
    axiosClient.put<{ message: string; item: FoodItem }>(`${BASE}/${id}`, payload).then((r) => r.data),

  toggleAvailability: (id: number) =>
    axiosClient.patch<{ message: string; isAvailable: boolean }>(`${BASE}/${id}/toggle-availability`).then((r) => r.data),

  delete: (id: number) =>
    axiosClient.delete<{ message: string }>(`${BASE}/${id}`).then((r) => r.data),
};