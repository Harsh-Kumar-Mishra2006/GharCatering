import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../../api/authApi";
import type { ApiErrorShape } from "../../types/api.types";
import type {
  ChefType,
  CreateChefPayload,
  CreateChefResponse,
} from "../../types/auth.types";

const INITIAL = {
  name: "",
  email: "",
  password: "",
  phone: "",
  specialty: "",
  address: "",
};

export default function AddChefPage() {
  const navigate = useNavigate();
  const [chefType, setChefType] = useState<ChefType>("restaurant");
  const [form, setForm] = useState(INITIAL);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<
    CreateChefResponse["credentials"] | null
  >(null);

  const isHousewife = chefType === "housewife";

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const payload: CreateChefPayload = {
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        phone: form.phone.trim() || undefined,
        specialty: form.specialty.trim() || undefined,
        address: form.address.trim() || undefined,
        chefType,
      };
      const res = await authApi.createChef(payload);
      setResult(res.credentials);
      setForm(INITIAL);
    } catch (err) {
      setError((err as ApiErrorShape).message || "Failed to create chef");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="max-w-xl space-y-4">
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-emerald-800">
          <h2 className="text-lg font-bold">✅ Chef created</h2>
          <p className="mt-1 text-sm">
            Share these credentials once — the password is not shown again.
          </p>
          <pre className="mt-3 rounded-lg bg-white p-3 text-xs overflow-x-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
          <p className="mt-2 text-xs text-emerald-700">
            Can log in with: <strong>{result.loginWith.join(" or ")}</strong>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setResult(null)}
            className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50"
          >
            Add another
          </button>
          <button
            onClick={() => navigate("/admin/chefs")}
            className="rounded-xl bg-cta-gradient px-4 py-2 font-semibold text-white hover:shadow-glow"
          >
            Back to chefs
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-slate-900">Add Chef</h1>
      <p className="mt-1 text-sm text-slate-500">
        Choose the chef side. Restaurant chefs log in with email. Housewife
        chefs can log in with email <strong>or</strong> phone, so phone is
        required.
      </p>

      {/* Chef-type selector */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        {(["restaurant", "housewife"] as ChefType[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setChefType(t)}
            className={`rounded-2xl border-2 p-4 text-left transition ${
              chefType === t
                ? "border-blue-500 bg-blue-50/50"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className="text-2xl">{t === "restaurant" ? "🏪" : "🏠"}</div>
            <div className="mt-2 font-semibold text-slate-900 capitalize">
              {t === "restaurant" ? "Restaurant Chef" : "Housewife Chef"}
            </div>
            <div className="mt-1 text-xs text-slate-500">
              {t === "restaurant"
                ? "Logs in with email only"
                : "Logs in with email or phone (phone required)"}
            </div>
          </button>
        ))}
      </div>

      <form
        onSubmit={submit}
        className="mt-6 space-y-4 rounded-2xl border bg-white p-5"
      >
        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-rose-700 text-sm">
            {error}
          </div>
        )}

        <Field
          label="Name"
          name="name"
          value={form.name}
          onChange={onChange}
          required
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={onChange}
          required
        />
        <Field
          label={
            isHousewife
              ? "Phone (required — login allowed)"
              : "Phone (optional)"
          }
          name="phone"
          type="tel"
          value={form.phone}
          onChange={onChange}
          required={isHousewife}
          placeholder="9876543210"
        />
        <Field
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={onChange}
          required
          minLength={6}
          placeholder="At least 6 characters"
        />
        <Field
          label="Specialty"
          name="specialty"
          value={form.specialty}
          onChange={onChange}
          placeholder="e.g. North Indian, Biryani"
        />
        <Field
          label="Address"
          name="address"
          value={form.address}
          onChange={onChange}
        />

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-cta-gradient py-3 font-semibold text-white hover:shadow-glow transition disabled:opacity-60"
        >
          {submitting
            ? "Creating…"
            : `Create ${isHousewife ? "Housewife" : "Restaurant"} Chef`}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
      </label>
      <input
        {...props}
        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition"
      />
    </div>
  );
}
