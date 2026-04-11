import React from "react";
import {
  FaEdit,
  FaTrashAlt,
  FaChevronRight,
  FaHistory,
  FaCalendarAlt,
} from "react-icons/fa";

const MeasurementHistory = () => {
  // Mock data for saved measurement profiles
  const savedMeasurements = [
    {
      id: 1,
      label: "Wedding Formal",
      date: "Oct 24, 2025",
      stats: { chest: "102", waist: "88", shoulder: "46" },
    },
    {
      id: 2,
      label: "Casual Slim Fit",
      date: "Aug 12, 2025",
      stats: { chest: "98", waist: "84", shoulder: "44" },
    },
  ];

  return (
    <div className="flex bg-white dark:bg-slate-900 justify-center items-start min-h-screen">
    
      <div className="w-full max-w-4xl bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden mt-8">
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-xl text-slate-500 dark:text-slate-400">
              <FaHistory size={18} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                Saved Profiles
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Your previous measurement records
              </p>
            </div>
          </div>
          <span className="px-3 py-1 bg-emerald-500/10 text-[#438379] dark:text-emerald-400 text-xs font-bold rounded-full">
            {savedMeasurements.length} Profiles
          </span>
        </div>

        {/* List */}
        <div className="divide-y divide-slate-100 dark:divide-slate-700">
          {savedMeasurements.map((profile) => (
            <div
              key={profile.id}
              className="p-6 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <h4 className="font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  {profile.label}
                  <FaChevronRight className="text-[10px] text-slate-300" />
                </h4>
                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1 font-medium">
                    <FaCalendarAlt size={12} className="text-slate-400" />{" "}
                    {profile.date}
                  </span>
                  <span className="flex gap-3">
                    <span>
                      Chest: <b>{profile.stats.chest}cm</b>
                    </span>
                    <span>
                      Waist: <b>{profile.stats.waist}cm</b>
                    </span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="flex-1 md:flex-none px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-bold rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-all flex items-center justify-center gap-2">
                  <FaEdit size={12} /> Edit
                </button>
                <button className="p-2.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg transition-all">
                  <FaTrashAlt size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="p-4 bg-slate-50 dark:bg-slate-900/50 text-center">
          <p className="text-[11px] text-slate-400 font-medium uppercase tracking-widest">
            Tip: Accurate measurements reduce the need for multiple fittings
          </p>
        </div>
      </div>
    </div>
  );
};

export default MeasurementHistory;
