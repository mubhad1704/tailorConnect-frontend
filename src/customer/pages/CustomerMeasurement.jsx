import React, { useState } from "react";
import { FaRulerCombined, FaSave, FaPlus } from "react-icons/fa";
import ThemeToggle from "../../components/ThemeToggle";
import { Link } from "react-router-dom";

function CustomerMeasurement() {
  const [measurement, setMeasurement] = useState({
    label: "Default",
    height: "",
    chest: "",
    waist: "",
    hip: "",
    shoulder: "",
    sleeve: "",
    inseam: "",
    neck: "",
    notes: "",
  });

  const handleChange = (e) => {
    setMeasurement({ ...measurement, [e.target.id]: e.target.value });
  };

  return (
    <div className="w-full flex-1  bg-white dark:bg-slate-900  shadow-sm border border-slate-200 dark:border-slate-700 ">
      {/* Header */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center ">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-[#438379]/10 dark:bg-emerald-500/10 rounded-xl">
            <FaRulerCombined className="text-[#438379] dark:text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white">
              My Measurements
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Save your body measurements and reuse them anytime
            </p>
          </div>
        </div>
        <div className="flex justify-center items-center gap-3">
            <ThemeToggle/>
            <Link to="/customer/measurement/history" className="text-emerald-800 dark:text-slate-200 p-2 px-4 border rounded-full bg-emerald-500/10 border-emerald-200 dark:bg-slate-800 dark:border-slate-700 hover:opacity-80">History</Link>
        </div>
      </div>

      {/* Form */}
      <form className="p-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
        {/* Label */}
        <div className="relative group">
          <input
            type="text"
            id="label"
            value={measurement.label}
            onChange={handleChange}
            className="peer w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-[#438379]/20 focus:border-[#438379] outline-none transition-all dark:text-white placeholder-transparent"
            placeholder="Measurement Label"
          />
          <label className="absolute left-4 -top-2.5 px-1 bg-white dark:bg-slate-800 text-xs font-semibold text-[#438379]">
            Measurement Label (Eg: Casual / Wedding)
          </label>
        </div>

        {/* Measurement Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            ["height", "Height (cm)"],
            ["chest", "Chest (cm)"],
            ["waist", "Waist (cm)"],
            ["hip", "Hip (cm)"],
            ["shoulder", "Shoulder (cm)"],
            ["sleeve", "Sleeve Length (cm)"],
            ["inseam", "Inseam (cm)"],
            ["neck", "Neck (cm)"],
          ].map(([id, label]) => (
            <div key={id} className="relative group">
              <input
                type="number"
                id={id}
                value={measurement[id]}
                onChange={handleChange}
                className="peer w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-[#438379]/20 focus:border-[#438379] outline-none transition-all dark:text-white placeholder-transparent"
                placeholder={label}
              />
              <label className="absolute left-4 -top-2.5 px-1 bg-white dark:bg-slate-900 text-xs font-semibold text-[#438379]">
                {label}
              </label>
            </div>
          ))}
        </div>

        {/* Notes */}
        <div className="relative group">
          <textarea
            id="notes"
            rows="3"
            value={measurement.notes}
            onChange={handleChange}
            className="peer w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-[#438379]/20 focus:border-[#438379] outline-none transition-all dark:text-white placeholder-transparent"
            placeholder="Notes"
          />
          <label className="absolute left-4 -top-2.5 px-1 bg-white dark:bg-slate-800 text-xs font-semibold text-[#438379]">
            Notes (Optional)
          </label>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center pt-4">
          <button
            type="button"
            className="flex items-center gap-2 text-sm font-semibold text-[#438379] dark:text-emerald-400 hover:underline"
          >
            <FaPlus size={12} />
            Add Another Measurement
          </button>

          <button
            type="submit"
            className="bg-[#438379] dark:bg-emerald-600 hover:opacity-90 text-white font-semibold py-3.5 px-10 rounded-xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95 flex items-center gap-2"
          >
            <FaSave size={14} />
            Save Measurements
          </button>
        </div>
      </form>
    </div>
  );
}

export default CustomerMeasurement;
