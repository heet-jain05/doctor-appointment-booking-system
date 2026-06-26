import { Outlet, useLocation } from "react-router-dom";

import Navbar from "../components/common/Navbar";

function MainLayout() {
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/admin/dashboard";

  return (
    <div className="min-h-screen bg-gray-100">

      {!hideNavbar && <Navbar />}

      {hideNavbar &&
      (location.pathname === "/" || location.pathname === "/login") ? (
        <Outlet />
      ) : (
  
        <main className="max-w-7xl mx-auto px-6 py-8">
          <Outlet />
        </main>
      )}
    </div>
  );
}

export default MainLayout;
