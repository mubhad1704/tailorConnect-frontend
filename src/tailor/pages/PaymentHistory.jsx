import React from "react";

function PaymentHistory() {
  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Payment History</h2>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#1F3A60] text-white">
            <tr>
              <th className="p-4">Date</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Mode</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-4">10 Feb 2025</td>
              <td className="p-4">Rahul</td>
              <td className="p-4">₹2,000</td>
              <td className="p-4">UPI</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PaymentHistory;
