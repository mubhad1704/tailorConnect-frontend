import { NavLink, useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaChartBar,
  FaSignOutAlt,
  FaTachometerAlt,
} from "react-icons/fa";
import { Bounce, toast, ToastContainer } from "react-toastify";

function AdminSidebar() {
  // Base styles for links
  const linkStyle =
    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition";

  // Active vs Inactive logic
  const getLinkClassName = ({ isActive }) =>
    `${linkStyle} ${
      isActive
        ? "bg-white text-[#1F3A60] dark:bg-slate-800 dark:text-emerald-400"
        : "text-white/80 hover:bg-white/10 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-200"
    }`;

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear(); 
    toast.success("Logged out successfully");

    setTimeout(() => {
      navigate("/login", { replace: true });
    }, 2000);
  };

  return (
    <div className="fixed top-0 left-0 h-screen w-64 bg-[#1C3F3A] text-white flex flex-col z-40 transition-colors duration-300 dark:bg-slate-950 dark:border-r dark:border-slate-800">
      {/* Logo / Title */}
      <div className="p-6 border-b border-white/10 dark:border-slate-800">
        <h2 className="text-2xl font-bold text-center tracking-wide dark:text-slate-100">
          Admin Panel
        </h2>
        <p className="text-xs text-center text-white/70 mt-1 dark:text-slate-500">
          TailorConnect
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        <NavLink to="/admin" end className={getLinkClassName}>
          <FaTachometerAlt />
          Dashboard
        </NavLink>

        <NavLink to="/admin/users" className={getLinkClassName}>
          <FaUsers />
          All Users
        </NavLink>

        <NavLink to="/admin/reports" className={getLinkClassName}>
          <FaChartBar />
          Reports
        </NavLink>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/10 dark:border-slate-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-300 hover:bg-red-500/10 hover:text-red-400 transition dark:text-red-400 dark:hover:bg-red-950/30"
        >
          <FaSignOutAlt />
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

export default AdminSidebar;
