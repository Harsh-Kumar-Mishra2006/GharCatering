import { Link } from "react-router-dom";
import { useAuth } from "../../context";

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;

  const rows: { label: string; value: string }[] = [
    { label: "Name", value: user.name },
    { label: "Email", value: user.email },
    { label: "Phone", value: user.phone || "—" },
    { label: "Role", value: user.role },
    { label: "Address", value: user.address || "—" },
    ...(user.role === "chef"
      ? [{ label: "Specialty", value: user.specialty || "—" }]
      : []),
    {
      label: "Member since",
      value: new Date(user.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {/* Header card */}
      <div className="relative overflow-hidden rounded-3xl bg-hero-gradient p-8">
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="relative flex items-center gap-5">
          <span className="w-20 h-20 rounded-2xl bg-cta-gradient text-white flex items-center justify-center text-3xl font-display font-bold shadow-glow">
            {user.name[0]?.toUpperCase()}
          </span>
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900">
              {user.name}
            </h1>
            <p className="text-slate-600 text-sm">{user.email}</p>
            <span className="inline-block mt-2 px-3 py-0.5 rounded-full bg-white text-xs font-semibold text-blue-600 capitalize">
              {user.role}
            </span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="mt-8 bg-white rounded-2xl border border-slate-100 shadow-sm">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-display font-bold text-slate-900">
            Account details
          </h2>
          <Link
            to="/change-password"
            className="text-sm font-semibold text-blue-600 hover:underline"
          >
            Change password
          </Link>
        </div>
        <dl className="divide-y divide-slate-100">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-3 px-6 py-3 text-sm">
              <dt className="text-slate-500">{r.label}</dt>
              <dd className="col-span-2 text-slate-800 capitalize">
                {r.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
