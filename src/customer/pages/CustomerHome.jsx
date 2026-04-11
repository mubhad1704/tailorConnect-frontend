import React from "react";
import { 
  FaCut, 
  FaBell, 
  FaTshirt, 
  FaCheckCircle, 
  FaShoppingBag, 
  FaHistory, 
  FaHeart, 
  FaStar,
  FaChevronRight 
} from "react-icons/fa";
import { MdOutlineCheckroom } from "react-icons/md";
import ThemeToggle from "../../components/ThemeToggle";
import { Link } from "react-router-dom";


const CustomerHome = () => {
  // Mock data for the dashboard
  const activeOrders = [
    {
      id: "TC-9284",
      title: "Custom Linen Blazer",
      tailor: "Alex Rivera",
      status: "Stitching",
      progress: 66,
      icon: <FaTshirt className="text-[#438379]" />,
      bg: "bg-emerald-50 dark:bg-emerald-900/20",
    },
    {
      id: "TC-9280",
      title: "Evening Gown Alteration",
      tailor: "Elite Stitch Studio",
      status: "Measuring",
      progress: 25,
      icon: <MdOutlineCheckroom className="text-blue-500 text-xl" />,
      bg: "bg-blue-50 dark:bg-blue-900/20",
    }
  ];

  return (
    <div className="flex-1 min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <main className="p-8">
        
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Welcome back, Sarah!
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Ready to create something unique today?
            </p>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            {/* <button className="p-2.5 rounded-full bg-white dark:bg-slate-800 text-slate-400 hover:text-[#438379] shadow-sm transition-colors relative">
              <FaBell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-800"></span>
            </button> */}
            <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden ring-2 ring-white dark:ring-slate-800">
              <img alt="Avatar" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-12 gap-8">
          {/* Main Content Area */}
          <div className="col-span-12 xl:col-span-8 space-y-8">
            
            {/* Action Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] flex flex-col justify-end p-8 bg-slate-900 cursor-pointer">
                <img 
                  alt="Freelance" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" 
                  src="https://img.freepik.com/free-photo/woman-tailor-working-sewing-factory_1303-15841.jpg?semt=ais_user_personalization&w=740&q=80"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-2">Find Freelance Tailors</h3>
                  <p className="text-slate-300 mb-6 text-sm">Direct, personal service for custom projects.</p>
                  <Link to='/customer/tailor' className="bg-[#438379] hover:bg-[#356a62] text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg shadow-emerald-900/40">
                    Browse Freelancers
                  </Link>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] flex flex-col justify-end p-8 bg-slate-900 cursor-pointer">
                <img 
                  alt="Studios" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" 
                  src="https://images.unsplash.com/photo-1558603668-6570496b66f8?q=80&w=800"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-2">Explore Tailoring Shops</h3>
                  <p className="text-slate-300 mb-6 text-sm">Professional studios with specialized equipment.</p>
                  <Link to='/customer/shops' className="bg-white hover:bg-slate-100 text-slate-900 px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg">
                    Discover Studios
                  </Link>
                </div>
              </div>
            </div>

            {/* Recent Activity Section */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                Recent Activity
                <span className="px-2.5 py-0.5 text-[10px] bg-emerald-500/10 text-[#438379] rounded-full uppercase tracking-widest font-bold">
                  {activeOrders.length} Active
                </span>
              </h3>
              <div className="space-y-4">
                {activeOrders.map((order) => (
                  <div key={order.id} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg ${order.bg} flex items-center justify-center`}>
                          {order.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 dark:text-white">{order.title}</h4>
                          <p className="text-xs text-slate-500 font-medium">Order #{order.id} • {order.tailor}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-[#438379]">{order.status}</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-[#438379] h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${order.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between mt-3 text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                      <span className={order.progress >= 25 ? "text-[#438379]" : ""}>Measured</span>
                      <span className={order.progress >= 50 ? "text-[#438379]" : ""}>Stitching</span>
                      <span className={order.progress >= 75 ? "text-[#438379]" : ""}>Fitting</span>
                      <span className={order.progress === 100 ? "text-[#438379]" : ""}>Ready</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar Area */}
          <div className="col-span-12 xl:col-span-4 space-y-8">
            
            {/* Quick Stats */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm">
              <h3 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Quick Stats</h3>
              <div className="space-y-6">
                {[
                  { label: "Active Orders", value: "03", icon: <FaShoppingBag />, color: "text-[#438379]", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
                  { label: "Past Orders", value: "12", icon: <FaHistory />, color: "text-slate-500", bg: "bg-slate-100 dark:bg-slate-700" },
                  { label: "Saved Tailors", value: "08", icon: <FaHeart />, color: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-900/20" },
                ].map((stat, idx) => (
                  <div key={idx} className="flex items-center justify-between group cursor-default">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full ${stat.bg} flex items-center justify-center ${stat.color}`}>
                        {stat.icon}
                      </div>
                      <span className="font-semibold text-slate-600 dark:text-slate-400">{stat.label}</span>
                    </div>
                    <span className="text-xl font-black text-slate-900 dark:text-white">{stat.value}</span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 rounded-xl border-2 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all">
                View Full Report
              </button>
            </div>

            {/* Promo Card */}
            <div className="bg-[#438379] rounded-2xl p-8 text-white relative overflow-hidden shadow-xl shadow-emerald-900/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="relative z-10">
                <h4 className="text-lg font-bold mb-2">Style Consultation</h4>
                <p className="text-emerald-50 text-sm mb-6 leading-relaxed opacity-90">
                  Book a virtual session with a professional designer to plan your next outfit.
                </p>
                <button className="bg-white text-[#438379] px-6 py-2.5 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg transition-transform active:scale-95">
                  Book Now
                </button>
              </div>
            </div>

            {/* Featured Tailors */}
            <div>
              <div className="flex justify-between items-center mb-4 px-1">
                <h3 className="text-[11px] font-black uppercase tracking-widest text-slate-400">Featured Tailors</h3>
                <button className="text-xs text-[#438379] font-bold hover:underline">View All</button>
              </div>
              <div className="space-y-3">
                {[
                  { name: "Marco Rossi", specialty: "Italian Suiting", rating: "4.9", img: "12" },
                  { name: "Elena Vera", specialty: "Bridal Specialist", rating: "5.0", img: "13" }
                ].map((tailor, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 bg-white dark:bg-slate-800 border border-transparent dark:border-slate-700/50 hover:border-emerald-500/30 rounded-xl transition-all cursor-pointer group shadow-sm">
                    <img alt={tailor.name} className="w-12 h-12 rounded-lg object-cover" src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${tailor.name}`} />
                    <div>
                      <h5 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#438379] transition-colors">{tailor.name}</h5>
                      <p className="text-xs text-slate-500 italic">{tailor.specialty}</p>
                    </div>
                    <div className="ml-auto flex items-center text-xs text-amber-500 font-black">
                      <FaStar className="mr-1" /> {tailor.rating}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomerHome;