// src/types/food.types.ts
export interface ChefRef {
  id: number;
  name: string;
  specialty?: string | null;
}

export interface FoodItem {
  id: number;
  name: string;
  description?: string | null;
  price: number;
  category: string;
  imageUrl?: string | null;
  isVeg: boolean;
  isAvailable: boolean;
  preparationTime?: number | null;
  chefId?: number | null;
  chef?: ChefRef | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFoodItemPayload {
  name: string;
  price: number;
  category: string;
  description?: string;
  imageUrl?: string;
  isVeg?: boolean;
  isAvailable?: boolean;
  preparationTime?: number;
  chefId?: number;
}

export type UpdateFoodItemPayload = Partial<CreateFoodItemPayload>;

export type FoodItemsGrouped = Record<string, FoodItem[]>;

export interface FoodItemFilters {
  category?: string;
  isVeg?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

export interface FoodItemsPaginated {
  total: number;
  page: number;
  pages: number;
  items: FoodItem[];
}