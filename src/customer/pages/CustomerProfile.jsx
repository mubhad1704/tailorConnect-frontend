import React, { useEffect, useState } from "react";
import { FaUser, FaSave, FaCamera } from "react-icons/fa";
import ThemeToggle from "../../components/ThemeToggle";
import { updateUserProfile } from "../../services/allAPI";

const CustomerProfile = () => {
  const [token, setToken] = useState("");

  useEffect(() => {
    setToken(sessionStorage.getItem("token"));
  }, []);

  const [userDetails, setUserDetails] = useState({});

  useEffect(() => {
    const userUpdate = () => {
      const raw = sessionStorage.getItem("user");
      if (raw) setUserDetails(JSON.parse(raw));
    };
    userUpdate();
  }, []);
  console.log(userDetails);

  const handleSubmit = async () => {
    console.log(userDetails);

    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      };
     
  
      console.log(reqHeader);

      const result = await updateUserProfile(userDetails, reqHeader);
      console.log(result);
    } catch (err) {
      console.log("Error: " + err);
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      <main className="p-6 md:p-10 flex flex-col items-center">
        {/* Header */}
        <div className="w-full max-w-4xl mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white">
              My Profile
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Manage your personal information and preferences
            </p>
          </div>
          <ThemeToggle />
        </div>

        {/* Profile Card */}
        <div className="w-full max-w-4xl bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="p-8 md:p-12">
            {/* Avatar Section */}
            <div className="flex flex-col items-center mb-10">
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-700 bg-slate-100 dark:bg-slate-900 flex items-center justify-center overflow-hidden shadow-md">
                  {userDetails.profile ? (
                    <img
                      src={userDetails.profile}
                      alt=""
                      className="rounded-full"
                    />
                  ) : (
                    <FaUser className="text-6xl text-slate-300 dark:text-slate-600" />
                  )}
                </div>
                <button className="absolute bottom-0 right-0 bg-[#438379] dark:bg-emerald-600 text-white p-2.5 rounded-full shadow-lg hover:scale-110 transition-transform flex items-center justify-center border-2 border-white dark:border-slate-700">
                  <FaCamera size={14} />
                </button>
              </div>
              <p className="mt-4 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Profile Picture
              </p>
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="relative group">
                  <input
                    type="text"
                    id="fullName"
                    value={userDetails.username || ""}
                    onChange={(e) =>
                      setUserDetails({
                        ...userDetails,
                        username: e.target.value,
                      })
                    }
                    className="peer w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-[#438379]/20 focus:border-[#438379] outline-none transition-all dark:text-white placeholder-transparent"
                    placeholder="Username"
                  />
                  <label className="absolute left-4 -top-2.5 px-1 bg-white dark:bg-slate-800 text-xs font-semibold text-[#438379] transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#438379]">
                    Username
                  </label>
                </div>

                {/* Email */}
                <div className="relative group">
                  <input
                    type="email"
                    id="email"
                    value={userDetails.email || ""}
                    onChange={(e) =>
                      setUserDetails({ ...userDetails, email: e.target.value })
                    }
                    className="peer w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-[#438379]/20 focus:border-[#438379] outline-none transition-all dark:text-white placeholder-transparent"
                    placeholder="Email"
                  />
                  <label className="absolute left-4 -top-2.5 px-1 bg-white dark:bg-slate-800 text-xs font-semibold text-[#438379] transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#438379]">
                    Email Address
                  </label>
                </div>

                {/* Phone */}
                <div className="relative group">
                  <input
                    type="tel"
                    id="phone"
                    value={userDetails.phoneNumber || ""}
                    onChange={(e) =>
                      setUserDetails({
                        ...userDetails,
                        phoneNumber: e.target.value,
                      })
                    }
                    className="peer w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-[#438379]/20 focus:border-[#438379] outline-none transition-all dark:text-white placeholder-transparent"
                    placeholder="Phone"
                  />
                  <label className="absolute left-4 -top-2.5 px-1 bg-white dark:bg-slate-800 text-xs font-semibold text-[#438379] transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#438379]">
                    Phone Number
                  </label>
                </div>

                {/* Location */}
                <div className="relative group">
                  <input
                    type="text"
                    id="city"
                    value={userDetails?.location?.city || ""}
                    onChange={(e) =>
                      setUserDetails({
                        ...userDetails,
                        location: {
                          ...userDetails.location,
                          city: e.target.value,
                        },
                      })
                    }
                    className="peer w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-[#438379]/20 focus:border-[#438379] outline-none transition-all dark:text-white placeholder-transparent"
                    placeholder="City"
                  />
                  <label className="absolute left-4 -top-2.5 px-1 bg-white dark:bg-slate-800 text-xs font-semibold text-[#438379] transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#438379]">
                    City
                  </label>
                </div>

                <div className="relative group">
                  <input
                    type="text"
                    id="state"
                    value={userDetails?.location?.state || ""}
                    onChange={(e) =>
                      setUserDetails({
                        ...userDetails,
                        location: {
                          ...userDetails.location,
                          state: e.target.value,
                        },
                      })
                    }
                    className="peer w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-[#438379]/20 focus:border-[#438379] outline-none transition-all dark:text-white placeholder-transparent"
                    placeholder="State"
                  />
                  <label className="absolute left-4 -top-2.5 px-1 bg-white dark:bg-slate-800 text-xs font-semibold text-[#438379] transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#438379]">
                    State
                  </label>
                </div>
              </div>

              {/* Bio */}
              <div className="relative group">
                <textarea
                  id="bio"
                  rows="3"
                  value={userDetails.bio || ""}
                  onChange={(e) =>
                    setUserDetails({ ...userDetails, bio: e.target.value })
                  }
                  className="peer w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-[#438379]/20 focus:border-[#438379] outline-none transition-all dark:text-white placeholder-transparent"
                  placeholder="Bio"
                ></textarea>
                <label className="absolute left-4 -top-2.5 px-1 bg-white dark:bg-slate-800 text-xs font-semibold text-[#438379] transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#438379]">
                  Short Bio
                </label>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={handleSubmit}
                  type="button"
                  className="bg-[#438379] dark:bg-emerald-600 hover:opacity-90 text-white font-semibold py-3.5 px-10 rounded-xl shadow-lg shadow-emerald-500/20 transition-all active:scale-95 flex items-center gap-2"
                >
                  <FaSave size={14} />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CustomerProfile;
