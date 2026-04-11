import React from "react";
import {
  MdNotifications,
  MdPhotoCamera,
  MdEdit,
  MdPhone,
  MdLocationOn,
  MdCheckCircle,
  MdShare,
  MdVerified,
  MdDarkMode,
  MdLightMode,
  MdLink,
} from "react-icons/md";
import ThemeToggle from "../../components/ThemeToggle";

const ShopProfile = () => {
  return (
    <div className="flex min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* --- Main Content --- */}
      <main className=" flex-1 p-8 min-h-screen">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Shop Profile
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Manage your public presence and shop details.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />

            <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
              <MdNotifications className="text-2xl" />
            </button>
            <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden border border-slate-200 dark:border-slate-600">
              <img
                alt="User avatar"
                src="https://i.pravatar.cc/150?u=23"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto">
          {/* Profile Card */}
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            {/* Banner Section */}
            <div className="relative h-48 bg-slate-100 dark:bg-slate-800">
              <img
                alt="Shop banner"
                className="w-full h-full object-cover opacity-60 dark:opacity-40"
                src="https://images.unsplash.com/photo-1558603668-6570496b66f8?auto=format&fit=crop&q=80&w=1000"
              />
              <button className="absolute top-4 right-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 hover:bg-white dark:hover:bg-slate-800 transition-all border border-transparent dark:border-slate-700">
                <MdPhotoCamera className="text-sm" />
                Change Banner
              </button>

              {/* Profile Image */}
              <div className="absolute -bottom-12 left-8">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-900 bg-white dark:bg-slate-800 overflow-hidden shadow-lg">
                    <img
                      alt="Shop logo"
                      className="w-full h-full object-cover"
                      src="https://i.pravatar.cc/150?u=25"
                    />
                  </div>
                  <button className="absolute bottom-1 right-1 bg-[#10b981] text-white p-2 rounded-full shadow-lg hover:scale-105 transition-transform">
                    <MdEdit className="text-base" />
                  </button>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="pt-20 px-8 pb-8">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormInput
                    label="Shop Name"
                    defaultValue="The Elegant Stitch"
                  />
                  <FormInput
                    label="Owner Name"
                    defaultValue="Alexander Mitchell"
                  />

                  <div className="relative">
                    <FormInput
                      label="Phone"
                      defaultValue="+1 (555) 123-4567"
                      icon={<MdPhone />}
                    />
                  </div>

                  <div className="relative">
                    <FormInput
                      label="Location"
                      defaultValue="Brooklyn, NY"
                      icon={<MdLocationOn />}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    About your shop
                  </label>
                  <textarea
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#10b981] focus:border-transparent transition-all outline-none resize-none"
                    rows="4"
                    defaultValue="We specialize in bespoke tailoring with over 15 years of experience in creating custom suits and wedding attire."
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    className="px-6 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-2.5 bg-[#10b981] text-white text-sm font-semibold rounded-lg shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all flex items-center gap-2"
                  >
                    <MdCheckCircle className="text-lg" />
                    Save Profile
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Secondary Cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <MdShare className="text-[#10b981]" />
                Social Connections
              </h3>
              <div className="space-y-3">
                <SocialItem platform="Instagram" connected />
                <SocialItem platform="Facebook" />
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <MdVerified className="text-[#10b981]" />
                Verification Status
              </h3>
              <div className="flex flex-col items-center justify-center py-4">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-[#10b981] rounded-full flex items-center justify-center mb-3">
                  <MdVerified className="text-2xl" />
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Professional Tailor
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Identity verified on Jan 2024
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      
    </div>
  );
};

// --- Sub-components ---

const SidebarLink = ({ icon, label, active }) => (
  <a
    href="#"
    className={`flex items-center px-4 py-3 rounded-lg transition-colors group ${
      active
        ? "text-[#10b981] bg-slate-800/50"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }`}
  >
    <span className={`mr-3 text-xl ${!active && "group-hover:text-[#10b981]"}`}>
      {icon}
    </span>
    <span className="font-medium">{label}</span>
  </a>
);

const FormInput = ({ label, defaultValue, icon }) => (
  <div>
    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
      {label}
    </label>
    <div className="relative">
      {icon && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
          {icon}
        </span>
      )}
      <input
        className={`${icon ? "pl-10" : "px-4"} w-full py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-[#10b981] focus:border-transparent transition-all outline-none`}
        defaultValue={defaultValue}
        type="text"
      />
    </div>
  </div>
);

const SocialItem = ({ platform, connected }) => (
  <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-transparent dark:border-slate-700/50">
    <div className="flex items-center gap-3">
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center ${connected ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600" : "bg-slate-200 dark:bg-slate-700 text-slate-600"}`}
      >
        <MdLink className="text-sm" />
      </div>
      <span className="text-sm font-medium">{platform}</span>
    </div>
    {connected ? (
      <span className="text-xs text-[#10b981] font-bold">Connected</span>
    ) : (
      <button className="text-xs font-bold text-slate-400 hover:text-[#10b981] transition-colors">
        Connect
      </button>
    )}
  </div>
);

export default ShopProfile;
