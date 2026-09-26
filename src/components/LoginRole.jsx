import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Contactheader from "./Contactheader";
import { googleLoginAPI, loginUserAPI } from "../services/allAPI";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import { Bounce, ToastContainer, toast } from "react-toastify";
import { getDashboardPath } from "./AuthGuards";

function LoginRole() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate(getDashboardPath(), { replace: true });
    }
  }, [navigate]);

  const handleLogin = async () => {
    console.log(userDetails);
    const { email, password } = userDetails;

    if (!email || !password) {
      toast.info("Please Fill all the fields");
      return;
    }

    try {
      const response = await loginUserAPI(userDetails);
      console.log(response);
      if (response.status === 200) {
        const token = response.data.token;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(response.data.existingUser));
        toast.success(response.data.message);
        const role = response.data.existingUser.role;

        setTimeout(() => {
          if (role === "admin") navigate("/admin", { replace: true });
          else if (role === "tailor") navigate("/tailor", { replace: true });
          else if (role === "shop") navigate("/shop", { replace: true });
          else navigate("/customer", { replace: true });
        }, 2000);
      } else {
        toast.info(response.response.data.message);
      }
    } catch (err) {
      console.log("Error" + err);
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    const decode = jwtDecode(credentialResponse.credential);
    console.log(decode);
    const { name, email, picture } = decode;
    try {
      const response = await googleLoginAPI({
        username: name,
        email,
        profile: picture,
        password: "googlepswd",
      });
      console.log(response);
      if (response.status == 200) {
        const existingUser = response.data.existingUser;
        console.log(existingUser);
        localStorage.setItem("user", JSON.stringify(existingUser));
        localStorage.setItem("token", response.data.token);
        toast.success(response.data.message);
        const role = existingUser?.role;
        setTimeout(() => {
          if (role === "admin") navigate("/admin", { replace: true });
          else if (role === "tailor") navigate("/tailor", { replace: true });
          else if (role === "shop") navigate("/shop", { replace: true });
          else navigate("/customer", { replace: true });
        }, 2000);
      } else {
        alert(response.response.data);
      }
    } catch (err) {
      console.log("Error" + err);
    }
  };

  return (
    <div className="min-h-screen bg-[#f7fffa] dark:bg-slate-950 transition-colors duration-300">
      <Contactheader />

      <div className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-xl dark:shadow-emerald-900/10 p-8 border border-gray-500/20 dark:border-slate-800 transition-colors">
          {/* Title */}
          <h2 className="text-3xl font-extrabold text-center text-[#1C3F3A] dark:text-emerald-400">
            Login
          </h2>
          <p className="text-center text-gray-500 dark:text-slate-400 mt-1 mb-8">
            Welcome back! Please enter your details
          </p>
          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-semibold text-gray-600 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-[#1C3F3A]
                         transition dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:focus:ring-emerald-500/50"
              onChange={(e) =>
                setUserDetails({ ...userDetails, email: e.target.value })
              }
            />
          </div>
          {/* Password */}
          <div className="mb-7">
            <label className="block text-sm font-semibold text-gray-600 dark:text-slate-300 mb-1">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full px-4 py-2.5 border border-gray-300 dark:bg-slate-800 dark:border-slate-700 rounded-lg dark:focus:ring-emerald-500/50
                         focus:outline-none focus:ring-2 focus:ring-[#1C3F3A]
                         transition dark:text-gray-300"
                onChange={(e) =>
                  setUserDetails({ ...userDetails, password: e.target.value })
                }
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-500 dark:text-slate-400 hover:text-[#1C3F3A] dark:hover:text-emerald-400"
              >
                {showPassword ? <FaEye /> : <FaEyeSlash />}
              </button>
            </div>
          </div>
          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="w-full bg-[#1C3F3A] dark:bg-emerald-600 text-white py-3 mb-5 rounded-lg 
                       font-semibold tracking-wide
                       hover:bg-[#16332f] dark:hover:bg-emerald-700 hover:shadow-lg
                       active:scale-[0.98] transition-all duration-200"
          >
            Login
          </button>
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              console.log(credentialResponse);
              handleGoogleLogin(credentialResponse);
            }}
            onError={() => {
              console.log("Login Failed");
            }}
          />
          {/* Footer */}
         <p className="text-center text-sm text-gray-500 dark:text-slate-400 mt-7">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-[#1C3F3A] dark:text-emerald-400 font-semibold hover:underline"
            >
              Sign up
            </Link>
          </p>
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

export default LoginRole;
