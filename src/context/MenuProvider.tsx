// src/context/MenuProvider.tsx
import { useCallback, useMemo } from "react";
import { MenuContext } from "./MenuContext";
import { menuService } from "../services/menuService";
import type { CreateMenuPayload } from "../types/menu.types";

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const saveMenu = useCallback(async (payload: CreateMenuPayload) => {
    const res = await menuService.createMenu(payload);
    return res.menu;
  }, []);

  const deleteMenu = useCallback(async (id: number) => {
    await menuService.deleteMenu(id);
  }, []);

  const value = useMemo(
    () => ({ saveMenu, deleteMenu }),
    [saveMenu, deleteMenu],
  );

  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}
