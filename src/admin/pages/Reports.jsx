import React, { useState } from 'react';
import { 
  MdDashboard, 
  MdPeople, 
  MdAssessment, 
  MdLogout, 
  MdCalendarToday, 
  MdDownload, 
  MdDarkMode, 
  MdLightMode, 
  MdTrendingUp, 
  MdTrendingDown 
} from 'react-icons/md';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import ThemeToggle from '../../components/ThemeToggle';

const ReportsDashboard = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Sample data for the Revenue Chart
  const revenueData = [
    { name: 'Week 1', total: 4000 },
    { name: 'Week 2', total: 3200 },
    { name: 'Week 3', total: 5100 },
    { name: 'Week 4', total: 4800 },
    { name: 'Week 5', total: 7200 },
    { name: 'Week 6', total: 6800 },
    { name: 'Week 7', total: 9500 },
  ];

  const tailors = [
    { name: "Sarah Jenkins", orders: 142, progress: "92%" },
    { name: "Marcus Wright", orders: 128, progress: "82%" },
    { name: "Elena Rodriguez", orders: 95, progress: "65%" },
    { name: "James Smith", orders: 78, progress: "55%" },
  ];

  return (
    <div className={`${isDarkMode ? 'dark' : ''}`}>
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
        
       

        {/* Main Content */}
        <main className="flex-1 p-8">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Platform Reports</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-1">Real-time performance analytics for TailorConnect</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <MdCalendarToday className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  className="pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-emerald-500 outline-none w-64 cursor-pointer" 
                  readOnly 
                  type="text" 
                  value="Oct 1, 2023 - Oct 31, 2023"
                />
              </div>
              <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm shadow-emerald-500/20">
                <MdDownload className="text-lg" /> Export PDF
              </button>
              <ThemeToggle/>
            </div>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Revenue Chart */}
            <div className="lg:col-span-3 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/50">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold">Total Revenue</h3>
                  <p className="text-2xl font-bold text-emerald-500 mt-1">$128,430.00 
                    <span className="text-xs font-normal text-emerald-500 bg-emerald-100 dark:bg-emerald-500/10 px-2 py-0.5 rounded ml-2">+12.5%</span>
                  </p>
                </div>
                <div className="flex gap-2 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg">
                  <button className="px-3 py-1 text-xs font-medium rounded-md text-slate-600 dark:text-slate-300">Week</button>
                  <button className="px-3 py-1 text-xs font-medium rounded-md bg-emerald-500 text-white shadow-sm">Month</button>
                  <button className="px-3 py-1 text-xs font-medium rounded-md text-slate-600 dark:text-slate-300">Year</button>
                </div>
              </div>
              
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#334155" : "#e2e8f0"} />
                    <XAxis dataKey="name" hide />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ backgroundColor: isDarkMode ? '#1e293b' : '#fff', borderRadius: '12px', border: 'none' }}
                      itemStyle={{ color: '#10b981' }}
                    />
                    <Area type="monotone" dataKey="total" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Active Tailors */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/50">
              <h3 className="text-lg font-semibold mb-6">Most Active Tailors</h3>
              <div className="space-y-4">
                {tailors.map((tailor, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">{tailor.name}</span>
                      <span className="font-semibold">{tailor.orders} Orders</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: tailor.progress }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Performing Shops */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/50">
              <h3 className="text-lg font-semibold mb-6">Top Performing Shops</h3>
              <div className="space-y-6">
                <ShopRow initial="PT" name="Premium Threads" loc="London, UK" val="$14.2k" growth="8%" up />
                <ShopRow initial="TC" name="The Custom Fit" loc="New York, US" val="$11.8k" growth="12%" up />
                <ShopRow initial="SS" name="Silk & Stitch" loc="Milan, Italy" val="$9.4k" growth="3%" up={false} />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/50">
              <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <StatCard label="New Users" value="+1.2k" />
                <StatCard label="Avg. Order" value="$125" />
                <StatCard label="Conversion" value="4.2%" />
                <StatCard label="Satisfaction" value="4.9/5" />
              </div>
            </div>

            {/* Monthly Growth Table */}
            <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/50 overflow-hidden">
              <div className="p-6 border-b border-slate-200 dark:border-slate-700/50">
                <h3 className="text-lg font-semibold">Monthly Growth Breakdown</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">
                      <th className="px-6 py-4">Month</th>
                      <th className="px-6 py-4">Gross Revenue</th>
                      <th className="px-6 py-4">Transactions</th>
                      <th className="px-6 py-4">New Tailors</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700/50">
                    <TableRow month="October 2023" rev="$128,430" trans="1,842" tailors="56" status="Up 12.5%" positive />
                    <TableRow month="September 2023" rev="$114,200" trans="1,620" tailors="42" status="Up 8.2%" positive />
                    <TableRow month="August 2023" rev="$105,500" trans="1,480" tailors="38" status="Down 2.1%" positive={false} />
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

// Sub-components for cleaner code
const NavItem = ({ icon, label, active = false }) => (
  <a className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${active ? 'bg-emerald-500/10 text-emerald-500 border-r-4 border-emerald-500' : 'text-slate-400 hover:text-white hover:bg-white/5'}`} href="#">
    <span className="text-xl">{icon}</span>
    <span className="font-medium">{label}</span>
  </a>
);

const ShopRow = ({ initial, name, loc, val, growth, up }) => (
  <div className="flex items-center gap-4">
    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${initial === 'PT' ? 'bg-indigo-100 text-indigo-600' : initial === 'TC' ? 'bg-amber-100 text-amber-600' : 'bg-rose-100 text-rose-600'}`}>
      {initial}
    </div>
    <div className="flex-1">
      <h4 className="text-sm font-semibold">{name}</h4>
      <p className="text-xs text-slate-500">{loc}</p>
    </div>
    <div className="text-right">
      <span className="text-sm font-bold">{val}</span>
      <div className={`flex text-[10px] items-center justify-end ${up ? 'text-emerald-500' : 'text-rose-500'}`}>
        {up ? <MdTrendingUp /> : <MdTrendingDown />}
        <span>{growth}</span>
      </div>
    </div>
  </div>
);

const StatCard = ({ label, value }) => (
  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700/50">
    <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">{label}</p>
    <p className="text-xl font-bold">{value}</p>
  </div>
);

const TableRow = ({ month, rev, trans, tailors, status, positive }) => (
  <tr className="text-sm hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
    <td className="px-6 py-4 font-medium">{month}</td>
    <td className="px-6 py-4 font-semibold">{rev}</td>
    <td className="px-6 py-4">{trans}</td>
    <td className="px-6 py-4">{tailors}</td>
    <td className="px-6 py-4">
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${positive ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-rose-100 text-rose-800 dark:bg-rose-500/10 dark:text-rose-400'}`}>
        {status}
      </span>
    </td>
  </tr>
);

export default ReportsDashboard;