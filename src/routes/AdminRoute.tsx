import { useSelector } from "react-redux";

import { Navigate } from "react-router-dom";

import type { RootState } from "../store/store";

function AdminRoute({ children }: any) {
  const { user } = useSelector((state: RootState) => state.auth);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/doctors" />;
  }

  return children;
}

export default AdminRoute;
