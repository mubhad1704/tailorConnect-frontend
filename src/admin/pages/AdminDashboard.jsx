import React from "react";
import AdminSidebar from "../components/AdminSidebar";
import { Outlet } from "react-router-dom";
import LoginHeader from "../../components/LoginHeader";

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Header */}

      {/* Layout */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64">
          <AdminSidebar />
        </aside>

        {/* Main Content */}
        <main className="flex-1  bg-slate-50 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
