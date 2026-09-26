import React from "react";
import { useEffect, useState } from "react";
import { allUserAPI } from "../../services/allAPI";
import { Link } from "react-router-dom";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FaFilter, FaRegClock } from "react-icons/fa";
import UserHeaderPanel from "../components/UserHeaderPanel";

function AllUsers() {
  const [users, setUsers] = useState([]);
  const [tempUsers, setTempUsers] = useState([]);
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const reqHeader = { Authorization: `Bearer ${token}` };
        const response = await allUserAPI(reqHeader);
        setUsers(response.data);
        setTempUsers(response.data);
      } catch (err) {
        console.log("Error:", err);
      }
    };
    fetchUsers();
  }, []);

  const handleFilter = (value) => {
    if (value === "all") {
      setUsers(tempUsers);
    } else {
      setUsers(tempUsers.filter((item) => item.role.toLowerCase().trim() === value.toLowerCase().trim()));
    }
  };

  return (
    // Main Container
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen transition-colors duration-300">
      <UserHeaderPanel />
      
      <div className="p-10">
        {/* Page Title & Filter Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Users</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Manage customers, tailors and shops
            </p>
          </div>

          {/* Filter Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
            >
              <FaFilter />
              Filter
            </button>

            {showFilter && (
              <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg z-20 p-2 text-sm">
                {["customer", "tailor", "shop", "all"].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      handleFilter(type);
                      setShowFilter(false);
                    }}
                    className="block w-full text-left px-3 py-2 rounded text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 capitalize transition"
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Users Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users && users.map((item) => (
            <div
              key={item._id}
              className="bg-white dark:bg-slate-800 rounded-xl border border-gray-500/20 dark:border-slate-700 shadow-sm hover:shadow-md dark:hover:border-emerald-500/30 transition p-5"
            >
              <div className="flex items-start gap-4">
                {/* Avatar */}
                {item.profile ? (
                  <img
                    src={item.profile}
                    alt="profile"
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-700"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-300 text-xl font-bold">
                    {item.username.charAt(0).toUpperCase()}
                  </div>
                )}

                {/* User Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-100 truncate">
                      {item.username}
                    </h3>

                    {item.isApproved ? (
                      <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400 px-2 py-1 rounded">
                        <IoMdCheckmarkCircleOutline className="text-sm" />
                        Approved
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-400 px-2 py-1 rounded">
                        <FaRegClock className="text-xs" />
                        Pending
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-slate-500 dark:text-slate-400 truncate">
                    {item.email}
                  </p>

                  <p className="text-xs font-medium uppercase text-slate-400 dark:text-slate-500 mt-1">
                    {item.role}
                  </p>

                  <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-700 flex justify-between items-center">
                    <Link
                      to={`/admin/single-customer/${item._id}`}
                      className="text-sm font-semibold text-[#438379] dark:text-emerald-400 hover:underline hover:text-[#356a62] dark:hover:text-emerald-300 transition"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AllUsers;