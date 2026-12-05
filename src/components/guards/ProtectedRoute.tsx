// src/components/guards/ProtectedRoute.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context";
import type { UserRole } from "../../types/auth.types";

interface ProtectedRouteProps {
  roles?: UserRole[];
}

const ROLE_HOME: Record<UserRole, string> = {
  admin: "/admin",
  chef: "/chef",
  customer: "/",
};

export default function ProtectedRoute({ roles }: ProtectedRouteProps) {
  const { status, user, mustChangePassword } = useAuth();
  const location = useLocation();

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-[40vh] text-slate-500">
        Checking session…
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  // Force password change unless they’re already on that page
  if (mustChangePassword && location.pathname !== "/change-password") {
    return <Navigate to="/change-password" replace />;
  }

  // Role enforcement
  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    // Send them to their own home — never loop, never leak admin content
    return <Navigate to={ROLE_HOME[user.role]} replace />;
  }

  return <Outlet />;
}
