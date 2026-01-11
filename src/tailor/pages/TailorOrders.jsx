import React from 'react'

function TailorOrders() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">My Orders</h2>

      <div className="bg-white shadow rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Customer</th>
              <th className="p-3">Item</th>
              <th className="p-3">Status</th>
              <th className="p-3">Delivery</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-3">Aisha</td>
              <td className="p-3">Blouse</td>
              <td className="p-3 text-yellow-600">In Progress</td>
              <td className="p-3">20 Sep</td>
            </tr>

            <tr className="border-t">
              <td className="p-3">Rahul</td>
              <td className="p-3">Shirt</td>
              <td className="p-3 text-green-600">Completed</td>
              <td className="p-3">15 Sep</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TailorOrders
