function ManageShops() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Tailoring Shops</h2>

      <ul className="space-y-3">
        <li className="bg-white p-4 rounded shadow flex justify-between">
          <span>Royal Tailors – Kochi</span>
          <button className="text-red-500">Block</button>
        </li>
      </ul>
    </div>
  );
}

export default ManageShops;
