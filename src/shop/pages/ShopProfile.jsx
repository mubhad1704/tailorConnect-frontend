function ShopProfile() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Shop Profile</h2>

      <div className="bg-white p-6 rounded-xl shadow-md max-w-3xl">
        <input className="border p-2 rounded w-full mb-3" placeholder="Shop Name" />
        <input className="border p-2 rounded w-full mb-3" placeholder="Owner Name" />
        <input className="border p-2 rounded w-full mb-3" placeholder="Phone" />
        <input className="border p-2 rounded w-full mb-3" placeholder="Location" />

        <textarea
          className="border p-2 rounded w-full"
          placeholder="About your shop"
        />

        <button className="mt-4 bg-[#1F3A60] text-white px-6 py-2 rounded">
          Save
        </button>
      </div>
    </div>
  );
}

export default ShopProfile;
