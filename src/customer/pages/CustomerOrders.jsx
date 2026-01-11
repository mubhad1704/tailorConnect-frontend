import React from "react";

function CustomerOrders() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Orders</h2>

      <div className="bg-white rounded shadow p-4">
        <p className="text-gray-600">
          You have no active orders yet.
        </p>
      </div>
    </div>
  );
}

export default CustomerOrders;
