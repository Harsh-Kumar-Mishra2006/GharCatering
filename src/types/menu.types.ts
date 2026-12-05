// src/types/menu.types.ts
import type { FoodItem } from './food.types';

export type MenuType = 'breakfast' | 'lunch' | 'dinner' | 'all-day' | 'special';

export interface Menu {
  id: number;
  title: string;
  description?: string | null;
  menuType: MenuType;
  isActive: boolean;
  startTime?: string | null;
  endTime?: string | null;
  items: FoodItem[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateMenuPayload {
  title: string;
  description?: string;
  menuType?: MenuType;
  startTime?: string;
  endTime?: string;
  foodItemIds?: number[]; 
}

// src/types/menu.types.ts  (check these exist; add if missing)
export interface MenuItem {
  id: number;
  menuId: number;
  foodItemId: number;      // used when adding to cart
  name: string;
  description?: string | null;
  price: string;           // backend returns DECIMAL as string
  imageUrl?: string | null;
  isVeg: boolean;
  isAvailable: boolean;
}

export type UpdateMenuPayload = Partial<Omit<CreateMenuPayload, 'foodItemIds'>>;