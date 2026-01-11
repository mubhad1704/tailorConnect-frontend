import { NavLink } from "react-router-dom";

function ShopSideBar() {
  return (
    <div className="md:min-h-screen bg-[#1F3A60] text-white p-5 text-center">
      <nav className="space-y-4">
        <NavLink className="block text-xl hover:text-[#D4A017]" to="/shop">
          Dashboard
        </NavLink>

        <NavLink className="block text-xl hover:text-[#D4A017]" to="/shop/profile">
          Shop Profile
        </NavLink>

        <NavLink className="block text-xl hover:text-[#D4A017]" to="/shop/orders">
          Orders
        </NavLink>

        <NavLink className="block text-xl hover:text-[#D4A017]" to="/shop/staff">
          Staff
        </NavLink>

        <NavLink className="block text-xl hover:text-[#D4A017]" to="/shop/payments">
          Payments
        </NavLink>

        <NavLink className="block text-xl hover:text-[#D4A017]" to="/shop/portfolio">
          Portfolio
        </NavLink>

        <NavLink className="block text-xl hover:text-red-400" to="/logout">
          Logout
        </NavLink>
      </nav>
    </div>
  );
}

export default ShopSideBar;
