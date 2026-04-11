import React, { useEffect, useState } from "react";
import { FaSearch, FaStar } from "react-icons/fa";
import ThemeToggle from "../../components/ThemeToggle";
import { allTailorsAPI } from "../../services/allAPI";

function BrowseTailors() {
  

  const [tailorDetails, setTailorDetails] = useState([]);

  useEffect(() => {
    const getAllTailors = async () => {
      const result = await allTailorsAPI();
      console.log(result);
      setTailorDetails(result.data);
    };
    getAllTailors();
  }, []);

  console.log(tailorDetails);

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Header Section */}
      <header className="p-8 pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
              Browse Tailors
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

      {/* Main Grid Content */}
      <main className="flex-1 overflow-y-auto p-8 pt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tailorDetails.length>0 ? tailorDetails.map((item)=>(
            <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-gray-500/10 dark:border-slate-700 shadow-sm hover:shadow-md dark:hover:border-emerald-500/30 hover:-translate-y-1 transition-all duration-300">
            <div className="h-48 overflow-hidden bg-slate-100 dark:bg-slate-900">
              <img
                alt=""
                className="w-full h-full object-cover"
                src={tailorDetails.profile? tailorDetails.profile : "https://img.freepik.com/free-photo/tailoring-processs_1098-17986.jpg?semt=ais_user_personalization&w=740&q=80"}
              />
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 leading-tight">
                  {item.username}
                </h3>
                <div className="flex items-center text-amber-500 gap-1">
                  <FaStar className="text-sm" />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    5
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                
                  <span
                    
                    className="px-2 py-0.5 bg-slate-50 dark:bg-emerald-500/10 text-slate-500 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider rounded"
                  >
                    spec
                  </span>
                
              </div>

              <button className="w-full bg-[#438379] dark:bg-emerald-600 hover:bg-[#356a62] dark:hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-lg transition-all shadow-sm">
                View Profile
              </button>
            </div>
          </div>
          )): "no tailors"}
        </div>
      </main>
    </div>
  );
}

export default BrowseTailors;
