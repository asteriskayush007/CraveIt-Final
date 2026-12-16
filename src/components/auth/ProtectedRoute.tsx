import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useUser } from "@/store/user";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const loggedIn = useUser((s) => s.loggedIn);
  const accessToken = useUser((s) => s.accessToken);
  const location = useLocation();

  if (!loggedIn || !accessToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
