// src/pages/admin/AdminFoodItemsPage.tsx
import { useEffect, useState } from "react";
import { foodService } from "../../services/foodService";
import type { FoodItem } from "../../types/food.types";
import type { ApiErrorShape } from "../../types/api.types";

export default function AdminFoodItemsPage() {
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Main Course");
  const [description, setDescription] = useState("");
  const [isVeg, setIsVeg] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const loadItems = async () => {
    try {
      setLoading(true);
      const data = await foodService.adminGetAllItems();
      setItems(data);
    } catch (err) {
      setError((err as ApiErrorShape).message || "Failed to load items");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await foodService.createItem({
        name,
        price: Number(price),
        category,
        description,
        isVeg,
      });
      // Reset form
      setName("");
      setPrice("");
      setDescription("");
      setIsVeg(true);
      await loadItems();
    } catch (err) {
      setError((err as ApiErrorShape).message || "Failed to create item");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this item?")) return;
    try {
      await foodService.deleteItem(id);
      await loadItems();
    } catch (err) {
      alert((err as ApiErrorShape).message || "Failed to delete");
    }
  };

  const handleToggle = async (id: number) => {
    try {
      await foodService.toggleAvailability(id);
      await loadItems();
    } catch (err) {
      alert((err as ApiErrorShape).message || "Failed to toggle");
    }
  };

  if (loading) return <div className="p-8 text-center">Loading Items...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-8">
      {/* ── Left Side: Add Item Form ── */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-fit">
        <h2 className="text-2xl font-display font-bold mb-6 text-slate-900">
          Add Food Item
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-rose-50 text-rose-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded-xl"
              placeholder="e.g., Chole Bhature"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Price (₹)
              </label>
              <input
                required
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2 border rounded-xl"
                placeholder="150"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 border rounded-xl"
              >
                <option value="Starters">Starters</option>
                <option value="Main Course">Main Course</option>
                <option value="Desserts">Desserts</option>
                <option value="Beverages">Beverages</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 border rounded-xl"
              rows={2}
              placeholder="Short description..."
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="isVeg"
              checked={isVeg}
              onChange={(e) => setIsVeg(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded"
            />
            <label
              htmlFor="isVeg"
              className="text-sm font-medium cursor-pointer"
            >
              Is Vegetarian?
            </label>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? "Adding..." : "Add Item"}
          </button>
        </form>
      </div>

      {/* ── Right Side: Items List ── */}
      <div className="md:col-span-2">
        <h2 className="text-2xl font-display font-bold mb-6 text-slate-900">
          All Food Items
        </h2>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-medium">Item</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      {item.isVeg ? "Veg" : "Non-Veg"}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{item.category}</td>
                  <td className="px-6 py-4 font-medium">₹{item.price}</td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleToggle(item.id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${item.isAvailable ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}
                    >
                      {item.isAvailable ? "Available" : "Out of Stock"}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-rose-600 hover:underline font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-slate-500"
                  >
                    No items yet. Add one on the left.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
