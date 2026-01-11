import React from "react";

function CustomerProfile() {
  return (
    <div className="max-w-2xl bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">My Profile</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <input className="border p-2 rounded" placeholder="Full Name" />
        <input className="border p-2 rounded" placeholder="Email" />
        <input className="border p-2 rounded" placeholder="Phone" />
        <input className="border p-2 rounded" placeholder="Location" />
      </div>

      <button className="mt-6 bg-[#1F3A60] text-white px-6 py-2 rounded">
        Save Profile
      </button>
    </div>
  );
}

export default CustomerProfile;
