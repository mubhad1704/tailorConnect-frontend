import React, { useState } from 'react';
import { 
  MdSearch, 
  MdAdd, 
  MdMoreVert, 
  MdSchedule, 
  MdVisibility, 
  MdCollections,
  MdDarkMode,
  MdLightMode,
  MdDashboard,
  MdPerson,
  MdShoppingBag,
  MdStraighten,
  MdPayments,
  MdLogout
} from 'react-icons/md';

const TailorPortfolio = () => {
  const [portfolioItems] = useState([
    {
      id: 1,
      title: "Bridal Blouse",
      category: "Traditional",
      date: "12 Jan 2024",
      views: "2.4k",
      image: "https://images.unsplash.com/photo-1617622141675-d3005b9067c5?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: 2,
      title: "Designer Kurta",
      category: "Men's Wear",
      date: "05 Jan 2024",
      views: "1.8k",
      image: "https://images.unsplash.com/photo-1598209279122-8541213a0387?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: 3,
      title: "Formal Shirt",
      category: "Formal",
      date: "28 Dec 2023",
      views: "940",
      image: "https://images.unsplash.com/photo-1596755094514-f87034a264c6?auto=format&fit=crop&q=80&w=400",
    },
    {
      id: 4,
      title: "Evening Gown",
      category: "Western",
      date: "20 Dec 2023",
      views: "3.1k",
      image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=400",
    }
  ]);

  return (
    <div className="flex min-h-screen bg-[#F9FAFB] dark:bg-[#0F172A] transition-colors duration-300">
      

      {/* Main Content Area */}
      <main className="flex-1  p-6 md:p-8">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">My Portfolio</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Showcase your best craftsmanship to your clients.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative group">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl group-focus-within:text-[#10B981] transition-colors" />
              <input 
                type="text" 
                placeholder="Search projects..." 
                className="pl-10 pr-4 py-2.5 w-full md:w-64 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-[#10B981] focus:border-transparent outline-none transition-all dark:text-white"
              />
            </div>
            <button className="bg-[#10B981] hover:bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center shadow-lg shadow-emerald-500/20 transition-all active:scale-95 whitespace-nowrap">
              <MdAdd className="text-xl mr-2" />
              Add New Work
            </button>
          </div>
        </header>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {portfolioItems.map((item) => (
            <div key={item.id} className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100 dark:border-slate-700 relative">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4">
                  <button className="w-9 h-9 flex items-center justify-center bg-white/90 dark:bg-slate-900/90 rounded-full text-slate-700 dark:text-slate-200 shadow-md hover:bg-white transition-colors">
                    <MdMoreVert className="text-xl" />
                  </button>
                </div>
              </div>
              
              <div className="p-5">
                <span className="text-[10px] uppercase tracking-[0.15em] font-black text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded-lg">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold mt-4 text-slate-900 dark:text-white group-hover:text-[#10B981] transition-colors">
                  {item.title}
                </h3>
                <div className="mt-5 flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
                  <span className="flex items-center gap-1.5">
                    <MdSchedule className="text-base text-slate-400" /> 
                    {item.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MdVisibility className="text-base text-slate-400" /> 
                    {item.views}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Add New Empty State Card */}
          <button className="group border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl aspect-[4/5.2] flex flex-col items-center justify-center hover:border-[#10B981] hover:bg-[#10B981]/5 transition-all text-slate-400 hover:text-[#10B981]">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#10B981] group-hover:text-white transition-all duration-300">
              <MdAdd className="text-3xl" />
            </div>
            <span className="font-bold tracking-tight">Add New Work</span>
          </button>
        </div>
      </main>

      {/* Theme Toggle Button */}
      <button 
        className="fixed bottom-6 right-6 w-14 h-14 bg-white dark:bg-slate-800 rounded-full shadow-2xl flex items-center justify-center border border-slate-200 dark:border-slate-700 z-[100] hover:scale-110 transition-transform active:scale-90"
        onClick={() => document.documentElement.classList.toggle('dark')}
      >
        <MdDarkMode className="text-2xl text-slate-700 block dark:hidden" />
        <MdLightMode className="text-2xl text-yellow-400 hidden dark:block" />
      </button>

    </div>
  );
};

export default TailorPortfolio;