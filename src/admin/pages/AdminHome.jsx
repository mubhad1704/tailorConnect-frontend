import React from "react";
import { 
  FaTachometerAlt, FaUsers, FaChartBar, FaStore, 
  FaCog, FaSignOutAlt, FaBell, FaUserCircle, 
  FaArrowUp, FaArrowDown, FaCheckCircle, 
  FaUserPlus, FaExclamationTriangle, FaEllipsisH,
  FaShoppingBag
} from "react-icons/fa";
import ThemeToggle from "../../components/ThemeToggle";

function AdminHome() {
  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      
   
      {/* --- Main Content --- */}
      <main className="flex-1 p-8">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Admin Dashboard</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, Alex.</p>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle/>
            <button className="p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50">
              <FaBell />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
              <div className="text-right">
                <p className="text-sm font-semibold">Alex Rivera</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Super Admin</p>
              </div>
              <FaUserCircle className="text-4xl text-slate-300 dark:text-slate-700" />
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard title="Total Tailors" value="24" trend="+5.2%" up icon={<FaUsers />} color="text-blue-600" bg="bg-blue-50 dark:bg-blue-900/20" />
          <StatCard title="Total Shops" value="8" trend="+2%" up icon={<FaStore />} color="text-purple-600" bg="bg-purple-50 dark:bg-purple-900/20" />
          <StatCard title="Customers" value="120" trend="+12.5%" up icon={<FaUsers />} color="text-orange-600" bg="bg-orange-50 dark:bg-orange-900/20" />
          <StatCard title="Active Orders" value="36" trend="-3%" icon={<FaShoppingBag />} color="text-emerald-600" bg="bg-emerald-50 dark:bg-emerald-900/20" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Placeholder */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Growth Overview</h3>
              <select className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-1.5 px-3 text-sm">
                <option>Last 6 Months</option>
              </select>
            </div>
            <div className="h-64 flex items-end justify-between gap-3 px-2">
              {[40, 60, 45, 90, 65, 80].map((h, i) => (
                <div key={i} className="w-full bg-[#114232]/20 dark:bg-emerald-500/10 rounded-t-lg hover:bg-[#114232] dark:hover:bg-emerald-500 transition-all cursor-pointer" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold">Recent Activity</h3>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              <ActivityItem icon={<FaCheckCircle className="text-emerald-500" />} title="Order Completed" sub="Shop #84 finished #2104" time="2m ago" />
              <ActivityItem icon={<FaUserPlus className="text-blue-500" />} title="New Tailor" sub="Marco Polo joined" time="45m ago" />
              <ActivityItem icon={<FaExclamationTriangle className="text-amber-500" />} title="Support Ticket" sub="Size issue on #102" time="3h ago" />
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="mt-8 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h3 className="font-bold">Active Shops</h3>
            <button className="text-sm font-semibold text-[#114232] dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-4 py-2 rounded-lg hover:bg-[#114232] hover:text-white transition-all">View All</button>
          </div>
          <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-400 text-[11px] uppercase tracking-wider font-bold">
              <tr>
                <th className="px-6 py-4">Shop Name</th>
                <th className="px-6 py-4">Owner</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Revenue</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <TableRow name="Golden Needle" owner="Sarah Jenkins" status="Active" revenue="$12,450" />
              <TableRow name="Urban Stitch" owner="Michael Chen" status="Active" revenue="$8,120" />
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
}

// --- Helper Components ---

const NavItem = ({ icon, label, active }) => (
  <button className={`flex items-center gap-3 px-4 py-3 w-full rounded-lg transition-all ${active ? 'bg-white/10 text-white font-medium shadow-inner' : 'text-emerald-100/60 hover:bg-white/5 hover:text-white'}`}>
    {icon} {label}
  </button>
);

const StatCard = ({ title, value, trend, icon, color, bg, up }) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2.5 rounded-lg ${bg} ${color}`}>{icon}</div>
      <span className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${up ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30' : 'text-rose-600 bg-rose-50 dark:bg-rose-900/30'}`}>
        {trend} {up ? <FaArrowUp className="ml-1 text-[10px]" /> : <FaArrowDown className="ml-1 text-[10px]" />}
      </span>
    </div>
    <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</h3>
    <p className="text-3xl font-bold mt-1 dark:text-white">{value}</p>
  </div>
);

const ActivityItem = ({ icon, title, sub, time }) => (
  <div className="p-4 flex gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
    <div className="text-xl mt-1">{icon}</div>
    <div className="flex-1">
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">{sub}</p>
    </div>
    <span className="text-[10px] text-slate-400 font-medium">{time}</span>
  </div>
);

const TableRow = ({ name, owner, status, revenue }) => (
  <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
    <td className="px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-emerald-100 dark:bg-emerald-900/30 text-[#114232] dark:text-emerald-400 flex items-center justify-center font-bold text-xs">{name[0]}</div>
        <span className="text-sm font-medium">{name}</span>
      </div>
    </td>
    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{owner}</td>
    <td className="px-6 py-4">
      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400">
        {status}
      </span>
    </td>
    <td className="px-6 py-4 text-sm font-bold">{revenue}</td>
    <td className="px-6 py-4 text-right">
      <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
        <FaEllipsisH />
      </button>
    </td>
  </tr>
);

export default AdminHome;