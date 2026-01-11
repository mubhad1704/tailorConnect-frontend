import React from 'react'

function TailorPortfolio() {
  return (
     <div>
      <h2 className="text-3xl font-bold mb-6">My Portfolio</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-xl shadow">
          <div className="h-40 bg-gray-200 rounded mb-3 flex items-center justify-center">
            Image
          </div>
          <p className="font-medium">Bridal Blouse</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <div className="h-40 bg-gray-200 rounded mb-3 flex items-center justify-center">
            Image
          </div>
          <p className="font-medium">Designer Kurta</p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <div className="h-40 bg-gray-200 rounded mb-3 flex items-center justify-center">
            Image
          </div>
          <p className="font-medium">Formal Shirt</p>
        </div>
      </div>

      <button className="mt-6 bg-[#1F3A60] text-white px-6 py-2 rounded hover:bg-[#162C4A]">
        Add New Work
      </button>
    </div>
  )
}

export default TailorPortfolio
