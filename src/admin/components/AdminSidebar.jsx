import { NavLink } from "react-router-dom";

function AdminSidebar() {
  return (
    <div className="min-h-screen bg-[#1F3A60] text-white p-5">
      <h2 className="text-2xl font-bold mb-6 text-center">Admin Panel</h2>

      <nav className="space-y-4 text-center">
        <NavLink to="/admin" className="block hover:text-[#D4A017]">
          Dashboard
        </NavLink>

        <NavLink to="/admin/tailors" className="block hover:text-[#D4A017]">
          Manage Tailors
        </NavLink>

        <NavLink to="/admin/shops" className="block hover:text-[#D4A017]">
          Manage Shops
        </NavLink>

        <NavLink to="/admin/customers" className="block hover:text-[#D4A017]">
          Manage Customers
        </NavLink>

        <NavLink to="/admin/reports" className="block hover:text-[#D4A017]">
          Reports
        </NavLink>

        <NavLink to="/logout" className="block hover:text-red-400">
          Logout
        </NavLink>
      </nav>
    </div>
  );
}

export default AdminSidebar;
