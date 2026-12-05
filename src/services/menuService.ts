// src/services/menuService.ts
import { menuApi } from '../api/menuApi';
import type { CreateMenuPayload, UpdateMenuPayload } from '../types/menu.types';

export const menuService = {
  // Public
  getActiveMenus: () => menuApi.getActiveMenus(),
  getMenuById: (id: number) => menuApi.getMenuById(id),

  // Admin
  adminGetAllMenus: () => menuApi.adminGetAllMenus(),
  createMenu: (payload: CreateMenuPayload) => menuApi.createMenu(payload),
  updateMenu: (id: number, payload: UpdateMenuPayload) => menuApi.updateMenu(id, payload),
  addItemsToMenu: (id: number, foodItemIds: number[]) => menuApi.addItemsToMenu(id, foodItemIds),
  removeItemsFromMenu: (id: number, foodItemIds: number[]) => menuApi.removeItemsFromMenu(id, foodItemIds),
  deleteMenu: (id: number) => menuApi.deleteMenu(id),
};
