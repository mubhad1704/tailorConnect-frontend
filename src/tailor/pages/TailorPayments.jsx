import React, { useState } from "react";
import { 
  MdAccountBalanceWallet, 
  MdPendingActions, 
  MdSearch, 
  MdFilterList, 
  MdAdd, 
  MdMoreHoriz, 
  MdHistory,
  MdCheckCircle,
  MdDarkMode,
  MdLightMode
} from "react-icons/md";
import ThemeToggle from "../../components/ThemeToggle";
import { Link } from "react-router-dom";

const TailorPayments = () => {
  const [transactions] = useState([
    { id: "TR-1024", customer: "Aisha Khan", initial: "A", date: "Oct 24, 2023", item: "Blouse", amount: "₹1,200", status: "Paid", color: "emerald" },
    { id: "TR-1025", customer: "Rahul Sharma", initial: "R", date: "Oct 23, 2023", item: "Slim-fit Shirt", amount: "₹800", status: "Pending", color: "orange" },
    { id: "TR-1026", customer: "Sneha Patel", initial: "S", date: "Oct 22, 2023", item: "Anarkali Suit", amount: "₹2,500", status: "Paid", color: "emerald" },
    { id: "TR-1027", customer: "Vikram Rao", initial: "V", date: "Oct 20, 2023", item: "Formal Suit", amount: "₹3,700", status: "Pending", color: "orange" },
  ]);

  return (
    <div className="flex-1 p-8 bg-[#f8fafc] dark:bg-[#020617] min-h-screen transition-colors duration-300">
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Payments</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage your earnings and pending transactions</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Payment History Button */}
          <ThemeToggle/>
          <Link to="/tailor/payment/history" className="flex items-center px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm">
            <MdHistory className="mr-2 text-xl" />
            Payment History
          </Link>
          
          <button className="bg-[#10b981] hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 active:scale-95">
            <MdAdd className="text-xl" />
            Record New Payment
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-[#0f172a] p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-100 dark:bg-emerald-500/10 p-4 rounded-2xl group-hover:scale-110 transition-transform">
              <MdAccountBalanceWallet className="text-2xl text-[#10b981]" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Total Earnings</p>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white mt-1">₹32,000</h3>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0f172a] p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group">
          <div className="flex items-center gap-4">
            <div className="bg-rose-100 dark:bg-rose-500/10 p-4 rounded-2xl group-hover:scale-110 transition-transform">
              <MdPendingActions className="text-2xl text-rose-600" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Pending Payments</p>
              <h3 className="text-3xl font-black text-rose-600 mt-1">₹4,500</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Table */}
      <section className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Payments</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
              <input 
                className="pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-[#10b981] w-full md:w-64 text-white placeholder-slate-500 outline-none" 
                placeholder="Search customer..." 
                type="text"
              />
            </div>
            <button className="p-2.5 bg-slate-50 dark:bg-slate-900 rounded-xl text-slate-500 hover:text-[#10b981] transition-colors border border-transparent hover:border-[#10b981]/20">
              <MdFilterList className="text-xl" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-[11px] uppercase font-bold tracking-[0.15em]">
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Garment Type</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transactions.map((tr, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                        ${tr.color === 'emerald' ? 'bg-emerald-100 text-[#10b981] dark:bg-emerald-900/40' : 'bg-blue-100 text-blue-600 dark:bg-blue-900/40'}
                      `}>
                        {tr.initial}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white text-sm">{tr.customer}</p>
                        <p className="text-[10px] font-medium text-slate-500 tracking-wider">ID: #{tr.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-semibold text-slate-600 dark:text-slate-400">{tr.date}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-[11px] font-bold">
                      {tr.item}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-black text-slate-900 dark:text-white text-sm">{tr.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider
                      ${tr.status === 'Paid' 
                        ? 'bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' 
                        : 'bg-orange-100 dark:bg-orange-500/10 text-orange-700 dark:text-orange-400'}
                    `}>
                      <span className={`w-1.5 h-1.5 rounded-full ${tr.status === 'Paid' ? 'bg-[#10b981]' : 'bg-orange-500'}`}></span>
                      {tr.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-[#10b981] transition-all p-1 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-lg">
                      <MdMoreHoriz className="text-2xl" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Showing 4 of 12 transactions</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-xs font-bold text-slate-400 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl cursor-not-allowed uppercase" disabled>
              Previous
            </button>
            <button className="px-5 py-2 text-xs font-bold text-white bg-[#10b981] rounded-xl shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all uppercase active:scale-95">
              Next
            </button>
          </div>
        </div>
      </section>

      {/* Success Toast Example */}
      <div className="fixed bottom-6 right-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-800 dark:border-slate-200 transform translate-y-24 opacity-0 transition-all">
        <MdCheckCircle className="text-[#10b981] text-xl" />
        <span className="font-bold text-sm">Payment recorded successfully!</span>
      </div>

    
    </div>
  );
};

export default TailorPayments;