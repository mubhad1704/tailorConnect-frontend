import React, { useState } from "react";
import { 
  MdDarkMode, 
  MdCameraAlt, 
  MdEdit, 
  MdWorkspacePremium, 
  MdLocationOn, 
  MdTaskAlt, 
  MdStar, 
  MdTimeline 
} from "react-icons/md";
import ThemeToggle from "../../components/ThemeToggle";

const TailorProfile = () => {
  const [profile, setProfile] = useState({
    fullName: "Rahim Tailor",
    email: "rahim.connect@email.com",
    phone: "+91 98765 43210",
    location: "Kozhikode, Kerala",
    skills: "Expert in Bespoke Suits, Traditional Kerala Saree stitching, Bridal Blouses with intricate Maggam work, and Formal Menswear alterations."
  });

  return (
    <div className="flex-1 p-6 md:p-10 min-h-screen bg-[#f1f5f9] dark:bg-[#0f172a] transition-colors duration-300">
      
      {/* Header */}
      <header className="mb-10 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-display text-slate-800 dark:text-white">
            My Profile
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Manage your professional information and portfolio.
          </p>
        </div>
        <div className="flex items-center gap-4">
         <ThemeToggle/>
          <div className="h-10 w-10 rounded-full bg-[#10b981] flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-500/20">
            RT
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto">
        {/* Main Profile Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-700 overflow-hidden">
          <div className="p-8">
            
            {/* Profile Avatar & Intro */}
            <div className="flex flex-col md:flex-row items-center gap-8 mb-10 pb-10 border-b border-slate-100 dark:border-slate-700">
              <div className="relative group">
                <div className="w-28 h-28 rounded-full bg-slate-100 dark:bg-slate-700 border-4 border-white dark:border-slate-800 shadow-inner flex items-center justify-center overflow-hidden">
                  <img 
                    alt="Profile" 
                    className="w-full h-full object-cover" 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rahim" 
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                    <MdCameraAlt className="text-white text-2xl" />
                  </div>
                </div>
                <button className="absolute bottom-1 right-1 bg-[#10b981] text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
                  <MdEdit size={14} />
                </button>
              </div>

              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white font-display">
                  {profile.fullName}
                </h3>
                <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 mt-2">
                  <span className="flex items-center text-sm text-slate-500 dark:text-slate-400 font-medium">
                    <MdWorkspacePremium className="text-[#10b981] text-lg mr-1" />
                    Freelance Tailor
                  </span>
                  <span className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                    <MdLocationOn className="text-slate-400 text-lg mr-1" />
                    {profile.location}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
                  <span className="px-3 py-1 bg-emerald-500/10 text-[#10b981] text-[10px] font-bold rounded-full uppercase tracking-wider">
                    Premium Member
                  </span>
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-full uppercase tracking-wider">
                    4.9 ★ Rating
                  </span>
                </div>
              </div>
            </div>

            {/* Profile Form */}
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Full Name</label>
                  <input 
                    className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500/20 focus:border-[#10b981] transition-all dark:text-white outline-none" 
                    type="text" 
                    value={profile.fullName}
                    onChange={(e) => setProfile({...profile, fullName: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
                  <input 
                    className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500/20 focus:border-[#10b981] transition-all dark:text-white outline-none" 
                    type="email" 
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Phone Number</label>
                  <input 
                    className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500/20 focus:border-[#10b981] transition-all dark:text-white outline-none" 
                    type="tel" 
                    value={profile.phone}
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Location</label>
                  <input 
                    className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500/20 focus:border-[#10b981] transition-all dark:text-white outline-none" 
                    type="text" 
                    value={profile.location}
                    onChange={(e) => setProfile({...profile, location: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Skills / Specialization</label>
                <textarea 
                  className="w-full px-4 py-3 rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-900 focus:ring-2 focus:ring-emerald-500/20 focus:border-[#10b981] transition-all dark:text-white outline-none resize-none" 
                  rows="4"
                  value={profile.skills}
                  onChange={(e) => setProfile({...profile, skills: e.target.value})}
                />
              </div>

              <div className="pt-6 flex flex-col md:flex-row items-center justify-end gap-4">
                
                <div className="flex gap-4 w-full md:w-auto">
                  <button className="flex-1 md:flex-none px-6 py-3 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-all">
                    Cancel
                  </button>
                  <button className="flex-1 md:flex-none bg-[#0f172a] dark:bg-[#10b981] text-white px-8 py-3 rounded-xl font-bold hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-navy-dark/10 dark:shadow-emerald-500/20 cursor-pointer">
                    Save Profile
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
          {[
            { label: "Completed Orders", value: "124", icon: <MdTaskAlt />, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
            { label: "Customer Reviews", value: "86", icon: <MdStar />, color: "text-blue-500", bg: "bg-blue-50 dark:bg-blue-500/10" },
            { label: "Response Rate", value: "98%", icon: <MdTimeline />, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-500/10" }
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4 transition-transform hover:scale-[1.02]">
              <div className={`p-3 ${stat.bg} rounded-xl ${stat.color} text-2xl`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                  {stat.label}
                </p>
                <h4 className="text-2xl font-black dark:text-white font-display">
                  {stat.value}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TailorProfile;