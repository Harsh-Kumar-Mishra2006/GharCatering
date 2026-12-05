// src/App.tsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import PublicLayout from "./components/layout/PublicLayout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import ChangePasswordPage from "./pages/auth/ChangePasswordPage";
import ProfilePage from "./pages/auth/ProfilePage";
import PublicMenuPage from "./pages/PublicMenuPage";
import AdminMenuPage from "./pages/admin/AdminMenuPage";
import AdminFoodItemsPage from "./pages/admin/AdminFoodItemsPage";
import ChefsPage from "./pages/admin/ChefsPage";
import AddChefPage from "./pages/admin/AddChefPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";

// Customer
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from "./pages/customer/PaymentPage";
import OrderConfirmationPage from "./pages/customer/OrderConfirmationPage";
import MyOrdersPage from "./pages/customer/MyOrdersPage";

// Guards
import ProtectedRoute from "./components/guards/ProtectedRoute";
import GuestRoute from "./components/guards/GuestRoute";
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import ChefOrdersPage from "./pages/chef/ChefOrders";
// import ChefOrdersPage from "./pages/chef/ChefOrders";

function Placeholder({ title }: { title: string }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <p className="text-slate-500">Coming soon.</p>
      <Link to="/" className="text-blue-600 underline">
        ← Back to home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          {/* ─── Public (anyone) ───────────────────────────── */}
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<PublicMenuPage />} />

          {/* ─── Guest-only ────────────────────────────────── */}
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          </Route>

          {/* ─── Any authenticated role ────────────────────── */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/change-password" element={<ChangePasswordPage />} />
          </Route>

          {/* ─── Customer only ─────────────────────────────── */}
          <Route element={<ProtectedRoute roles={["customer"]} />}>
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/payment/:orderId" element={<PaymentPage />} />
            <Route
              path="/order-confirmation/:orderId"
              element={<OrderConfirmationPage />}
            />
            <Route path="/my-orders" element={<MyOrdersPage />} />
            {/* legacy alias so old /orders links keep working */}
            <Route path="/orders" element={<MyOrdersPage />} />
          </Route>

          {/* ─── Chef only ─────────────────────────────────── */}
          <Route element={<ProtectedRoute roles={["chef"]} />}>
            <Route element={<ProtectedRoute roles={["chef"]} />}>
              <Route path="/chef-orders" element={<ChefOrdersPage />} />
            </Route>
          </Route>

          {/* ─── Admin only ────────────────────────────────── */}
          <Route element={<ProtectedRoute roles={["admin"]} />}>
            <Route
              path="/admin"
              element={<Placeholder title="Admin Dashboard" />}
            />
            <Route path="/admin/menus" element={<AdminMenuPage />} />
            <Route path="/admin/items" element={<AdminFoodItemsPage />} />
            <Route path="/admin/chefs" element={<ChefsPage />} />
            <Route path="/admin/chefs/new" element={<AddChefPage />} />
            <Route path="/admin/orders" element={<AdminOrdersPage />} />
            <Route path="/admin/users" element={<AdminUsersPage />} />
          </Route>

          {/* ─── Fallback ──────────────────────────────────── */}
          <Route path="*" element={<Placeholder title="Page not found" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
