import React from "react";

function CustomerHome() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Welcome!</h1>
      <p className="text-gray-600 mb-6">
        Find skilled tailors and manage your orders easily.
      </p>

     <div className="grid md:grid-cols-2 gap-6">

  <div className="bg-white p-6 rounded shadow">
    <h2 className="text-xl font-semibold">Freelance Tailors</h2>
    <p className="text-gray-600">
      Hire individual tailors for custom and personal stitching.
    </p>
    <button className="mt-4 bg-[#1F3A60] text-white px-4 py-2 rounded">
      Browse Tailors
    </button>
  </div>

  <div className="bg-white p-6 rounded shadow">
    <h2 className="text-xl font-semibold">Tailoring Shops</h2>
    <p className="text-gray-600">
      Find professional tailoring shops with multiple staff.
    </p>
    <button className="mt-4 bg-[#D4A017] text-white px-4 py-2 rounded">
      Browse Shops
    </button>
  </div>

</div>
    </div>
  );
}

export default CustomerHome;
