import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { authApi } from "../../api/authApi";
import type { ApiErrorShape } from "../../types/api.types";
import type { ChefFilter, User } from "../../types/auth.types";

export default function ChefsPage() {
  const [tab, setTab] = useState<ChefFilter>("restaurant");
  const [chefs, setChefs] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await authApi.getAllChefs(tab);
      setChefs(data);
    } catch (err) {
      setError((err as ApiErrorShape).message || "Failed to load chefs");
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return chefs;
    return chefs.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (c.phone ?? "").toLowerCase().includes(q),
    );
  }, [chefs, query]);

  const toggleActive = async (chef: User) => {
    try {
      if (chef.isActive) {
        await authApi.deleteChef(chef.id);
      } else {
        await authApi.updateChef(chef.id, { isActive: true });
      }
      load();
    } catch (err) {
      alert((err as ApiErrorShape).message || "Update failed");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Chefs</h1>
          <p className="text-sm text-slate-500">
            Restaurant chefs log in with email · Housewife chefs may use email
            or phone.
          </p>
        </div>
        <Link
          to="/admin/chefs/new"
          className="rounded-xl bg-cta-gradient px-4 py-2 font-semibold text-white hover:shadow-glow transition"
        >
          + Add Chef
        </Link>
      </div>

      <div className="inline-flex rounded-xl bg-slate-100 p-1">
        {(["restaurant", "housewife"] as ChefFilter[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${
              tab === t
                ? "bg-white text-blue-700 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {t === "restaurant" ? "🏪 Restaurant Chefs" : "🏠 Housewife Chefs"}
          </button>
        ))}
      </div>

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name, email, or phone…"
        className="w-full max-w-sm px-4 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
      />

      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-rose-700 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="p-8 text-center text-slate-500">Loading chefs…</div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed p-10 text-center text-slate-500">
          No {tab} chefs yet. Click “Add Chef” to create one.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Login</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Specialty</th>
                <th className="p-3">Address</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50">
                  <td className="p-3 font-medium text-slate-900">{c.name}</td>
                  <td className="p-3">
                    <div className="text-slate-700">{c.email}</div>
                    {c.chefType === "housewife" && c.phone && (
                      <span className="mt-1 inline-block rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                        ✆ phone login enabled
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-slate-600">{c.phone || "—"}</td>
                  <td className="p-3 text-slate-600">{c.specialty || "—"}</td>
                  <td className="p-3 text-slate-600">{c.address || "—"}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        c.isActive
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {c.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => toggleActive(c)}
                      className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                        c.isActive
                          ? "bg-rose-50 text-rose-700 hover:bg-rose-100"
                          : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      }`}
                    >
                      {c.isActive ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
