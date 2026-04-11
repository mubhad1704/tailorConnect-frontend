import { Route, Routes } from "react-router-dom";
import "./App.css";

import Landingpage from "./pages/Landingpage";
import LoginRole from "./components/LoginRole";
import CustomerDashboard from "./customer/pages/CustomerDashboard";
import AdminDashboard from "./admin/pages/AdminDashboard";
import ShopDashboard from "./shop/pages/ShopDashboard";
import TailorDashboard from "./tailor/pages/TailorDashboard";
import Register from "./pages/Register";
import TailorProfile from "./tailor/pages/TailorProfile";
import TailorHome from "./tailor/pages/TailorHome";
import TailorOrders from "./tailor/pages/TailorOrders";
import TailorPayments from "./tailor/pages/TailorPayments";
import TailorPortfolio from "./tailor/pages/TailorPortfolio";
import CustomerHome from "./customer/pages/CustomerHome";
import BrowseTailors from "./customer/pages/BrowseTailors";
import CustomerOrders from "./customer/pages/CustomerOrders";
import CustomerProfile from "./customer/pages/CustomerProfile";
import ShopProfile from "./shop/pages/ShopProfile";
import ShopOrders from "./shop/pages/ShopOrders";
import ShopStaff from "./shop/pages/ShopStaff";
import ShopPayments from "./shop/pages/ShopPayments";
import ShopPortfolio from "./shop/pages/ShopPortfolio";
import ShopHome from "./shop/pages/ShopHome";
import BrowseShops from "./customer/pages/BrowseShops";
import AdminHome from "./admin/pages/AdminHome";
import ManageTailors from "./admin/pages/ManageTailors";
import ManageShops from "./admin/pages/ManageShops";
import ManageCustomers from "./admin/pages/ManageCustomers";
import Reports from "./admin/pages/Reports";
import AddMeasurement from "./tailor/pages/AddMeasurement";
import PaymentHistory from "./tailor/components/PaymentHistory";
import Contact from "./pages/Contact";
import SingleCustomer from "./admin/components/SingleCustomer";
import AllUsers from "./admin/pages/AllUsers";
import CustomerMeasurement from "./customer/pages/CustomerMeasurement";
import MeasurementHistory from "./customer/components/MeasurementHistory";
import ShopMeasurements from "./shop/pages/ShopMeasurements";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<LoginRole />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/shop-dashboard" element={<ShopDashboard />} />

        {/* Tailor */}
        <Route path="/tailor" element={<TailorDashboard />}>
          <Route index element={<TailorHome />} />
          <Route path="profile" element={<TailorProfile />} />
          <Route path="orders" element={<TailorOrders />} />
          <Route path="payments" element={<TailorPayments />} />
          <Route path="portfolio" element={<TailorPortfolio />} />
          <Route path="measurement" element={<AddMeasurement />} />
          <Route path="payment/history" element={<PaymentHistory />} />
        </Route>
        {/* Customer*/}
        <Route path="/customer" element={<CustomerDashboard />}>
          <Route index element={<CustomerHome />} />
          <Route path="tailor" element={<BrowseTailors />} />
          <Route path="shops" element={<BrowseShops />} />
          <Route path="orders" element={<CustomerOrders />} />
          <Route path="profile" element={<CustomerProfile />} />
          <Route path="measurement" element={<CustomerMeasurement />} />
          <Route path="measurement/history" element={<MeasurementHistory />} />
        </Route>

        {/* Shop */}
        <Route path="/shop" element={<ShopDashboard />}>
          <Route index element={<ShopHome />} />
          <Route path="profile" element={<ShopProfile />} />
          <Route path="orders" element={<ShopOrders />} />
          <Route path="staff" element={<ShopStaff />} />
          <Route path="measurement" element={<ShopMeasurements />} />
          <Route path="payments" element={<ShopPayments />} />
          <Route path="portfolio" element={<ShopPortfolio />} />
        </Route>
        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<AdminHome />} />
          <Route path="tailors" element={<ManageTailors />} />
          <Route path="shops" element={<ManageShops />} />
          <Route path="customers" element={<ManageCustomers />} />
          <Route path="users" element={<AllUsers />} />
          <Route path="single-customer/:id" element={<SingleCustomer />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
