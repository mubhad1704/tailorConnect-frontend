import React from "react";
import {
  
  MdPayments,
 
  MdCalendarToday,
  MdAdd,
  MdTrendingUp,
  MdShoppingCart,
  MdGroup,
  MdHourglassEmpty,
  MdMoreHoriz,
  MdWorkspacePremium,
} from "react-icons/md";
import ThemeToggle from "../../components/ThemeToggle";

const ShopHome = () => {
 

  

  return (
    <div className="flex min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
    

      {/* --- Main Content --- */}
      <main className="flex-1 p-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Welcome back, Shop Owner</h2>
            <p className="text-slate-50 dark:text-slate-400 mt-1">Manage your shop, staff, orders, and payments here.</p>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle/>
            <div className="relative">
              <input
                className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium focus:ring-[#10b981] focus:border-[#10b981] dark:text-slate-200 cursor-pointer outline-none"
                readOnly
                type="text"
                value="Oct 12 - Oct 18, 2023"
              />
              <MdCalendarToday className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg" />
            </div>
            <button className="bg-[#10b981] hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-medium transition-colors flex items-center gap-2">
              <MdAdd className="text-xl" />
              New Order
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={<MdPayments />} label="Total Revenue" value="$24,560.00" trend="12%" color="emerald" progress="70" />
          <StatCard icon={<MdShoppingCart />} label="Active Orders" value="156" subText="24 orders starting today" color="blue" />
          <StatCard icon={<MdGroup />} label="Total Staff" value="18" subText="2 currently on leave" color="purple" />
          <StatCard icon={<MdHourglassEmpty />} label="Pending Payments" value="$4,210.00" subText="8 invoices overdue" color="amber" warning />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart & Table Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Revenue Chart Placeholder */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg">Revenue Overview</h3>
                <select className="bg-slate-50 dark:bg-slate-700 border-none text-xs font-semibold rounded-lg px-3 py-1.5 focus:ring-0 cursor-pointer dark:text-white">
                  <option>Weekly</option>
                  <option>Monthly</option>
                  <option>Yearly</option>
                </select>
              </div>
              <div className="h-64 flex items-end justify-between gap-2">
                {[32, 48, 40, 56, 60, 44, 36].map((height, i) => (
                  <div
                    key={i}
                    style={{ height: `${height}%` }}
                    className={`w-full rounded-t-lg transition-all cursor-pointer group relative ${
                      i === 4 ? "bg-[#10b981] hover:bg-emerald-600" : "bg-emerald-100 dark:bg-emerald-500/20 hover:bg-[#10b981]/40"
                    }`}
                  >
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {["Mon", "Tue", "Wed", "Thu", "Today", "Sat", "Sun"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 overflow-hidden">
              <div className="p-6 border-b border-slate-50 dark:border-slate-700 flex justify-between items-center">
                <h3 className="font-bold text-lg">Recent Orders</h3>
                <button className="text-[#10b981] text-sm font-semibold hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 dark:bg-slate-700/5 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase">
                    <tr>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Item Type</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Due Date</th>
                      <th className="px-6 py-4">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
                    <TableRow initials="AS" name="Amara Smith" item="Bespoke Suit" status="In Progress" statusColor="blue" date="Oct 24, 2023" amount="$850.00" />
                    <TableRow initials="RJ" name="Robert Johnson" item="Evening Gown" status="Fitting" statusColor="amber" date="Oct 21, 2023" amount="$1,200.00" />
                    <TableRow initials="EK" name="Elena K." item="Silk Blouse" status="Completed" statusColor="emerald" date="Oct 15, 2023" amount="$320.00" />
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg">Top Performing Staff</h3>
                <button className="text-slate-400 hover:text-[#10b981] transition-colors">
                  <MdMoreHoriz className="text-2xl" />
                </button>
              </div>
              <div className="space-y-6">
                <StaffItem name="Sarah Jenkins" role="Master Tailor" score="98%" orders="42" img="https://i.pravatar.cc/150?u=20" />
                <StaffItem name="Marcus Tills" role="Pattern Maker" score="94%" orders="38" img="https://i.pravatar.cc/150?u=21" />
                <StaffItem name="Lisa Wong" role="Seamstress" score="91%" orders="35" img="https://i.pravatar.cc/150?u=22" />
              </div>
              <button className="w-full mt-8 py-3 rounded-xl border border-slate-100 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                View All Staff Members
              </button>
            </div>

            {/* Upgrade Card */}
            <div className="bg-gradient-to-br from-[#10b981] to-emerald-700 p-6 rounded-2xl shadow-lg text-white">
              <div className="flex items-center gap-2 mb-4">
                <MdWorkspacePremium className="text-white/80 text-xl" />
                <span className="text-xs font-bold uppercase tracking-wider text-white/80">Pro Plan</span>
              </div>
              <h4 className="text-lg font-bold mb-2">Upgrade to scale your shop</h4>
              <p className="text-white/80 text-sm mb-6 leading-relaxed">Unlock advanced analytics, multi-shop management and automatic invoicing.</p>
              <button className="w-full py-3 bg-white text-emerald-700 rounded-xl font-bold hover:bg-emerald-50 transition-colors">
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// --- Helper Components ---

const SidebarItem = ({ icon, label, active }) => (
  <a
    href="#"
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${
      active ? "text-emerald-400 bg-emerald-500/10" : "hover:text-white hover:bg-white/5"
    }`}
  >
    <span className="text-[20px]">{icon}</span>
    <span className={active ? "font-medium" : ""}>{label}</span>
  </a>
);

const StatCard = ({ icon, label, value, trend, subText, color, progress, warning }) => {
  const colorMap = {
    emerald: "bg-emerald-100 dark:bg-emerald-500/10 text-[#10b981]",
    blue: "bg-blue-100 dark:bg-blue-500/10 text-blue-500",
    purple: "bg-purple-100 dark:bg-purple-500/10 text-purple-500",
    amber: "bg-amber-100 dark:bg-amber-500/10 text-amber-500",
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 rounded-lg ${colorMap[color]}`}>{icon}</div>
        {trend && (
          <div className="flex items-center text-emerald-500 text-xs font-bold bg-emerald-50 dark:bg-emerald-500/10 px-2 py-1 rounded-full">
            <MdTrendingUp className="mr-1" /> {trend}
          </div>
        )}
      </div>
      <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{label}</h3>
      <p className="text-2xl font-bold mt-1 dark:text-white">{value}</p>
      {progress && (
        <div className="mt-4 h-1 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
          <div className="h-full bg-[#10b981]" style={{ width: `${progress}%` }}></div>
        </div>
      )}
      {subText && <p className={`text-xs mt-4 ${warning ? "text-amber-500" : "text-slate-400"}`}>{subText}</p>}
    </div>
  );
};

const TableRow = ({ initials, name, item, status, statusColor, date, amount }) => {
  const statusColors = {
    blue: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    amber: "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
    emerald: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  };

  return (
    <tr className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#10b981]/10 text-[#10b981] flex items-center justify-center font-bold text-xs">{initials}</div>
          <span className="font-medium text-sm dark:text-slate-200">{name}</span>
        </div>
      </td>
      <td className="px-6 py-4 text-sm dark:text-slate-300">{item}</td>
      <td className="px-6 py-4">
        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${statusColors[statusColor]}`}>{status}</span>
      </td>
      <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{date}</td>
      <td className="px-6 py-4 font-bold text-sm dark:text-slate-200">{amount}</td>
    </tr>
  );
};

const StaffItem = ({ name, role, score, orders, img }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <img alt={name} className="w-10 h-10 rounded-full object-cover" src={img} />
      <div>
        <h4 className="text-sm font-bold dark:text-white">{name}</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">{role}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-sm font-bold text-[#10b981]">{score}</p>
      <p className="text-[10px] text-slate-400">{orders} Orders</p>
    </div>
  </div>
);

export default ShopHome;