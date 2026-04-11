import React from 'react'
import { FaBell, FaCheckCircle, FaEllipsisV, FaLightbulb, FaMoneyBillWave, FaPlusCircle, FaSearch, FaSearchPlus, FaShoppingCart } from 'react-icons/fa';
import ThemeToggle from '../../components/ThemeToggle';

function TailorHome() {
  // Mock Data for Table
  const activeOrders = [
    { id: 1, customer: "Aditi Sharma", type: "Designer Kurta", status: "In Progress", color: "amber" },
    { id: 2, customer: "Rajesh Kumar", type: "Wedding Suit", status: "Measuring", color: "blue" },
    { id: 3, customer: "Priya Verma", type: "Bridal Lehenga", status: "Cutting", color: "purple" },
    { id: 4, customer: "Vikram Singh", type: "Silk Sherwani", status: "Ready", color: "emerald" },
  ];
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <main className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 h-16 flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full border border-transparent focus-within:border-[#10b981] transition-all">
            <FaSearch className="text-slate-400 text-sm" />
            <input 
              className="bg-transparent border-none focus:ring-0 text-sm w-64 outline-none" 
              placeholder="Search orders, customers..." 
              type="text"
            />
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle/>
            {/* <button className="p-2.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors relative">
              
              <FaBell size={18} />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button> */}
            <div className="h-9 w-9 rounded-full bg-[#10b981] flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-emerald-500/20">
              JS
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Welcome & Stats */}
            <section>
              <div className="mb-8">
                <h2 className="text-2xl font-black text-slate-800 dark:text-white">Welcome, John Smith!</h2>
                <p className="text-slate-500 dark:text-slate-400">Here's what is happening with your tailoring shop today.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Total Orders", val: "128", icon: <FaShoppingCart />, bg: "bg-blue-500", color: "text-blue-500" },
                  { label: "Pending Payments", val: "₹4,500", icon: <FaMoneyBillWave />, bg: "bg-[#10b981]", color: "text-[#10b981]" },
                  { label: "Completed Orders", val: "94", icon: <FaCheckCircle />, bg: "bg-indigo-500", color: "text-indigo-500" },
                  { label: "Portfolio Views", val: "1.2k", icon: <FaCheckCircle />, bg: "bg-purple-500", color: "text-purple-500" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{stat.label}</p>
                      <h3 className="text-2xl font-black mt-1 dark:text-white">{stat.val}</h3>
                    </div>
                    <div className={`${stat.bg}/10 p-3 rounded-xl ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Table Section */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <h3 className="font-bold text-lg dark:text-white">Current Active Orders</h3>
                  <button className="text-[#10b981] text-sm font-bold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-slate-50 dark:bg-slate-800/50">
                      <tr>
                        {["Customer", "Order Type", "Status", ""].map((th) => (
                          <th key={th} className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">{th}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {activeOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500 text-xs">
                                {order.customer.charAt(0)}
                              </div>
                              <span className="font-bold text-sm dark:text-white">{order.customer}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{order.type}</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide
                              ${order.color === 'amber' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : ''}
                              ${order.color === 'blue' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : ''}
                              ${order.color === 'purple' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : ''}
                              ${order.color === 'emerald' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : ''}
                            `}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors">
                              <FaEllipsisV />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Sidebar/Portfolio Section */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg dark:text-white">Portfolio</h3>
                  <button className="text-[#10b981] text-xs font-bold hover:underline">Manage</button>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[14, 15, 16].map((imgId) => (
                    <div key={imgId} className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden group relative cursor-pointer border border-slate-200 dark:border-slate-700">
                      <img 
                        alt="Portfolio" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        src={`https://picsum.photos/seed/${imgId}/400`}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <FaSearchPlus className="text-white text-xl" />
                      </div>
                    </div>
                  ))}
                  <div className="aspect-square bg-slate-50 dark:bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-slate-400 hover:border-[#10b981] hover:text-[#10b981] transition-all group cursor-pointer">
                    <FaPlusCircle className="text-xl group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] mt-2 font-bold uppercase tracking-widest">Add New</span>
                  </div>
                </div>

                <div className="mt-auto p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-100 dark:border-emerald-800/50">
                  <div className="flex items-center gap-2 mb-1">
                    <FaLightbulb className="text-[#10b981] text-xs" />
                    <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider">Tip</p>
                  </div>
                  <p className="text-[11px] text-emerald-700/80 dark:text-emerald-500 leading-relaxed">
                    Upload 3+ high-quality photos of finished garments to attract 40% more customers.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main> 
    </div>
  )
}

export default TailorHome
