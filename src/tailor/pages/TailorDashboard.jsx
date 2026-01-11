import React from "react";
import LoginHeader from "../../components/LoginHeader";
import TailorSideBar from "../components/TailorSideBar";
import { Outlet } from "react-router-dom";

function TailorDashboard() {
  return (
    <div>
      <LoginHeader />
      <div className="md:grid grid-cols-5">
        <div className="col-span-1">
          <TailorSideBar />
        </div>
        <div className="col-span-4">
          
            <Outlet />
            
            
         
        </div>
      </div>
    </div>
  );
}

export default TailorDashboard;
