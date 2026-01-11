import React from 'react'

function TailorHome() {
  return (
    <div>
       <h1 className="text-3xl font-bold mb-4">Welcome, Tailor</h1>
      <p className="text-gray-600 mb-6">
        Manage your orders, payments, and portfolio from here.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-xl font-semibold">Total Orders</h3>
          <p className="text-3xl font-bold mt-2">12</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-xl font-semibold">Pending Payments</h3>
          <p className="text-3xl font-bold mt-2">₹4,500</p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-xl font-semibold">Completed Orders</h3>
          <p className="text-3xl font-bold mt-2">28</p>
        </div>
      </div>
    </div>
  )
}

export default TailorHome
