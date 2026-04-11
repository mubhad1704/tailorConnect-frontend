import { useEffect, useState } from "react";
import { getAllCustomerAPI } from "../../services/allAPI";
import { Link } from "react-router-dom";

function ManageCustomers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const reqHeader = {
          Authorization: `Bearer ${token}`,
        };

        const response = await getAllCustomerAPI(reqHeader);
        setCustomers(response.data);
      } catch (err) {
        console.log("Error:", err);
      }
    };

    fetchCustomers();
  }, []);

  console.log(customers);
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Customers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {customers.map((item) => (
          <div key={item._id} className="bg-white p-4 rounded shadow mb-3">
            <img src={item.profile} alt="" className="rounded-full" />
            <p>Name: {item.username}</p>
            <p>Email: {item.email}</p>
            <Link
              className="text-red-500 mt-2"
              to={`/admin/single-customer/${item._id}`}
            >
              More Info
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageCustomers;
