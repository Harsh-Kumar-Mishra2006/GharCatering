import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context";
import { safeRedirect } from "../../lib/redirect";
import type { ApiErrorShape } from "../../types/api.types";
import type { UserRole } from "../../types/auth.types";

type LoginRoleHint = "customer" | "admin" | "chef";

const ROLE_LABEL: Record<LoginRoleHint, string> = {
  customer: "🍽️ Customer",
  admin: "⚙️ Admin",
  chef: "👨‍🍳 Chef",
};

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [roleHint, setRoleHint] = useState<LoginRoleHint>("customer");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = safeRedirect(
    (location.state as { from?: string } | null)?.from,
  );

  // Auto-detect phone input (no @, only digits/+/space/dashes)
  const looksLikePhone =
    !identifier.includes("@") && /^[0-9+\-\s()]+$/.test(identifier.trim());

  // Show helper text only when chef tab is selected
  const loginHint =
    roleHint === "chef"
      ? "Restaurant chefs log in with email. Housewife chefs may use email or phone."
      : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setSubmitting(true);
    try {
      const user = await login(identifier.trim(), password);

      if (user.role !== (roleHint as UserRole)) {
        setInfo(`Signed in as ${user.role}. Redirecting…`);
      }

      if (user.role === "chef" && user.mustChangePassword) {
        navigate("/change-password", { replace: true });
        return;
      }

      const roleHome: Record<UserRole, string> = {
        admin: "/admin",
        chef: "/chef",
        customer: "/",
      };
      const target = redirectTo === "/" ? roleHome[user.role] : redirectTo;
      navigate(target, { replace: true });
    } catch (err) {
      const e = err as ApiErrorShape;
      setError(e.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] grid md:grid-cols-2">
      {/* Left: branding */}
      <div className="hidden md:flex relative overflow-hidden bg-hero-gradient items-center justify-center p-12">
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-blue-200/40 blur-3xl" />
        <div className="absolute -bottom-20 -right-10 w-80 h-80 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="relative max-w-md text-center">
          <span className="w-16 h-16 mx-auto rounded-2xl bg-cta-gradient flex items-center justify-center text-white font-display text-3xl font-bold">
            F
          </span>
          <h2 className="mt-8 font-display text-4xl font-extrabold text-slate-900">
            Welcome back to FoodDash
          </h2>
          <p className="mt-4 text-slate-600">
            Log in to track orders, reorder favourites, and enjoy member-only
            deals.
          </p>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <h1 className="font-display text-3xl font-bold text-slate-900">
            Sign in
          </h1>
          <p className="mt-2 text-slate-500 text-sm">
            New here?{" "}
            <Link
              to="/signup"
              className="text-blue-600 font-semibold hover:underline"
            >
              Create an account
            </Link>
          </p>

          {/* Role hint tabs */}
          <div className="mt-6 grid grid-cols-3 gap-2 p-1 bg-slate-100 rounded-xl">
            {(["customer", "admin", "chef"] as LoginRoleHint[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoleHint(r)}
                className={`py-2 text-xs font-semibold rounded-lg transition ${
                  roleHint === r
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {ROLE_LABEL[r]}
              </button>
            ))}
          </div>

          {loginHint && (
            <div className="mt-3 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 text-xs">
              {loginHint}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {error && (
              <div className="px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                {error}
              </div>
            )}
            {info && (
              <div className="px-4 py-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-sm">
                {info}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                {roleHint === "chef" ? "Email or Phone" : "Email"}
              </label>
              <input
                // Allow email OR phone depending on roleHint. Type "text" for chef
                // because it may be a phone; use "email" elsewhere so mobile keyboards
                // still show the "@".
                type={roleHint === "chef" ? "text" : "email"}
                inputMode={looksLikePhone ? "tel" : "email"}
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="username"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                placeholder={
                  roleHint === "chef"
                    ? "chef@restaurant.com  or  9876543210"
                    : "you@example.com"
                }
              />
              {roleHint === "chef" && looksLikePhone && (
                <p className="mt-1 text-xs text-emerald-600">
                  Detected phone number — will be checked against housewife
                  chefs.
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl text-white font-semibold bg-cta-gradient hover:shadow-glow transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting
                ? "Signing in…"
                : `Sign in as ${roleHint.charAt(0).toUpperCase() + roleHint.slice(1)}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
