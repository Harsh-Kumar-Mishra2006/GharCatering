import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/hooks";

export function RequireCustomer({ children }: { children: React.ReactNode }) {
  const { isCustomer, status } = useAuth();
  const location = useLocation();

  if (status === "loading")
    return (
      <div className="flex items-center justify-center min-h-[40vh] text-slate-500">
        Checking session…
      </div>
    );

  if (!isCustomer)
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;

  return <>{children}</>;
}
