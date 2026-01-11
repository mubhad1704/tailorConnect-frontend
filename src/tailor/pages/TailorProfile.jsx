import React from "react";
import TailorSideBar from "../components/TailorSideBar";

function TailorProfile() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      

      {/* Main Content */}
      <div className="flex-1 p-10">
        <h2 className="text-3xl font-bold mb-6">My Profile</h2>

        <div className="bg-white rounded-xl shadow-md p-8 max-w-3xl">
          {/* Profile Image */}
          <div className="flex items-center space-x-6 mb-6">
            <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-gray-600">
              Photo
            </div>

            <div>
              <h3 className="text-xl font-semibold">Rahim Tailor</h3>
              <p className="text-gray-600">Freelance Tailor</p>
              <p className="text-sm text-gray-500">Kozhikode, Kerala</p>
            </div>
          </div>

          {/* Profile Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="border p-2 rounded" placeholder="Full Name" />
            <input className="border p-2 rounded" placeholder="Email" />
            <input className="border p-2 rounded" placeholder="Phone Number" />
            <input className="border p-2 rounded" placeholder="Location" />
          </div>

          {/* Skills */}
          <div className="mt-6">
            <label className="block font-medium mb-2">
              Skills / Specialization
            </label>
            <textarea
              className="border w-full p-2 rounded"
              placeholder="Shirts, Blouses, Bridal wear, Alterations..."
            />
          </div>

          {/* Save Button */}
          <button className="mt-6 bg-[#1F3A60] text-white px-6 py-2 rounded hover:bg-[#162C4A]">
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default TailorProfile;
