import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="h-[50vh] bg-[#f7fffa] relative">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 ">

       
        <div>
          <h2 className="text-4xl font-bold">
            Tailor<span className="text-[#1C3F3A]">Connect</span>
          </h2>
          <p className="text-sm mt-3 opacity-80 pe-5">
            Connecting customers, tailors, and tailoring shops with smart tools
            for measurements, orders, and payments.
          </p>
        </div>

       
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-3 text-sm opacity-90">
            <li><Link to="/" className="hover:text-[#1C3F3A]">Home</Link></li>
            <li><Link to="/login" className="hover:text-[#1C3F3A]">Login</Link></li>
            <li><Link to="/register" className="hover:text-[#1C3F3A]">Register</Link></li>
          </ul>
        </div>

     
        <div>
          <h3 className="font-semibold mb-3">For</h3>
          <ul className="space-y-3 text-sm opacity-90">
            <li>Customers</li>
            <li>Tailors</li>
            <li>Tailoring Shops</li>
            <li>Admins</li>
          </ul>
        </div>

    
        <div>
          <h3 className="font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-[#1C3F3A]"><FaInstagram /></a>
            <a href="#" className="hover:text-[#1C3F3A]"><FaFacebook /></a>
        
          </div>
        </div>
      </div>

    
      <div className="border-t border-black/30 py-4 text-center text-sm opacity-70 md:absolute md:bottom-0 md:left-1/2 md:-translate-x-1/2 w-full">
        © {new Date().getFullYear()} TailorNET. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
