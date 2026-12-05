// src/components/layout/Navbar.tsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { isAuthenticated, user, isAdmin, isChef, isCustomer, logout } =
    useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  // ── Public links ──────────────────────────────────────
  const publicLinks = [
    { label: "Home", href: "/#home" },
    { label: "About Us", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Contact", href: "/#contact" },
  ];

  // ── Customer links ───────────────────────────────────
  const customerLinks = [
    { label: "Browse Menu", href: "/menu" },
    { label: "My Orders", href: "/my-orders" },
  ];

  // ── Admin links ──────────────────────────────────────
  const adminLinks = [
    { label: "Manage Items", href: "/admin/items" },
    { label: "Manage Menus", href: "/admin/menus" },
    { label: "Manage Chefs", href: "/admin/chefs" },
    { label: "Add Chef", href: "/admin/chefs/new" },
    { label: "Manage Orders", href: "/admin/orders" },
    { label: "View Users", href: "/admin/users" },
  ];

  // ── Chef links ───────────────────────────────────────
  const chefLinks = [{ label: "Orders", href: "/chef-orders" }];

  // ── Compose based on role ────────────────────────────
  let activeLinks = [...publicLinks];

  if (isAuthenticated) {
    if (isCustomer) activeLinks = [...activeLinks, ...customerLinks];
    if (isAdmin) activeLinks = [...activeLinks, ...adminLinks];
    if (isChef) activeLinks = [...activeLinks, ...chefLinks];
  }

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-blue-100">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-cta-gradient flex items-center justify-center text-white font-display font-bold">
              F
            </span>
            <span className="font-display font-bold text-xl bg-gradient-to-r from-blue-600 to-rose-500 bg-clip-text text-transparent">
              FoodDash
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-6">
            {activeLinks.map((l) => (
              <li key={l.href}>
                <Link
                  to={l.href}
                  className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-5 py-2 text-sm font-semibold text-white rounded-full bg-cta-gradient hover:shadow-glow transition-shadow"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/profile"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-blue-50 transition"
                >
                  <span className="w-8 h-8 rounded-full bg-cta-gradient text-white flex items-center justify-center text-sm font-bold">
                    {user?.name?.[0]?.toUpperCase() ?? "?"}
                  </span>
                  <span className="text-sm font-medium text-slate-700">
                    {user?.name?.split(" ")[0]}
                  </span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-semibold text-rose-600 hover:text-rose-700"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-blue-50"
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="md:hidden pb-4 border-t border-blue-100 pt-3">
            <ul className="flex flex-col gap-1">
              {activeLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    onClick={() => setOpen(false)}
                    className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}

              {!isAuthenticated ? (
                <li className="flex gap-2 mt-3 px-1">
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="flex-1 text-center px-4 py-2 rounded-full border border-blue-200 text-blue-600 font-semibold"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setOpen(false)}
                    className="flex-1 text-center px-4 py-2 rounded-full text-white font-semibold bg-cta-gradient"
                  >
                    Sign Up
                  </Link>
                </li>
              ) : (
                <li className="mt-3 px-1 space-y-2 border-t border-slate-100 pt-3">
                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg bg-blue-50"
                  >
                    <span className="w-8 h-8 rounded-full bg-cta-gradient text-white flex items-center justify-center text-sm font-bold">
                      {user?.name?.[0]?.toUpperCase() ?? "?"}
                    </span>
                    <span className="text-sm font-medium text-slate-700 capitalize">
                      {user?.name} · {user?.role}
                    </span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 rounded-lg text-rose-600 font-semibold hover:bg-rose-50"
                  >
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
