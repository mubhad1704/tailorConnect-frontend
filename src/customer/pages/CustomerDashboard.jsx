import React from "react";
import LoginHeader from "../../components/LoginHeader";

import { Outlet } from "react-router-dom";
import CustomerSideBar from "../components/CustomerSidebar";

function CustomerDashboard() {
  return (
    <div>
      <div className="min-h-screen bg-slate-100">
      
        {/* Layout */}
        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64">
            <CustomerSideBar />
          </aside>

          {/* Main Content */}
          <main className="flex-1  bg-slate-50 min-h-screen">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export default CustomerDashboard;
