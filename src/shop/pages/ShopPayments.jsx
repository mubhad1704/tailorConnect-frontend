import React, { useState } from "react";
import {
 
  MdNotifications,
  MdAdd,
  MdTrendingUp,
  MdAccountBalanceWallet,
  MdPendingActions,
  MdCheckCircle,
  MdSearch,
  MdCalendarToday,
  MdFilterList,
  MdMoreVert,

} from "react-icons/md";
import ThemeToggle from "../../components/ThemeToggle";

const ShopPayments = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const transactions = [
    { id: 1, customer: "Sarah Jenkins", email: "sarah.j@example.com", avatar: "https://i.pravatar.cc/150?u=35", date: "Oct 24, 2023", time: "02:45 PM", method: "UPI", amount: 120.0, status: "Success", methodColor: "bg-emerald-500" },
    { id: 2, customer: "Michael Chen", email: "m.chen@example.com", avatar: "https://i.pravatar.cc/150?u=36", date: "Oct 23, 2023", time: "11:20 AM", method: "Cash", amount: 450.0, status: "Pending", methodColor: "bg-amber-500" },
    { id: 3, customer: "Elena Rodriguez", email: "elena.r@example.com", avatar: "https://i.pravatar.cc/150?u=37", date: "Oct 22, 2023", time: "09:15 AM", method: "Card", amount: 38.5, status: "Success", methodColor: "bg-blue-500" },
    { id: 4, customer: "David Wilson", email: "d.wilson@example.com", avatar: "https://i.pravatar.cc/150?u=38", date: "Oct 21, 2023", time: "04:30 PM", method: "UPI", amount: 1200.0, status: "Success", methodColor: "bg-emerald-500" },
  ];

  return (
    <div className="flex min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
     

      {/* Main Content */}
      <main className="flex-1  p-8 min-h-screen">
        <header className="flex justify-between items-start mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Payments</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Track shop income, pending payments, and monthly reports.</p>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle/>
            <button className="p-2 text-slate-400 hover:bg-white dark:hover:bg-slate-800 rounded-full border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all">
              <MdNotifications className="text-2xl" />
            </button>
            <button className="bg-[#10b981] hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg shadow-emerald-500/20 active:scale-95">
              <MdAdd className="text-xl" />
              Record New Payment
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard 
            icon={<MdAccountBalanceWallet />} 
            label="Monthly Revenue" 
            value="$14,250.00" 
            trend="12%" 
            color="emerald" 
          />
          <StatCard 
            icon={<MdPendingActions />} 
            label="Pending Balance" 
            value="$2,840.00" 
            trend="Stable" 
            color="amber" 
            neutral 
          />
          <StatCard 
            icon={<MdCheckCircle />} 
            label="Successful Transactions" 
            value="142" 
            trend="5.2%" 
            color="blue" 
          />
        </div>

        {/* Transaction Table */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex flex-wrap gap-4 justify-between items-center">
            <h4 className="font-bold text-lg">Transaction History</h4>
            <div className="flex gap-3">
              <div className="relative">
                <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border-none rounded-lg text-sm focus:ring-2 focus:ring-[#10b981] w-64 dark:text-white"
                  placeholder="Search customer..."
                />
              </div>
              <FilterButton icon={<MdCalendarToday />} label="Last 30 Days" />
              <FilterButton icon={<MdFilterList />} label="Filters" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Method</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img alt={tx.customer} className="w-10 h-10 rounded-full object-cover" src={tx.avatar} />
                        <div>
                          <p className="font-semibold text-sm">{tx.customer}</p>
                          <p className="text-xs text-slate-500">{tx.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium">{tx.date}</p>
                      <p className="text-xs text-slate-400">{tx.time}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${tx.methodColor}`}></span>
                        <span className="text-sm font-medium">{tx.method}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold">${tx.amount.toFixed(2)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide ${
                        tx.status === 'Success' 
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400' 
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-400'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                        <MdMoreVert className="text-xl" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-6 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center text-sm">
            <p className="text-slate-500 dark:text-slate-400">
              Showing <span className="font-bold text-slate-900 dark:text-white">1 - 4</span> of 142 results
            </p>
            <div className="flex gap-2">
              <PageButton label="Previous" disabled />
              <PageButton label="1" active />
              <PageButton label="2" />
              <PageButton label="3" />
              <PageButton label="Next" />
            </div>
          </div>
        </div>
      </main>

    
    </div>
  );
};

// --- Sub-components ---



const StatCard = ({ icon, label, value, trend, color, neutral }) => {
  const colorClasses = {
    emerald: "bg-emerald-50 dark:bg-emerald-500/10 text-[#10b981]",
    amber: "bg-amber-50 dark:bg-amber-500/10 text-amber-500",
    blue: "bg-blue-50 dark:bg-blue-500/10 text-blue-500",
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          {React.cloneElement(icon, { className: "text-2xl" })}
        </div>
        <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
          neutral 
          ? "text-slate-400 bg-slate-50 dark:bg-slate-700/50" 
          : "text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10"
        }`}>
          {!neutral && <MdTrendingUp className="text-sm" />} {trend}
        </span>
      </div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</h3>
    </div>
  );
};

const FilterButton = ({ icon, label }) => (
  <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
    {React.cloneElement(icon, { className: "text-lg" })}
    {label}
  </button>
);

const PageButton = ({ label, active, disabled }) => (
  <button
    disabled={disabled}
    className={`px-3 py-1 rounded-md text-sm font-medium transition-colors border ${
      active
        ? "bg-[#10b981] text-white border-[#10b981]"
        : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-50"
    }`}
  >
    {label}
  </button>
);

export default ShopPayments;