import React from "react";

function BrowseShops() {
  const shops = [
    {
      id: 1,
      name: "Royal Tailors",
      location: "Kozhikode",
      skills: "Men & Women Wear, Bridal",
      tailors: 5,
    },
    {
      id: 2,
      name: "Classic Stitch",
      location: "Calicut",
      skills: "Formal Wear, Alterations",
      tailors: 3,
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Browse Tailoring Shops</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {shops.map((shop) => (
          <div
            key={shop.id}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <h2 className="text-xl font-semibold">{shop.name}</h2>
            <p className="text-gray-600">{shop.location}</p>

            <p className="mt-2 text-sm">
              <strong>Specialization:</strong> {shop.skills}
            </p>
            <p className="text-sm">
              <strong>Tailors:</strong> {shop.tailors}
            </p>

            <button className="mt-4 bg-[#1F3A60] text-white px-4 py-2 rounded">
              View Shop
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrowseShops;
