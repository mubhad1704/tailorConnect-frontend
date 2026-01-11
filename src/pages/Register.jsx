import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bounce, ToastContainer, toast } from "react-toastify";
import Contactheader from "../components/Contactheader";
import { registerUserAPI } from "../services/allAPI";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Register() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async () => {
    const { username, email, password, confirmPassword, role } = userData;

    if (!username || !email || !password || !confirmPassword || !role) {
      toast.info("Please fill all fields");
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
        password,
        role,
      });

      if (result.status === 200) {
        toast.success(result.data.message);
        setTimeout(() => navigate("/login"), 3000);
      }
      else{
        toast.info(result.response.data)
      }
    } catch (err) {
      toast.error(err.response?.data || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7fffa]">
      <Contactheader />

      <div className="flex justify-center items-center mt-10 px-4">
        <div className="w-full max-w-sm bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-center text-[#1C3F3A]">
            Create Account
          </h2>
          <p className="text-center text-gray-500 text-sm mt-1">
            Join TailorConnect
          </p>

          <div className="mt-5 space-y-4">
            <input
              type="text"
              placeholder="Username"
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A]"
              onChange={(e) =>
                setUserData({ ...userData, username: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A]"
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full border rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A]"
                onChange={(e) =>
                  setUserData({ ...userData, password: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-500"
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="w-full border rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A]"
                onChange={(e) =>
                  setUserData({
                    ...userData,
                    confirmPassword: e.target.value,
                  })
                }
              />
              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="absolute right-3 top-2.5 text-gray-500"
              >
                {showConfirmPassword ? (
                  <FaEye />
                ) : (
                <FaEyeSlash />
                )}
              </button>
            </div>

            {/* Role */}
            <select
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1C3F3A]"
              onChange={(e) =>
                setUserData({ ...userData, role: e.target.value })
              }
            >
              <option value="">Select Role</option>
              <option value="customer">Customer</option>
              <option value="tailor">Freelance Tailor</option>
              <option value="shop">Tailoring Shop</option>
            </select>

            <button
              onClick={handleRegister}
              className="w-full bg-[#1C3F3A] text-white py-2 rounded-md hover:bg-[#16332f] transition"
            >
              Register
            </button>
          </div>

          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#1C3F3A] font-semibold"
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
