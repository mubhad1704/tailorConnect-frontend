import React, { useState } from 'react'

function TailorPayments() {
  const [toggle, setToggle] = useState(true)
  
  return (
    <div>
       <div className="w-full flex justify-center items-center space-x-2 mb-10">
        <button
          onClick={() => setToggle(true)}
          className={`px-4 py-2 rounded ${
            toggle ? "bg-[#1F3A60] text-white" : "border"
          }`}
        >
          Payments
        </button>
        <button
          onClick={() => setToggle(false)}
          className={`px-4 py-2 rounded ${
            toggle ? "border" : "bg-[#1F3A60] text-white"
          }`}
        >
          Add Payments
        </button>
      </div>
     {toggle ? 
      <div>
        <h2 className="text-3xl font-bold mb-6">Payments</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold">Total Earnings</h3>
          <p className="text-3xl font-bold mt-2">₹32,000</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold">Pending Amount</h3>
          <p className="text-3xl font-bold mt-2 text-red-600">₹4,500</p>
        </div>
      </div>

      <div className="bg-white mt-6 p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">Recent Payments</h3>

        <ul className="space-y-3">
          <li className="flex justify-between">
            <span>Aisha – Blouse</span>
            <span className="text-green-600">₹1,200</span>
          </li>
          <li className="flex justify-between">
            <span>Rahul – Shirt</span>
            <span className="text-green-600">₹800</span>
          </li>
        </ul>
      </div>
      </div>
    :  <div className="p-6 max-w-3xl">
      <h2 className="text-3xl font-bold mb-6">Add Payment</h2>

      <div className="bg-white p-8 rounded-xl shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <input className="border p-2 rounded" placeholder="Customer Name" />
          <input className="border p-2 rounded" placeholder="Order Type" />
          <input className="border p-2 rounded" placeholder="Total Amount" />
          <input className="border p-2 rounded" placeholder="Advance Paid" />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-medium">Payment Mode</label>
          <select className="border p-2 rounded w-full">
            <option>Cash</option>
            <option>UPI</option>
            <option>Bank Transfer</option>
          </select>
        </div>

        <div className="flex gap-4">
          <button className="bg-[#1F3A60] text-white px-6 py-2 rounded">
            Save Payment
          </button>
          <button className="border px-6 py-2 rounded">
            Cancel
          </button>
        </div>
      </div>
    </div>
  }
  </div>
  )
}

export default TailorPayments
