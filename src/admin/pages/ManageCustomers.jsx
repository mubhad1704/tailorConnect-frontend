function ManageCustomers() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Customers</h2>

      <div className="bg-white p-4 rounded shadow">
        <p>Name: Ameen</p>
        <p>Email: ameen@gmail.com</p>
        <button className="text-red-500 mt-2">Disable Account</button>
      </div>
    </div>
  );
}

export default ManageCustomers;
