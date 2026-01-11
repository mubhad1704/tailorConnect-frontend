import React from "react";
import LoginHeader from "../../components/LoginHeader";

import { Outlet } from "react-router-dom";
import CustomerSideBar from "../components/CustomerSidebar";

function CustomerDashboard() {
  return (
    <div>
      <LoginHeader />

      <div className="md:grid grid-cols-5 min-h-screen">
        {/* Sidebar */}
        <div className="col-span-1">
          <CustomerSideBar />
        </div>

        {/* Main Content */}
        <div className="col-span-4 p-6 bg-gray-100">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default CustomerDashboard;
