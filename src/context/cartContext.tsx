// src/context/CartContext.tsx
import { createContext } from "react";
import type { FoodItem } from "../types/food.types";

export interface CartItem extends FoodItem {
  quantity: number;
}

export interface CartContextValue {
  cart: CartItem[];
  addToCart: (item: FoodItem, qty?: number) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, qty: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

export const CartContext = createContext<CartContextValue | undefined>(
  undefined,
);
