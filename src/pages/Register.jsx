import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bounce, ToastContainer, toast } from "react-toastify";
import Contactheader from "../components/Contactheader";
import { registerUserAPI } from "../services/allAPI";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { getDashboardPath } from "../components/AuthGuards";

function Register() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate(getDashboardPath(), { replace: true });
    }
  }, [navigate]);

  const [userData, setUserData] = useState({
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    role: "",
    city: "",
    state: "",
    country: "India",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async () => {
    console.log(userData);
    
    const {
      username,
      email,
      phoneNumber,
      password,
      confirmPassword,
      role,
      city,
      state,
      country,
    } = userData;

    if (
      !username ||
      !email ||
      !phoneNumber ||
      !password ||
      !confirmPassword ||
      !role ||
      !city ||
      !state ||
      !country
    ) {
      toast.info("Please fill all fields");
      return;
    }
    const phoneRegex = /^[6-9]\d{9}$/;

    const cleaned = phoneNumber.replace(/\D/g, "");
    if (!phoneRegex.test(cleaned)) {
      toast.error("Enter a valid 10-digit Indian mobile number");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const result = await registerUserAPI({
        username: username.trim(),
        email: email.trim(),
        phoneNumber: cleaned,
        password,
        role,
        city: city.trim(),
        state: state.trim(),
        country: country.trim(),
      });

      if (result.status === 200) {
        toast.success(result.data.message);
        setTimeout(() => navigate("/login"), 3000);
      } else {
        toast.info(result.response.data);
      }
    } catch (err) {
      toast.error(err.response?.data || "Registration failed");
    }
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      console.log("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
          );

          const data = await response.json();

          setUserData((prev) => ({
            ...prev,
            city:
              data.address.city ||
              data.address.town ||
              data.address.village ||
              "",
            state: data.address.state || "",
            country: data.address.country || "India",
          }));

          toast.success("Location detected automatically");
        } catch (error) {
          console.log("Reverse geocoding failed", error);
        }
      },
      (error) => {
        console.log("Location access denied", error);
      },
    );
  };

  return (
    <div className="min-h-screen bg-[#f7fffa] dark:bg-slate-950 transition-colors duration-300">
      <Contactheader />

      <div className="flex justify-center items-center py-10 px-4">
        <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl shadow-xl dark:shadow-emerald-900/10 p-8 border border-gray-500/20 dark:border-slate-800 transition-colors">
          <h2 className="text-2xl font-bold text-center text-[#1C3F3A] dark:text-emerald-400">
            Create Account
          </h2>
          <p className="text-center text-gray-500 dark:text-slate-400 text-sm mt-1">
            Join TailorConnect
          </p>
          <button
            type="button"
            onClick={detectLocation}
            className="mt-3 flex items-center justify-center gap-2 w-fit mx-auto mb-4 px-3 py-1.5 
             text-xs font-medium text-emerald-700 dark:text-emerald-400 
             bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 
             dark:border-emerald-800/50 rounded-full hover:bg-emerald-100 
             dark:hover:bg-emerald-900/50 transition-all active:scale-95 group"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Detect my location
          </button>

          <div className="mt-7 space-y-4">
            <input
              type="text"
              placeholder="Username"
              className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A] dark:focus:ring-emerald-500/50 transition"
              onChange={(e) =>
                setUserData({ ...userData, username: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A] dark:focus:ring-emerald-500/50 transition"
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
            />

               <input
              type="tel"
              placeholder="Mobile Number (10 digits)"
              maxLength={10}
              className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A] dark:focus:ring-emerald-500/50 transition"
              onChange={(e) =>
                setUserData({ ...userData, phoneNumber: e.target.value })
              }
            />
            

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 pr-10 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A] dark:focus:ring-emerald-500/50 transition"
                onChange={(e) =>
                  setUserData({ ...userData, password: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 dark:text-slate-400 hover:text-[#1C3F3A] dark:hover:text-emerald-400"
              >
                {showPassword ? <FaEye size={18} /> : <FaEyeSlash size={18} />}
              </button>
            </div>


            {/* Confirm Password */}
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 pr-10 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A] dark:focus:ring-emerald-500/50 transition"
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    confirmPassword: e.target.value,
                  })
                }
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3 text-gray-500 dark:text-slate-400 hover:text-[#1C3F3A] dark:hover:text-emerald-400"
              >
                {showConfirmPassword ? (
                  <FaEye size={18} />
                ) : (
                  <FaEyeSlash size={18} />
                )}
              </button>
            </div>

            {/* Role */}
            <select
              className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A] dark:focus:ring-emerald-500/50 transition cursor-pointer"
              onChange={(e) =>
                setUserData({ ...userData, role: e.target.value })
              }
            >
              <option value="">Select Role</option>
              <option value="customer">Customer</option>
              <option value="tailor">Freelance Tailor</option>
              <option value="shop">Tailoring Shop</option>
            </select>

            <input
              type="text"
              placeholder="City"
              className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A] dark:focus:ring-emerald-500/50 transition"
              value={userData.city}
              onChange={(e) =>
                setUserData({ ...userData, city: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="State"
              className="w-full bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A] dark:focus:ring-emerald-500/50 transition"
              value={userData.state}
              onChange={(e) =>
                setUserData({ ...userData, state: e.target.value })
              }
            />

            <input
              type="text"
             disabled
              placeholder="Country"
              className="w-full bg-gray-200 dark:bg-slate-900 border border-gray-300 dark:border-slate-700 rounded-lg px-4 py-2.5 text-gray-900 dark:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A] dark:focus:ring-emerald-500/50 transition"
              value={userData.country}
              onChange={(e) =>
                setUserData({ ...userData, country: e.target.value })
              }
            />

            <button
              onClick={handleRegister}
              className="w-full bg-[#1C3F3A] dark:bg-emerald-600 text-white py-3 rounded-lg font-semibold tracking-wide hover:bg-[#16332f] dark:hover:bg-emerald-700 active:scale-[0.98] transition-all duration-200 shadow-md shadow-emerald-900/10"
            >
              Register
            </button>
          </div>

          <p className="text-sm text-center text-gray-500 dark:text-slate-400 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#1C3F3A] dark:text-emerald-400 font-bold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>

      <ToastContainer
        position="top-center"
        autoClose={3000}
        theme="colored"
        transition={Bounce}
      />
    </div>
  );
}

export default Register;
