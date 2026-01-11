import React from "react";

function BrowseTailors() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Browse Tailors</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {[1, 2, 3].map((t) => (
          <div key={t} className="bg-white p-5 rounded shadow">
            <div className="h-32 bg-gray-200 rounded mb-3"></div>
            <h3 className="font-semibold">Rahim Tailor</h3>
            <p className="text-sm text-gray-500">Blouse • Shirts • Alterations</p>
            <button className="mt-3 w-full bg-[#1F3A60] text-white py-1 rounded">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrowseTailors;
