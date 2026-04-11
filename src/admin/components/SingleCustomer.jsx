import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  approveUserAPI,
  singleUserAPI,
  suspendUserAPI,
} from "../../services/allAPI";
import { FaChevronRight } from "react-icons/fa";
import ThemeToggle from "../../components/ThemeToggle";
import { Bounce, toast, ToastContainer } from "react-toastify";

function SingleCustomer() {
  const [customerDetails, setCustomerDetails] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    const viewCustomer = async () => {
      try {
        const token = sessionStorage.getItem("token");
        const reqHeader = {
          Authorization: `Bearer ${token}`,
        };
        const result = await singleUserAPI(id, reqHeader);
        setCustomerDetails(result.data);
      } catch (err) {
        console.log("Error:", err);
      }
    };
    viewCustomer();
  }, [id]);

  if (!customerDetails) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500 dark:bg-slate-900 dark:text-slate-400">
        <div className="animate-pulse">Loading user details...</div>
      </div>
    );
  }
  console.log(customerDetails);

  const handleApprove = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const response = await approveUserAPI(customerDetails._id, reqHeader);
      console.log(response);
      if (response.status == 200) {
        toast.success(response.data);

        const updatedUser = await singleUserAPI(id, reqHeader);
        setCustomerDetails(updatedUser.data);
      } else {
        toast.info(response.response.data);
      }
    } catch (err) {
      console.log("Error:", err);
      toast.error(err);
    }
  };
  const handleSuspend = async () => {
    try {
      const token = sessionStorage.getItem("token");
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const response = await suspendUserAPI(customerDetails._id, reqHeader);
      console.log(response);
      if (response.status == 200) {
        toast.success(response.data);

        const updatedUser = await singleUserAPI(id, reqHeader);
        setCustomerDetails(updatedUser.data);
      } else {
        toast.info(response.response.data);
      }
    } catch (err) {
      console.log("Error:", err);
      toast.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <header className="bg-white dark:bg-gray-800 border-b border-slate-200 dark:border-slate-700 px-8 py-4 flex justify-between items-center sticky top-0 z-10 transition-colors duration-300">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-gray-400 transition-colors duration-300">
          <Link to="/admin/users">Users</Link>
          <span className="text-[8px]">
            <FaChevronRight />
          </span>
          <span className="text-slate-900 dark:text-white font-medium transition-colors duration-300">
            User Profile: {customerDetails.username}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <div className="h-8 w-8 rounded-full bg-emerald-600 dark:bg-emerald-600 flex items-center justify-center text-white text-xs font-bold transition-colors duration-300">
            AD
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8 transition-colors">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <img
                src={
                  customerDetails.profile ||
                  "https://www.pngall.com/wp-content/uploads/5/User-Profile-PNG-High-Quality-Image.png"
                }
                alt="profile"
                className="w-40 h-40 rounded-full object-cover border-4 border-slate-100 dark:border-slate-800 shadow-lg"
              />
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
                {customerDetails.username}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {customerDetails.email}
              </p>

              <span className="inline-block mt-4 px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                {customerDetails.role}
              </span>
            </div>
          </div>

          {/* Divider */}
          <hr className="my-10 border-slate-200 dark:border-slate-800" />

          {/* User Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-1">
              <p className="text-[10px] uppercase text-slate-400 dark:text-slate-500 font-bold tracking-widest">
                Created at
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {new Date(customerDetails.createdAt).toLocaleString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] uppercase text-slate-400 dark:text-slate-500 font-bold tracking-widest">
                Updated
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {new Date(customerDetails.updatedAt).toLocaleString("en-IN", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] uppercase text-slate-400 dark:text-slate-500 font-bold tracking-widest">
                User ID
              </p>
              <p className="text-sm font-mono text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-2 rounded border dark:border-slate-700">
                {customerDetails._id}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-[10px] uppercase text-slate-400 dark:text-slate-500 font-bold tracking-widest">
                Email Address
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {customerDetails.email}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-[10px] uppercase text-slate-400 dark:text-slate-500 font-bold tracking-widest">
                Location
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {customerDetails.location ? (
                  <>
                    {customerDetails.location.city},{" "}
                    {customerDetails.location.state},{" "}
                    {customerDetails.location.country}
                  </>
                ) : (
                  "Not provided"
                )}
              </p>
            </div>

            <div className="md:col-span-2 space-y-1">
              <p className="text-[10px] uppercase text-slate-400 dark:text-slate-500 font-bold tracking-widest">
                Biography
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-400 leading-relaxed italic">
                "{customerDetails.bio || "This user hasn't added a bio yet."}"
              </p>
            </div>
          </div>

          {/* Actions Footer */}
          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800">
            {customerDetails.isApproved ? (
              <div className="flex flex-wrap gap-4 ">
                <button className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-emerald-500/20">
                  Edit Profile
                </button>{" "}
                <button
                  onClick={handleSuspend}
                  className="px-6 py-2.5 bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 text-red-600 dark:text-red-400 text-sm font-bold rounded-xl transition-all"
                >
                  Suspend User
                </button>
              </div>
            ) : (
              <button
                onClick={handleApprove}
                className="px-6 py-2.5 bg-blue-50 dark:bg-blue-500/10 hover:bg-blue-100 dark:hover:bg-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-bold rounded-xl transition-all"
              >
                Approve User
              </button>
            )}
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        theme="colored"
        transition={Bounce}
      />
    </div>
  );
}

export default SingleCustomer;
