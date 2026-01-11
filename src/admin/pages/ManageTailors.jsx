function ManageTailors() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Tailors</h2>

      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="border-b">
            <th className="p-2">Name</th>
            <th className="p-2">Location</th>
            <th className="p-2">Status</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b text-center">
            <td className="p-2">Rahim Tailor</td>
            <td className="p-2">Kozhikode</td>
            <td className="p-2 text-green-600">Active</td>
            <td className="p-2">
              <button className="text-red-500">Suspend</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ManageTailors;
