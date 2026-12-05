import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context";
import type { ApiErrorShape } from "../../types/api.types";

type SignupRole = "customer" | "admin";

export default function SignupPage() {
  const { register, registerAdmin } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState<SignupRole>("customer");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    address: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim() || undefined,
        address: form.address.trim() || undefined,
      };
      if (role === "admin") {
        await registerAdmin(payload);
      } else {
        await register(payload);
      }
      navigate("/", { replace: true });
    } catch (err) {
      const e = err as ApiErrorShape;
      setError(e.message || "Signup failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid md:grid-cols-2">
      {/* Left: form */}
      <div className="flex items-center justify-center px-4 py-12 order-2 md:order-1">
        <div className="w-full max-w-md">
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Create your account
          </h1>
          <p className="mt-2 text-slate-500 text-sm">
            Already have one?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>

          {/* ── Role selector ──────────────────────────── */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole("customer")}
              className={`px-4 py-3 rounded-xl border-2 text-sm font-semibold transition ${
                role === "customer"
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              <div className="text-base">🍽️ Customer</div>
              <div className="text-xs font-normal text-slate-500 mt-0.5">
                Order food
              </div>
            </button>
            <button
              type="button"
              onClick={() => setRole("admin")}
              className={`px-4 py-3 rounded-xl border-2 text-sm font-semibold transition ${
                role === "admin"
                  ? "border-rose-600 bg-rose-50 text-rose-700"
                  : "border-slate-200 text-slate-600 hover:border-slate-300"
              }`}
            >
              <div className="text-base">⚙️ Admin</div>
              <div className="text-xs font-normal text-slate-500 mt-0.5">
                Manage platform
              </div>
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Chef accounts are created by an admin. Contact your admin to get
            access.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <div className="px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Full name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={update("name")}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                placeholder="Jane Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={update("email")}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                placeholder="you@example.com"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={update("password")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                  placeholder="Min. 6 chars"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Confirm
                </label>
                <input
                  type="password"
                  required
                  value={form.confirmPassword}
                  onChange={update("confirmPassword")}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                  placeholder="Repeat"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Phone (optional)
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                placeholder="98765 43210"
              />
            </div>

            {role === "customer" && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Delivery address (optional)
                </label>
                <textarea
                  value={form.address}
                  onChange={update("address")}
                  rows={2}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition resize-none"
                  placeholder="Street, city, pin code"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl text-white font-semibold bg-cta-gradient hover:shadow-glow transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting
                ? "Creating account…"
                : role === "admin"
                  ? "Create admin account"
                  : "Create account"}
            </button>
          </form>
        </div>
      </div>

      {/* Right: branding */}
      <div className="hidden md:flex relative overflow-hidden bg-hero-gradient items-center justify-center p-12 order-1 md:order-2">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-rose-200/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 w-80 h-80 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="relative max-w-md text-center">
          <span className="w-16 h-16 mx-auto rounded-2xl bg-cta-gradient flex items-center justify-center text-white font-display text-3xl font-bold">
            F
          </span>
          <h2 className="mt-8 font-display text-4xl font-extrabold text-slate-900">
            {role === "admin" ? "Run the show" : "Great food, zero hassle"}
          </h2>
          <p className="mt-4 text-slate-600">
            {role === "admin"
              ? "Set up chefs, manage menus, and keep the platform running smoothly."
              : "Join thousands of happy food lovers. Get fresh, chef-crafted meals delivered to your door."}
          </p>
        </div>
      </div>
    </div>
  );
}
