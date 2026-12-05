// src/pages/admin/AdminMenuPage.tsx
import { useEffect, useState } from "react";
import { foodService } from "../../services/foodService";
import { menuService } from "../../services/menuService";
import type { FoodItem } from "../../types/food.types";
import type { Menu, MenuType } from "../../types/menu.types";
import type { ApiErrorShape } from "../../types/api.types";

export default function AdminMenuPage() {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [foodItems, setFoodItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [menuType, setMenuType] = useState<MenuType>("all-day");
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);
      const [fetchedMenus, fetchedItems] = await Promise.all([
        menuService.adminGetAllMenus(),
        foodService.adminGetAllItems(),
      ]);
      setMenus(fetchedMenus);
      setFoodItems(fetchedItems);
    } catch (err) {
      setError((err as ApiErrorShape).message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateMenu = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await menuService.createMenu({
        title,
        description,
        menuType,
        foodItemIds: selectedItems,
      });
      // Reset form and reload
      setTitle("");
      setDescription("");
      setMenuType("all-day");
      setSelectedItems([]);
      await loadData();
    } catch (err) {
      setError((err as ApiErrorShape).message || "Failed to create menu");
    } finally {
      setSubmitting(false);
    }
  };

  const toggleItemSelection = (id: number) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  if (loading)
    return <div className="p-8 text-center">Loading Admin Data...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">
      {/* ── Left Side: Create Menu Form ── */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-fit">
        <h2 className="text-2xl font-display font-bold mb-6 text-slate-900">
          Create New Menu
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-rose-50 text-rose-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleCreateMenu} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border rounded-xl"
              placeholder="e.g., Weekend Special"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border rounded-xl"
              placeholder="Menu description..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Menu Type</label>
            <select
              value={menuType}
              onChange={(e) => setMenuType(e.target.value as MenuType)}
              className="w-full px-4 py-2 border rounded-xl"
            >
              <option value="all-day">All Day</option>
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="special">Special</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Select Food Items
            </label>
            <div className="max-h-60 overflow-y-auto border rounded-xl p-2 space-y-1">
              {foodItems.length === 0 && (
                <p className="text-sm text-slate-500 p-2">
                  No food items found. Create some first.
                </p>
              )}
              {foodItems.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item.id)}
                    onChange={() => toggleItemSelection(item.id)}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <span className="text-sm font-medium">{item.name}</span>
                  <span className="text-xs text-slate-500 ml-auto">
                    ₹{item.price}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || selectedItems.length === 0}
            className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? "Creating..." : "Create Menu"}
          </button>
        </form>
      </div>

      {/* ── Right Side: Existing Menus List ── */}
      <div>
        <h2 className="text-2xl font-display font-bold mb-6 text-slate-900">
          Existing Menus
        </h2>
        <div className="space-y-4">
          {menus.map((menu) => (
            <div
              key={menu.id}
              className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-2"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg">{menu.title}</h3>
                  <p className="text-sm text-slate-500 capitalize">
                    {menu.menuType}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full ${menu.isActive ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-600"}`}
                >
                  {menu.isActive ? "Active" : "Inactive"}
                </span>
              </div>
              <p className="text-sm text-slate-600">
                {menu.description || "No description"}
              </p>
              <div className="mt-2 text-sm">
                <strong>Items ({menu.items?.length || 0}):</strong>{" "}
                <span className="text-slate-500">
                  {menu.items?.map((i) => i.name).join(", ") || "None"}
                </span>
              </div>
            </div>
          ))}
          {menus.length === 0 && (
            <p className="text-slate-500">No menus created yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
