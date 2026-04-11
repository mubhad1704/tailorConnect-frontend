import React from "react";
import LoginHeader from "../../components/LoginHeader";
import TailorSideBar from "../components/TailorSideBar";
import { Outlet } from "react-router-dom";

function TailorDashboard() {
  return (
    <div>
      <div className="min-h-screen bg-slate-100">
        {/* Layout */}
        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64">
            <TailorSideBar />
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

export default TailorDashboard;
