import { Navigate } from "react-router-dom";

import { useSelector } from "react-redux";

interface Props {
  children: React.ReactNode;
}

function ProtectedRoute({ children }: Props) {
  const user = useSelector((state: any) => state.auth.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
