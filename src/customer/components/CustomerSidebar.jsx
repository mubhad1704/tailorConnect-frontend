import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaUserTie,
  FaStore,
  FaClipboardList,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { Bounce, toast, ToastContainer } from "react-toastify";

function CustomerSideBar() {
  const navigate = useNavigate();

  const linkStyle =
    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group";

  const getLinkClassName = ({ isActive }) =>
    `${linkStyle} ${
      isActive
        ? "bg-white text-[#438379] shadow-sm dark:bg-slate-800 dark:text-emerald-400"
        : "text-white/80 hover:bg-white/10 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200"
    }`;

  const handleLogout = () => {
    localStorage.clear();
    toast.success("Logged out successfully");
    setTimeout(() => {
      navigate("/login", { replace: true });
    }, 2000);
  };

  return (
    <div className="fixed top-0 left-0 h-screen w-64 bg-[#1C3F3A] text-white flex flex-col z-40 transition-colors duration-300 dark:bg-slate-950 dark:border-r dark:border-slate-800">
      <div className="p-6 border-b border-white/10 dark:border-slate-800">
        <h2 className="text-2xl font-bold text-center tracking-wide dark:text-slate-100">
          Customer Panel
        </h2>
        <p className="text-xs text-center text-white/70 mt-1 dark:text-slate-500 font-medium">
          TailorConnect
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-6">
        <NavLink to="/customer" end className={getLinkClassName}>
          <MdDashboard className="text-lg" />
          Dashboard
        </NavLink>

        <NavLink to="/customer/tailor" className={getLinkClassName}>
          <FaUserTie className="text-lg" />
          Browse Tailors
        </NavLink>

        <NavLink to="/customer/shops" className={getLinkClassName}>
          <FaStore className="text-lg" />
          Browse Shops
        </NavLink>

        <NavLink to="/customer/orders" className={getLinkClassName}>
          <FaClipboardList className="text-lg" />
          My Orders
        </NavLink>

        <div className="pt-4 mt-4 space-y-2 border-t border-white/10 dark:border-slate-800">
          <NavLink to="/customer/profile" className={getLinkClassName}>
            <FaUserCircle className="text-lg" />
            My Profile
          </NavLink>

          <NavLink to="/customer/measurement" className={getLinkClassName}>
            <FaUserCircle className="text-lg" />
            My Measurements
          </NavLink>
        </div>
      </nav>

      <div className="p-4 border-t border-white/10 dark:border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-300 hover:bg-red-500/10 hover:text-red-400 transition-all dark:text-red-400 dark:hover:bg-red-950/30"
        >
          <FaSignOutAlt className="text-lg" />
          Logout
        </button>
      </div>
      <ToastContainer position="top-center" autoClose={2000} theme="colored" transition={Bounce} />
    </div>
  );
}

export default CustomerSideBar;