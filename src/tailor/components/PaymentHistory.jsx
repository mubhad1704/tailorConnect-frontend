import React, { useState } from "react";
// Integrated from 'react-icons/md'
import { 
  MdSearch, 
  MdDarkMode, 
  MdLightMode, 
  MdCalendarToday, 
  MdDownload, 
  MdMoreVert, 
  MdChevronLeft, 
  MdChevronRight,
  MdContactless, // For UPI
  MdPayments,    // For Cash
  MdCreditCard,  // For Card
  MdTrendingUp,
  MdCheckCircle,
  MdPending
} from "react-icons/md";
import ThemeToggle from "../../components/ThemeToggle";

const PaymentHistory = () => {
  const [isDark, setIsDark] = useState(false);

  const transactions = [
    { id: 1, date: "10 Feb 2025", time: "02:34 PM", customer: "Rahul Sharma", service: "Custom 3-Piece Suit", amount: "₹22,000", mode: "UPI", status: "Completed", icon: <MdContactless className="text-blue-500" /> },
    { id: 2, date: "08 Feb 2025", time: "11:15 AM", customer: "Priya Kapur", service: "Evening Gown Alterations", amount: "₹4,500", mode: "Cash", status: "Completed", icon: <MdPayments className="text-purple-500" /> },
    { id: 3, date: "07 Feb 2025", time: "05:40 PM", customer: "Amit Verma", service: "Premium Silk Sherwani", amount: "₹35,000", mode: "Card", status: "Pending", icon: <MdCreditCard className="text-emerald-500" /> },
    { id: 4, date: "05 Feb 2025", time: "09:00 AM", customer: "Sarah Jones", service: "2x Formal Trousers", amount: "₹3,200", mode: "UPI", status: "Completed", icon: <MdContactless className="text-blue-500" /> },
  ];

  return (
    <div className={`${isDark ? "dark" : ""} min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors`}>
      <div className="text-slate-900 dark:text-slate-100 font-sans">
        
        {/* Full-Width Header */}
        <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 shadow-sm">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="relative hidden md:block">
                <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
                <input 
                  type="text" 
                  placeholder="Search transactions..." 
                  className="pl-10 pr-4 py-2 w-72 rounded-xl bg-slate-100 dark:bg-slate-800 border-none focus:ring-2 focus:ring-emerald-500 transition-all outline-none text-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ThemeToggle/>
              <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-2" />
              <div className="flex items-center gap-3">
                <div className="hidden sm:block text-right space-y-0.5">
                  <p className="text-xs font-black uppercase tracking-widest text-emerald-500">Tailor</p>
                  <p className="text-sm font-bold">Username</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900 flex items-center justify-center font-bold text-emerald-700">J</div>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto p-6 md:p-10">
          {/* Header Action Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-4xl font-black tracking-tight mb-2">Payment History</h2>
              <p className="text-slate-500 dark:text-slate-400 font-medium">Tracking your craftsmanship's value and growth.</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-50 transition-colors">
                <MdCalendarToday className="text-emerald-500" />
                Feb 01 - Feb 28
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all active:scale-95">
                <MdDownload className="text-lg" />
                Export Data
              </button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            {[
              { label: "Revenue", value: "₹1,42,000", change: "+12.5%", color: "emerald" },
              { label: "Volume", value: "84", change: "+5", color: "emerald" },
              { label: "Pending", value: "₹8,500", change: "3 orders", color: "amber" }
            ].map((card, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{card.label}</p>
                <div className="flex items-end justify-between">
                  <h3 className="text-3xl font-black">{card.value}</h3>
                  <span className={`text-xs font-bold px-2 py-1 rounded-lg bg-${card.color}-100 dark:bg-${card.color}-500/10 text-${card.color}-600 dark:text-${card.color}-400 flex items-center gap-1`}>
                    <MdTrendingUp /> {card.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Main Data Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 uppercase text-[10px] tracking-[0.15em] font-black">
                    <th className="px-8 py-5">Date & Time</th>
                    <th className="px-8 py-5">Customer</th>
                    <th className="px-8 py-5">Item Details</th>
                    <th className="px-8 py-5">Amount</th>
                    <th className="px-8 py-5">Mode</th>
                    <th className="px-8 py-5 text-center">Status</th>
                    <th className="px-8 py-5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {transactions.map((tr) => (
                    <tr key={tr.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
                      <td className="px-8 py-6">
                        <p className="text-sm font-bold">{tr.date}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{tr.time}</p>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-bold">{tr.customer}</span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{tr.service}</span>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-black tracking-tight">{tr.amount}</span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <span className="text-xl opacity-70">{tr.icon}</span>
                          <span className="text-[10px] font-black uppercase tracking-wider">{tr.mode}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                          tr.status === 'Completed' 
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' 
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
                        }`}>
                          {tr.status === 'Completed' ? <MdCheckCircle /> : <MdPending />}
                          {tr.status}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="p-2 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-xl transition-all">
                          <MdMoreVert className="text-xl" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="bg-slate-50/50 dark:bg-slate-800/30 px-8 py-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Page 01 of 12</span>
              <div className="flex gap-2">
                <button className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-30">
                  <MdChevronLeft className="text-xl" />
                </button>
                <button className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-xs shadow-md shadow-emerald-600/30">
                  1
                </button>
                <button className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 font-black text-xs hover:bg-white dark:hover:bg-slate-800 transition-colors">
                  2
                </button>
                <button className="p-2 rounded-xl border border-slate-200 dark:border-slate-700">
                  <MdChevronRight className="text-xl" />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PaymentHistory;