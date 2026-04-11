import React, { useState } from "react";
import { 
  MdSearch, 
  MdAdd, 
  MdIosShare, 
  MdFilterList, 
  MdDarkMode, 
  MdLightMode 
} from "react-icons/md";
import ThemeToggle from "../../components/ThemeToggle";

const AddMeasurement = () => {
  const [measurements] = useState([
    { id: "MSR-001", name: "Ameen", initials: "AM", type: "Shirt", date: "Jan 10, 2025", color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30", badge: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300" },
    { id: "MSR-002", name: "Fathima", initials: "FA", type: "Blouse", date: "Feb 05, 2025", color: "bg-pink-100 text-pink-500 dark:bg-pink-900/30", badge: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300" },
    { id: "MSR-003", name: "Rahul", initials: "RA", type: "Pant", date: "Feb 20, 2025", color: "bg-amber-100 text-amber-500 dark:bg-amber-900/30", badge: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300" },
    { id: "MSR-004", name: "Sara Khan", initials: "SK", type: "Shirt", date: "Mar 01, 2025", color: "bg-indigo-100 text-indigo-500 dark:bg-indigo-900/30", badge: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300" },
  ]);

  return (
    <div className="flex-1 p-6 md:p-8 bg-[#f8fafc] dark:bg-[#0f172a] min-h-screen transition-colors duration-300">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Measurement History
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Manage and track all customer garment measurements.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle/>
          <button className="flex items-center px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all shadow-sm">
            <MdIosShare className="mr-2 text-lg" />
            Export
          </button>
          <button className="flex items-center px-5 py-2.5 bg-[#10b981] text-white rounded-xl text-sm font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-95">
            <MdAdd className="mr-2 text-xl" />
            Add New Measurement
          </button>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-t-2xl border-x border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-2xl" />
          <input 
            className="w-full pl-11 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none transition-all" 
            placeholder="Search customers or garments..." 
            type="text"
          />
        </div>
        <button className="flex items-center justify-center w-11 h-11 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          <MdFilterList className="text-xl" />
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-white dark:bg-slate-900 rounded-b-2xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Garment Type</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Date Recorded</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {measurements.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className={`h-10 w-10 rounded-full ${item.color} flex items-center justify-center font-bold text-sm`}>
                        {item.initials}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</div>
                        <div className="text-[11px] font-medium text-slate-500 uppercase tracking-tight">ID: #{item.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${item.badge}`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                    {item.date}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-[#10b981] hover:text-emerald-400 font-bold text-xs uppercase tracking-widest transition-colors">
                      Quick View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer / Pagination */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Showing <span className="text-slate-900 dark:text-white">1 to 4</span> of 24 results
          </span>
          <div className="flex gap-2">
            <button className="px-4 py-1.5 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-slate-400 cursor-not-allowed transition-all">
              Previous
            </button>
            <button className="px-4 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold shadow-sm">
              1
            </button>
            <button className="px-4 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold transition-all">
              2
            </button>
            <button className="px-4 py-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold transition-all">
              Next
            </button>
          </div>
        </div>
      </div>

      
    </div>
  );
};

export default AddMeasurement;