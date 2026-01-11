import React from "react";
import { NavLink } from "react-router-dom";

function CustomerSideBar() {
  return (
    <div className="min-h-screen bg-[#1F3A60] text-white p-5">
      <nav className="space-y-4 text-center">
        <NavLink className="block text-xl hover:text-[#D4A017]" to="/customer">
          Dashboard
        </NavLink>

        <NavLink className="block text-xl hover:text-[#D4A017]" to="/customer/browse">
          Browse Tailors
        </NavLink>
        <NavLink className="block text-xl hover:text-[#D4A017]" to="/customer/shops">
          Browse Shops
        </NavLink>

        <NavLink className="block text-xl hover:text-[#D4A017]" to="/customer/orders">
          My Orders
        </NavLink>

        <NavLink className="block text-xl hover:text-[#D4A017]" to="/customer/profile">
          My Profile
        </NavLink>

        <NavLink className="block text-xl hover:text-red-400">
          Logout
        </NavLink>
      </nav>
    </div>
  );
}

export default CustomerSideBar;
