import LoginHeader from "../../components/LoginHeader";
import ShopSideBar from "../components/ShopSideBar";
import { Outlet } from "react-router-dom";

function ShopDashboard() {
  return (
    <div>
      <LoginHeader />

      <div className="md:grid grid-cols-5">
        <div className="col-span-1">
          <ShopSideBar />
        </div>

        <div className="col-span-4 p-6">
          <Outlet />

   
          
        </div>
      </div>
    </div>
  );
}

export default ShopDashboard;
