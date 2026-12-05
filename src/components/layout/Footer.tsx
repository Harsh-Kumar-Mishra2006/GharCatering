import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-9 h-9 rounded-xl bg-cta-gradient flex items-center justify-center text-white font-display font-bold">
                F
              </span>
              <span className="font-display font-bold text-xl text-white">
                FoodDash
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Fresh meals, fast delivery, and a chef for every craving. Cooked
              with love, delivered with care.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm">
              {["Home", "About Us", "Services", "Gallery"].map((x) => (
                <li key={x}>
                  <a
                    href={`#${x.toLowerCase().replace(/\s+/g, "")}`}
                    className="hover:text-rose-400 transition-colors"
                  >
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="text-white font-semibold mb-3">Account</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/login"
                  className="hover:text-rose-400 transition-colors"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="hover:text-rose-400 transition-colors"
                >
                  Sign Up
                </Link>
              </li>
              <li>
                <Link
                  to="/orders"
                  className="hover:text-rose-400 transition-colors"
                >
                  My Orders
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>hello@fooddash.com</li>
              <li>+91 98765 43210</li>
              <li>Bengaluru, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} FoodDash. All rights reserved.</p>
          <p>Made with 🍜 &amp; ❤️</p>
        </div>
      </div>
    </footer>
  );
}
