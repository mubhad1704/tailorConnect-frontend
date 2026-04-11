import React, { useState } from 'react';
import { 
  MdPersonAdd, MdGroups, MdAssignment, MdFiberManualRecord, 
  MdSearch, MdMoreVert, MdChevronLeft, MdChevronRight,
  MdShoppingCart
} from 'react-icons/md';
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import ThemeToggle from '../../components/ThemeToggle';

const ShopStaff = () => {
  const [staffMembers] = useState([
    { id: 1, name: "Michael Chen", email: "michael.c@tailorconnect.com", role: "Master Tailor", orders: 12, efficiency: 85, status: "Active", trend: "+5.2%" },
    { id: 2, name: "Sarah Jenkins", email: "sarah.j@tailorconnect.com", role: "Senior Stitcher", orders: 8, efficiency: 60, status: "Active", trend: "+2.1%" },
    { id: 3, name: "David Wilson", email: "david.w@tailorconnect.com", role: "Assistant", orders: 4, efficiency: 40, status: "Offline", trend: "-3.0%" },
    { id: 4, name: "Elena Rodriguez", email: "elena.r@tailorconnect.com", role: "Master Tailor", orders: 15, efficiency: 92, status: "Active", trend: "+12.5%" }
  ]);

  return (
    <div className="p-8 bg-slate-50 dark:bg-[#020617] min-h-screen transition-colors duration-300">
      
      {/* --- Layout Header --- */}
      <header className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Staff Management</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Manage your workshop team and productivity.</p>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle/>
          <button className="flex items-center gap-2 bg-[#10b981] hover:bg-emerald-600 text-white font-black py-2.5 px-6 rounded-xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95">
            <MdPersonAdd className="text-xl" />
            Add New Staff
          </button>
        </div>
      </header>

      {/* --- Stats Grid (Referring to Admin Layout) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
            title="Total Staff" 
            value="12" 
            trend="+5.2%" 
            up 
            icon={<MdGroups />} 
            color="text-[#10b981]" 
            bg="bg-emerald-50 dark:bg-emerald-900/20" 
        />
        <StatCard 
            title="Active Orders" 
            value="48" 
            trend="+12.5%" 
            up 
            icon={<MdShoppingCart />} 
            color="text-blue-600" 
            bg="bg-blue-50 dark:bg-blue-900/20" 
        />
        <StatCard 
            title="Current Active" 
            value="8" 
            trend="-3%" 
            icon={<MdFiberManualRecord />} 
            color="text-amber-600" 
            bg="bg-amber-50 dark:bg-amber-900/20" 
        />
      </div>

      {/* --- Main Table Section (Referring to Admin Layout) --- */}
      <div className="bg-white dark:bg-[#0f172a] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 className="font-black text-lg text-slate-900 dark:text-white uppercase tracking-tight">Workshop Personnel</h3>
          <div className="relative group">
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl group-focus-within:text-[#10b981] transition-colors" />
            <input 
              type="text" 
              placeholder="Search staff members..." 
              className="pl-10 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-[#020617] border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-[#10b981] outline-none transition-all dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 dark:bg-[#020617]/50 text-slate-400 text-[11px] uppercase tracking-[0.2em] font-black">
              <tr>
                <th className="px-8 py-5">Staff Member</th>
                <th className="px-8 py-5">Expertise</th>
                <th className="px-8 py-5">Workload</th>
                <th className="px-8 py-5">Performance</th>
                <th className="px-8 py-5 text-center">Status</th>
                <th className="px-8 py-5 text-right">Settings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {staffMembers.map((staff) => (
                <tr key={staff.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group">
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img className="w-12 h-12 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-800" src={`https://i.pravatar.cc/150?u=${staff.id}`} alt="" />
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-[#0f172a] ${staff.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'}`}></div>
                      </div>
                      <div>
                        <p className="text-sm font-black text-slate-900 dark:text-white tracking-tight">{staff.name}</p>
                        <p className="text-xs text-slate-500 font-bold">{staff.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-lg ${
                      staff.role === 'Master Tailor' 
                      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400' 
                      : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
                    }`}>
                      {staff.role}
                    </span>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex items-center text-sm font-black text-slate-700 dark:text-slate-300">
                      <MdShoppingCart className="text-slate-400 mr-2 text-xl" />
                      {staff.orders} Units
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between text-[10px] font-black text-slate-400">
                        <span>{staff.efficiency}% Efficiency</span>
                      </div>
                      <div className="w-28 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="bg-[#10b981] h-full shadow-[0_0_8px_rgba(16,185,129,0.4)] transition-all" style={{ width: `${staff.efficiency}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap text-center">
                    <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${staff.status === 'Active' ? 'text-emerald-500' : 'text-slate-400'}`}>
                      {staff.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap text-right">
                    <button className="p-2 text-slate-400 hover:text-[#10b981] hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-xl transition-all">
                      <MdMoreVert className="text-2xl" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* --- Pagination Footer --- */}
        <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-[#020617]/30">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Showing 4 of 12 Records</p>
          <div className="flex gap-2">
            <button className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-all">
              <MdChevronLeft className="text-xl text-slate-400" />
            </button>
            <button className="px-4 py-1 rounded-xl bg-[#10b981] text-white text-xs font-black shadow-lg shadow-emerald-500/20">1</button>
            <button className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-all text-slate-400 font-black text-xs">2</button>
            <button className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 transition-all">
              <MdChevronRight className="text-xl text-slate-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable StatCard (Layout from Admin, Colors from TailorConnect)
const StatCard = ({ title, value, trend, icon, color, bg, up }) => (
  <div className="bg-white dark:bg-[#0f172a] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${bg} ${color} text-2xl shadow-sm`}>{icon}</div>
      <span className={`flex items-center text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-wider ${up ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30' : 'text-rose-600 bg-rose-50 dark:bg-rose-900/30'}`}>
        {trend} {up ? <FaArrowUp className="ml-1 text-[8px]" /> : <FaArrowDown className="ml-1 text-[8px]" />}
      </span>
    </div>
    <h3 className="text-slate-500 dark:text-slate-400 text-xs font-black uppercase tracking-widest">{title}</h3>
    <p className="text-3xl font-black mt-1 dark:text-white text-slate-900">{value}</p>
  </div>
);

export default ShopStaff;