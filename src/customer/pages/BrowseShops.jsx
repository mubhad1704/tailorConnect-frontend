import {
  FaSearch,
  FaStar,
  FaMapMarkerAlt,
  FaUsers,
  FaChevronRight,
} from "react-icons/fa";
import ThemeToggle from "../../components/ThemeToggle";
import { useEffect, useState } from "react";
import { allShopsAPI } from "../../services/allAPI";

function BrowseShops() {
  const [shopDetails, setShopDetails] = useState([]);
  
    useEffect(() => {
      const getAllTailors = async () => {
        const result = await allShopsAPI();
        console.log(result);
        setShopDetails(result.data);
      };
      getAllTailors();
    }, []);
  
    console.log(shopDetails);

  

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Sticky Header */}
      <header className="p-8 pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
              Browse Tailoring Shops
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Find the perfect stitch for your style
            </p>
          </div>

          <div className="flex items-center max-w-md w-full gap-3">
            <ThemeToggle />
            <div className="relative flex-1">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500/20 focus:border-[#438379] outline-none transition-all shadow-sm"
                placeholder="Search by name or specialty..."
                type="text"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="p-10 space-y-8">
        {/* Shop Grid */}
        <main className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {shopDetails.length>0? shopDetails.map((item)=>(
            <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all group duration-300">
            <div className="h-48 overflow-hidden relative">
              <img
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src={shopDetails.profile? shopDetails.profile : "https://www.thailand.org/pictures/profile/pimage-17265-321-photo.jpg?Absolute-Designer-Tailor-Ao%20Nang"}
              />
              <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-800 dark:text-white flex items-center shadow-sm">
                <FaStar className="text-amber-400 mr-1" /> 5
              </div>
            </div>

            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                  {item.username}
                </h3>
                <div className="flex items-center text-slate-400 text-sm">
                  <FaMapMarkerAlt className="mr-1" />
                  {item.location.city}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-3 py-1 bg-slate-100 dark:bg-emerald-500/10 text-slate-600 dark:text-emerald-400 rounded-full text-[11px] font-bold uppercase tracking-wider">
                  tag
                </span>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
                  <FaUsers className="text-base" />
                  <span>5 Expert Tailors</span>
                </div>
                <button className="bg-[#438379] hover:bg-[#356a62] dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white px-5 py-2 rounded-xl font-semibold text-sm transition-all flex items-center shadow-sm">
                  View Shop
                  <FaChevronRight className="text-xs ml-2" />
                </button>
              </div>
            </div>
          </div>
          )) :"No shops"}
        </main>
      </div>
    </div>
  );
}

export default BrowseShops;
