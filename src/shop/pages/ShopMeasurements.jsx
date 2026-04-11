import React from 'react';
import { 
 
  MdSearch, 
  MdAdd, 
  MdChevronLeft, 
  MdChevronRight,
  MdLightMode,
  MdDarkMode
} from 'react-icons/md';
import ThemeToggle from '../../components/ThemeToggle';

const ShopMeasurements = () => {
  // Mock data for the table
  const customers = [
    { id: 1, name: "Benjamin Carter", email: "benjamin.c@example.com", type: "Three-Piece Suit", status: "Verified", date: "Oct 24, 2023", color: "blue", avatar: "https://i.pravatar.cc/150?u=31" },
    { id: 2, name: "Sarah Jenkins", email: "s.jenkins@example.com", type: "Evening Dress", status: "Needs Update", date: "Aug 12, 2023", color: "purple", avatar: "https://i.pravatar.cc/150?u=32" },
    { id: 3, name: "Michael Thorne", email: "m.thorne@example.com", type: "Oxford Shirt", status: "Verified", date: "Nov 02, 2023", color: "orange", avatar: "https://i.pravatar.cc/150?u=33" },
    { id: 4, name: "Elena Rodriguez", email: "e.rodriguez@example.com", type: "Trousers", status: "Verified", date: "Oct 30, 2023", color: "emerald", avatar: "https://i.pravatar.cc/150?u=34" },
  ];

  return (
    <div className="flex min-h-screen bg-[#f9fafb] dark:bg-[#020617] text-slate-900 dark:text-slate-100">
     

      {/* --- Main Content --- */}
      <main className="flex-1 p-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold dark:text-white">Measurements</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage and update customer body profiles</p>
          </div>
          
          <div className="flex items-center gap-3">
            <ThemeToggle/>
            <div className="relative">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl" />
              <input 
                type="text" 
                placeholder="Search customers..." 
                className="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm focus:ring-2 focus:ring-[#10b981] outline-none w-64 transition-all shadow-sm"
              />
            </div>
            <button className="bg-[#10b981] hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-all shadow-md active:scale-95">
              <MdAdd className="text-lg" />
              Add New Measurement
            </button>
          </div>
        </header>

        {/* --- Stats Cards --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard title="Total Profiles" value="1,284" trend="+12% this month" trendColor="text-emerald-500" />
          <StatCard title="Updated Today" value="24" trend="Active sessions" trendColor="text-slate-400" />
          <StatCard title="Recent Requests" value="8" trend="Needs review" trendColor="text-amber-500" />
        </div>

        {/* --- Table Section --- */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Customer Name</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Garment Type</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Last Updated</th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {customers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={customer.avatar} alt={customer.name} className="w-9 h-9 rounded-full bg-slate-100 object-cover" />
                        <div>
                          <p className="text-sm font-semibold">{customer.name}</p>
                          <p className="text-xs text-slate-500">{customer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm px-2.5 py-1 rounded-md font-medium border
                        ${customer.color === 'blue' ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 border-blue-100 dark:border-blue-900/20' : ''}
                        ${customer.color === 'purple' ? 'bg-purple-50 dark:bg-purple-500/10 text-purple-600 border-purple-100 dark:border-purple-900/20' : ''}
                        ${customer.color === 'orange' ? 'bg-orange-50 dark:bg-orange-500/10 text-orange-600 border-orange-100 dark:border-orange-900/20' : ''}
                        ${customer.color === 'emerald' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 border-emerald-100 dark:border-emerald-900/20' : ''}
                      `}>
                        {customer.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`flex items-center gap-1.5 text-xs font-bold uppercase
                        ${customer.status === 'Verified' ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}
                      `}>
                        <span className={`w-1.5 h-1.5 rounded-full ${customer.status === 'Verified' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{customer.date}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-[#10b981] hover:text-emerald-600 text-sm font-bold transition-colors">View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* --- Pagination --- */}
          <div className="px-6 py-4 bg-slate-50/50 dark:bg-slate-800/30 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Showing 4 of 1,284 results</span>
            <div className="flex gap-2">
              <PaginationButton icon={<MdChevronLeft />} />
              <PaginationButton label="1" active />
              <PaginationButton label="2" />
              <PaginationButton label="3" />
              <PaginationButton icon={<MdChevronRight />} />
            </div>
          </div>
        </div>
      </main>

      
    </div>
  );
};

// --- Helper Components ---



const StatCard = ({ title, value, trend, trendColor }) => (
  <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-transform hover:translate-y-[-2px]">
    <p className="text-slate-500 text-sm font-medium">{title}</p>
    <div className="flex items-end justify-between mt-2">
      <h3 className="text-2xl font-bold dark:text-white">{value}</h3>
      <span className={`text-[10px] font-bold uppercase tracking-wider ${trendColor}`}>{trend}</span>
    </div>
  </div>
);

const PaginationButton = ({ label, icon, active }) => (
  <button className={`
    min-w-8 h-8 flex items-center justify-center rounded transition-all border
    ${active 
      ? 'bg-[#10b981] text-white border-[#10b981] font-bold' 
      : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800'}
  `}>
    {icon ? icon : <span className="text-xs">{label}</span>}
  </button>
);

export default ShopMeasurements;