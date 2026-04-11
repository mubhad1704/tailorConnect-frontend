import LoginHeader from "../../components/LoginHeader";
import ShopSideBar from "../components/ShopSideBar";
import { Outlet } from "react-router-dom";

function ShopDashboard() {
  return (
    <div>
      <div className="min-h-screen bg-slate-100">
        {/* Layout */}
        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64">
            <ShopSideBar />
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

export default ShopDashboard;
