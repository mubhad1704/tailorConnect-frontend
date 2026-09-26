import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaSignOutAlt,
  FaUser,
  FaShoppingBasket,
  FaRuler,
  FaMoneyBillWave,
  FaImages,
} from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { Bounce, toast, ToastContainer } from "react-toastify";
import { BsPersonVcardFill } from "react-icons/bs";

function ShopSideBar() {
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
          Shop Panel
        </h2>
        <p className="text-xs text-center text-white/70 mt-1 dark:text-slate-500 font-medium">
          TailorConnect
        </p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-6">
        <NavLink to="/shop" end className={getLinkClassName}>
          <MdDashboard className="text-lg" />
          Dashboard
        </NavLink>

        <NavLink to="/shop/profile" className={getLinkClassName}>
          <FaUser className="text-lg" />
          Shop Profile
        </NavLink>

        <NavLink to="/shop/orders" className={getLinkClassName}>
          <FaShoppingBasket className="text-lg" />
          Orders
        </NavLink>

        <NavLink to="/shop/measurement" className={getLinkClassName}>
          <FaRuler className="text-lg" />
          Measurements
        </NavLink>

        <NavLink to="/shop/staff" className={getLinkClassName}>
          <BsPersonVcardFill className="text-lg" />
          Staff
        </NavLink>

        <NavLink to="/shop/payments" className={getLinkClassName}>
          <FaMoneyBillWave className="text-lg" />
          Payments
        </NavLink>

      
        <NavLink to="/shop/portfolio" className={getLinkClassName}>
          <FaImages className="text-lg" />
          Portfolio
        </NavLink>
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
      <ToastContainer
        position="top-center"
        autoClose={2000}
        theme="colored"
        transition={Bounce}
      />
    </div>
  );
}

export default ShopSideBar;
