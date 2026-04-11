import React, { useState } from "react";
import {
  MdDashboard,
  MdStorefront,
  MdShoppingBasket,
  MdStraighten,
  MdBadge,
  MdPayments,
  MdCollections,
  MdLogout,
  MdNotifications,
  MdSearch,
  MdMoreVert,
  MdAdd,
} from "react-icons/md";
import ThemeToggle from "../../components/ThemeToggle";

const ShopOrders = () => {
  const [filter, setFilter] = useState("All");

  const orders = [
    { id: "#ORD-2041", customer: "Sarah Jenkins", email: "sarah.j@example.com", avatar: "https://i.pravatar.cc/150?u=27", staff: "Marcus Wright", item: "Custom Blazer", status: "Cutting", date: "Oct 12, 2023", statusType: "blue" },
    { id: "#ORD-2042", customer: "David Kalu", email: "dkalu@email.com", avatar: "https://i.pravatar.cc/150?u=28", staff: "Elena Rossi", item: "Wedding Tuxedo", status: "Stitching", date: "Oct 15, 2023", statusType: "amber" },
    { id: "#ORD-2039", customer: "Maya Lopez", email: "maya@creative.co", avatar: "https://i.pravatar.cc/150?u=29", staff: "Marcus Wright", item: "Evening Gown", status: "Done", date: "Oct 08, 2023", statusType: "emerald" },
    { id: "#ORD-2045", customer: "James Riley", email: "j.riley@web.com", avatar: "https://i.pravatar.cc/150?u=30", staff: "Elena Rossi", item: "Linen Trousers", status: "Pending", date: "Oct 20, 2023", statusType: "slate" },
  ];

  return (
    <div className="flex min-h-screen bg-[#f9fafb] dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
     
      {/* Main Content */}
      <main className="flex-1  flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 z-10">
          <div className="flex flex-col">
            <h2 className="text-xl font-bold dark:text-white">Shop Orders</h2>
            <p className="text-sm text-slate-500">View and manage all shop orders.</p>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle/>
            <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
              <MdNotifications className="text-2xl" />
            </button>
            <div className="flex items-center space-x-3 ml-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold dark:text-white">Elegance Studio</p>
                <p className="text-xs text-slate-500 uppercase tracking-wider">Premium Member</p>
              </div>
              <img
                alt="Profile"
                className="h-10 w-10 rounded-full object-cover border-2 border-[#10b981]/20"
                src="https://i.pravatar.cc/150?u=26"
              />
            </div>
          </div>
        </header>

        {/* Content Section */}
        <section className="p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative w-full lg:max-w-md">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
              <input
                className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-[#10b981] focus:border-transparent transition-all outline-none text-sm dark:text-white"
                placeholder="Search by Order ID, Customer, or Staff..."
                type="text"
              />
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl w-fit">
              {["All", "Pending", "In-Production", "Completed"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                    filter === tab
                      ? "bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white"
                      : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Order ID</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned Staff</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Item</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Due Date</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {orders.map((order) => (
                    <OrderRow key={order.id} {...order} />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <p className="text-sm text-slate-500">Showing 4 of 24 results</p>
              <div className="flex space-x-2">
                <button className="px-3 py-1 rounded border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-white dark:hover:bg-slate-700 transition-all disabled:opacity-50 dark:text-slate-300">
                  Previous
                </button>
                <button className="px-3 py-1 rounded bg-[#10b981] text-white text-sm font-medium hover:bg-emerald-600 transition-all">
                  Next
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Action Button (Mobile Only) */}
      <button className="md:hidden fixed bottom-6 right-6 h-14 w-14 rounded-full bg-[#10b981] text-white shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-transform">
        <MdAdd className="text-2xl" />
      </button>
    </div>
  );
};

// --- Sub-components ---

const SidebarItem = ({ icon, label, active }) => (
  <a
    href="#"
    className={`flex items-center px-4 py-3 rounded-lg transition-all group ${
      active
        ? "bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20"
        : "text-slate-400 hover:bg-slate-800 hover:text-white"
    }`}
  >
    <span className={`mr-3 text-xl transition-colors ${active ? "text-[#10b981]" : "text-slate-500 group-hover:text-white"}`}>
      {icon}
    </span>
    <span className="font-medium">{label}</span>
  </a>
);

const OrderRow = ({ id, customer, email, avatar, staff, item, status, date, statusType }) => {
  const statusStyles = {
    blue: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 dot-bg-blue-500",
    amber: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 dot-bg-amber-500",
    emerald: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 dot-bg-emerald-500",
    slate: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 dot-bg-slate-400",
  };

  const dotColors = {
    blue: "bg-blue-500",
    amber: "bg-amber-500",
    emerald: "bg-emerald-500",
    slate: "bg-slate-400",
  };

  return (
    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
      <td className="px-6 py-5 font-medium text-slate-900 dark:text-slate-100">{id}</td>
      <td className="px-6 py-5">
        <div className="flex items-center">
          <img alt={customer} className="h-8 w-8 rounded-full object-cover" src={avatar} />
          <div className="ml-3">
            <p className="text-sm font-semibold text-slate-900 dark:text-white leading-none">{customer}</p>
            <p className="text-xs text-slate-500 mt-1">{email}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-5">
        <p className="text-sm text-slate-600 dark:text-slate-300">{staff}</p>
      </td>
      <td className="px-6 py-5">
        <p className="text-sm text-slate-600 dark:text-slate-300">{item}</p>
      </td>
      <td className="px-6 py-5">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${statusStyles[statusType]}`}>
          <span className={`w-1.5 h-1.5 rounded-full mr-2 ${dotColors[statusType]}`}></span>
          {status}
        </span>
      </td>
      <td className="px-6 py-5 text-sm text-slate-600 dark:text-slate-300">{date}</td>
      <td className="px-6 py-5 text-right">
        <button className="text-slate-400 hover:text-[#10b981] dark:hover:text-[#10b981] transition-colors">
          <MdMoreVert className="text-xl" />
        </button>
      </td>
    </tr>
  );
};

export default ShopOrders;