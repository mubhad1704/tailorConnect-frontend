import React, { useState } from "react";
import ThemeToggle from "../../components/ThemeToggle";
import { GiHamburgerMenu } from "react-icons/gi";

function UserHeaderPanel() {
  
  return (
    <div className="sticky top-0 z-30">
      <div className="w-full flex flex-col md:flex-row gap-3 bg-white dark:bg-slate-900 p-3 md:px-7 shadow-sm justify-between md:items-center transition-colors duration-300 border-b border-gray-500/30 dark:border-slate-800">
        
        {/* Search Bar */}
        <div className="w-full md:w-[600px]">
          <input
            type="text"
            className="w-full p-3 bg-gray-100 dark:bg-slate-800 dark:text-slate-200 dark:placeholder-slate-500 rounded-xl px-5 outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
            placeholder="🔍︎ Search users by name, email or role"
          />
        </div>

        

        {/* Right Section */}
        <div className="flex justify-between md:justify-end items-center gap-4 md:gap-6">
          
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* hamburger icon */}
        <GiHamburgerMenu className="lg:hidden text-xl"/>

          {/* Profile */}
          <div className="flex items-center gap-3 cursor-pointer">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800 dark:text-slate-100">
                Admin
              </p>
              <p className="text-[10px] text-gray-500 dark:text-slate-400">
                Superuser
              </p>
            </div>

            <img
              src="https://www.pngall.com/wp-content/uploads/5/User-Profile-PNG-Image.png"
              alt="Profile"
              className="w-9 h-9 rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserHeaderPanel;