// src/services/foodService.ts
import { foodApi } from '../api/foodApi';
import type { CreateFoodItemPayload, FoodItemFilters, UpdateFoodItemPayload } from '../types/food.types';

export const foodService = {
  // Public
  listItems: (filters?: FoodItemFilters) => foodApi.list(filters),
  getGroupedItems: () => foodApi.grouped(),
  getItemById: (id: number) => foodApi.getById(id),

  // Admin
  adminGetAllItems: () => foodApi.adminGetAll(),
  createItem: (payload: CreateFoodItemPayload) => foodApi.create(payload),
  updateItem: (id: number, payload: UpdateFoodItemPayload) => foodApi.update(id, payload),
  toggleAvailability: (id: number) => foodApi.toggleAvailability(id),
  deleteItem: (id: number) => foodApi.delete(id),
};