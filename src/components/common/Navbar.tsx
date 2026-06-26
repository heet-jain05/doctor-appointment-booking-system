import { NavLink, useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import toast from "react-hot-toast";

import { logout } from "../../store/slices/authSlice";

import type { RootState } from "../../store/store";

import logoImage from "../../assets/images/logo/logo.png";

function Navbar() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    dispatch(logout());

    toast.success("Logged out");

    navigate("/login");
  };

  const navClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-blue-400 font-semibold border-b-2 border-blue-400 pb-1"
      : "text-white hover:text-blue-400 transition";

  return (
    <nav className="bg-black shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-2 flex items-center justify-between">
        <NavLink to="/doctors" className="flex items-center gap-3">
          <div className="w-16 h-16 flex items-center justify-center">
            <img
              src={logoImage}
              alt="MediCare"
              className="h-20 object-contain"
            />
          </div>

          <span className="text-4xl font-bold text-white tracking-tight">
            MediCare
          </span>
        </NavLink>

        <div className="flex items-center gap-8">
          <NavLink to="/doctors" className={navClass}>
            Doctors
          </NavLink>

          <NavLink to="/appointments" className={navClass}>
            Appointments
          </NavLink>

          {user?.role === "admin" && (
            <NavLink to="/admin/doctors" className={navClass}>
              Admin
            </NavLink>
          )}

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
