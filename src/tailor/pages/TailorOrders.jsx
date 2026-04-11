import React, { useState } from "react";
import { 
  MdSearch, 
  MdAdd, 
  MdChevronRight, 
  MdFilterList, 
  MdSort 
} from "react-icons/md";
import ThemeToggle from "../../components/ThemeToggle";

const TailorOrders = () => {
  // Mock Data for Orders
  const [orders] = useState([
    { id: 1, customer: "Aisha Khan", item: "Embroidered Blouse", date: "12 Sep 2023", status: "In Progress", delivery: "20 Sep", avatar: "18", statusColor: "amber" },
    { id: 2, customer: "Rahul Sharma", item: "Slim Fit Shirt", date: "10 Sep 2023", status: "Completed", delivery: "15 Sep", avatar: "19", statusColor: "emerald" },
    { id: 3, customer: "Priya Patel", item: "Evening Gown", date: "14 Sep 2023", status: "Pending", delivery: "28 Sep", avatar: "20", statusColor: "slate" },
    { id: 4, customer: "James Miller", item: "Woolen Blazer", date: "08 Sep 2023", status: "Completed", delivery: "12 Sep", avatar: "21", statusColor: "emerald" },
    { id: 5, customer: "Sara Jones", item: "Cotton Trousers", date: "15 Sep 2023", status: "In Progress", delivery: "22 Sep", avatar: "22", statusColor: "amber" },
  ]);

  return (
    <div className="flex-1 p-8 bg-[#f8fafc] dark:bg-[#0f172a] min-h-screen transition-colors duration-300">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            My Orders
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Manage and track your active customer orders.
          </p>
        </div>
        <div className="flex space-x-3">
          <ThemeToggle/>
          <button className="bg-[#10b981] hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold flex items-center shadow-lg shadow-emerald-500/20 transition-all active:scale-95 self-start">
          <MdAdd className="text-xl mr-2" />
          New Order
        </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-t-2xl border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4 flex-1">
          {/* Search */}
          <div className="relative w-full max-w-sm">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <MdSearch className="text-xl" />
            </span>
            <input 
              className="block w-full pl-10 pr-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 focus:ring-2 focus:ring-[#10b981]/20 focus:border-[#10b981] text-sm outline-none dark:text-white transition-all" 
              placeholder="Search customer or item..." 
              type="text"
            />
          </div>

          {/* Dropdowns */}
          <div className="flex items-center gap-2">
            <select className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-[#10b981]/20 focus:border-[#10b981] outline-none dark:text-slate-300">
              <option>All Status</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
            <select className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm px-4 py-2 focus:ring-2 focus:ring-[#10b981]/20 focus:border-[#10b981] outline-none dark:text-slate-300">
              <option>Newest First</option>
              <option>Oldest First</option>
              <option>Delivery Date</option>
            </select>
          </div>
        </div>
        
        <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Showing 1-5 of 24 orders
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto bg-white dark:bg-slate-800 rounded-b-2xl border-x border-b border-slate-200 dark:border-slate-700 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Customer</th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Item</th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Order Date</th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider">Delivery</th>
              <th className="px-6 py-4 font-bold text-slate-700 dark:text-slate-200 text-xs uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img 
                      alt="Avatar" 
                      className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-700 border-2 border-white dark:border-slate-800" 
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${order.customer}`}
                    />
                    <span className="font-bold text-slate-900 dark:text-white text-sm">{order.customer}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 font-medium">{order.item}</td>
                <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{order.date}</td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider
                    ${order.statusColor === 'amber' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : ''}
                    ${order.statusColor === 'emerald' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : ''}
                    ${order.statusColor === 'slate' ? 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300' : ''}
                  `}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-900 dark:text-white">{order.delivery}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-[#10b981] hover:text-emerald-400 font-bold text-xs uppercase tracking-widest inline-flex items-center group-hover:translate-x-1 transition-transform">
                    Details
                    <MdChevronRight className="text-lg ml-1" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-between">
        <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Page <span className="text-slate-900 dark:text-white">1</span> of 5
        </div>
        <div className="flex gap-3">
          <button 
            className="px-5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-50 transition-all" 
            disabled
          >
            Previous
          </button>
          <button className="px-5 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default TailorOrders;