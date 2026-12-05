// src/pages/PublicMenuPage.tsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { menuService } from "../services/menuService";
import { useAuth } from "../context";
import type { FoodItem } from "../types/food.types";
import type { Menu } from "../types/menu.types";
import type { ApiErrorShape } from "../types/api.types";

export default function PublicMenuPage() {
  const { isCustomer } = useAuth();
  const navigate = useNavigate();
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await menuService.getActiveMenus();
        setMenus(data);
      } catch (err) {
        setError((err as ApiErrorShape).message || "Failed to load menus");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  /** Buy Now: send the selected item to checkout via router state */
  const handleBuyNow = (item: FoodItem) => {
    if (!isCustomer) {
      navigate("/login", { state: { from: "/menu" } });
      return;
    }
    navigate("/checkout", {
      state: {
        buyNow: {
          foodItemId: item.id, // ← raw food item id (no `foodItemId` field)
          name: item.name,
          price: Number(item.price),
          imageUrl: item.imageUrl ?? null,
          isVeg: item.isVeg,
        },
      },
    });
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading menu...
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-rose-600">
        {error}
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display font-extrabold text-slate-900">
          Explore Our Menus
        </h1>
        <p className="mt-4 text-slate-600 text-lg">
          Freshly prepared meals, curated just for you.
        </p>
      </div>

      <div className="space-y-16">
        {menus.length === 0 && (
          <p className="text-center text-slate-500">
            No active menus available.
          </p>
        )}

        {menus.map((menu) => (
          <div
            key={menu.id}
            className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden"
          >
            <div className="bg-hero-gradient p-8 border-b border-slate-100">
              <h2 className="text-2xl font-display font-bold text-slate-900">
                {menu.title}
              </h2>
              <p className="text-slate-600 mt-2">{menu.description}</p>
              <span className="inline-block mt-3 px-3 py-1 bg-white text-xs font-bold uppercase tracking-wider text-blue-600 rounded-full shadow-sm">
                {menu.menuType}
              </span>
            </div>

            <div className="p-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menu.items?.length === 0 && (
                <p className="col-span-full text-slate-500">
                  All items are currently unavailable.
                </p>
              )}

              {menu.items?.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 rounded-2xl border border-slate-100 hover:shadow-soft transition bg-white"
                >
                  <div className="w-24 h-24 rounded-xl bg-slate-100 flex-shrink-0 overflow-hidden">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-slate-900">{item.name}</h3>
                      <span className="font-bold text-blue-600">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-3 flex items-center justify-between">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {item.isVeg ? "🟢 Veg" : "🔴 Non-Veg"}
                      </span>

                      {isCustomer ? (
                        <button
                          onClick={() => handleBuyNow(item)}
                          className="px-4 py-1.5 bg-cta-gradient text-white text-xs font-bold rounded-lg hover:shadow-glow transition"
                        >
                          Buy Now
                        </button>
                      ) : (
                        <Link
                          to="/login"
                          state={{ from: "/menu" }}
                          className="text-xs font-bold text-blue-600 hover:underline"
                        >
                          Login to Buy
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
