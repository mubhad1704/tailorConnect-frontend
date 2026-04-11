// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="h-[50vh] bg-[#f7fffa] dark:bg-gray-800 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white transition-colors duration-300">
            Tailor<span className="text-[#1C3F3A] dark:text-[#aed4cf] transition-colors duration-300">Connect</span>
          </h2>
          <p className="text-sm mt-3 opacity-80 dark:opacity-90 text-gray-700 dark:text-gray-300 pe-5 transition-colors duration-300">
            Connecting customers, tailors, and tailoring shops with smart tools
            for measurements, orders, and payments.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-white transition-colors duration-300">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm opacity-90">
            <li>
              <Link 
                to="/" 
                className="text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/login" 
                className="text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
              >
                Login
              </Link>
            </li>
            <li>
              <Link 
                to="/register" 
                className="text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
              >
                Register
              </Link>
            </li>
          </ul>
        </div>

        {/* For Section */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-white transition-colors duration-300">
            For
          </h3>
          <ul className="space-y-3 text-sm opacity-90">
            <li className="text-gray-700 dark:text-gray-300 transition-colors duration-300">Customers</li>
            <li className="text-gray-700 dark:text-gray-300 transition-colors duration-300">Tailors</li>
            <li className="text-gray-700 dark:text-gray-300 transition-colors duration-300">Tailoring Shops</li>
            <li className="text-gray-700 dark:text-gray-300 transition-colors duration-300">Admins</li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-white transition-colors duration-300">
            Follow Us
          </h3>
          <div className="flex space-x-4 text-xl">
            <a 
              href="#" 
              className="text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-all duration-300 hover:scale-110"
            >
              <FaInstagram />
            </a>
            <a 
              href="#" 
              className="text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-all duration-300 hover:scale-110"
            >
              <FaFacebook />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-black/30 dark:border-gray-600 py-4 text-center text-sm opacity-70 dark:opacity-80 md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 w-full transition-all duration-300">
        <span className="text-gray-700 dark:text-gray-300 transition-colors duration-300">
          © {new Date().getFullYear()} TailorNET. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;