// src/context/MenuContext.tsx
import { createContext } from "react";
import type { CreateMenuPayload, Menu } from "../types/menu.types";

export interface MenuContextValue {
  // We can keep this light for now.
  // If you want global state for menus, we can add it here later.

  saveMenu: (payload: CreateMenuPayload) => Promise<Menu>;
  deleteMenu: (id: number) => Promise<void>;
}

export const MenuContext = createContext<MenuContextValue | undefined>(
  undefined,
);
