// src/components/Header.jsx
import { motion } from "framer-motion";
import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const parentVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
};

const mobVariants = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0 },
};

function Header() {
  const [open, setOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-[#f7fffa] dark:bg-gray-800 shadow-sm transition-colors duration-300"
    >
      <div className="flex justify-between items-center py-4 px-6 w-full z-50">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="dark:bg-gray-100 rounded-full">
            <img 
            src="/tailor360.png" 
            alt="logo" 
            className="w-10 h-10 dark:brightness-110 transition-all duration-300" 
          />
          </div>
          <Link
            to="/"
            className="hidden md:block font-bold text-2xl text-[#1C3F3A] dark:text-[#aed4cf] transition-colors duration-300"
          >
            Tailor<span className="text-[#28685e] dark:text-[#8db9b4] transition-colors duration-300">Connect</span>
          </Link>
        </div>

        <motion.ul
          className="hidden md:flex gap-6"
          variants={parentVariants}
          initial="hidden"
          animate="show"
        >
          <motion.li variants={childVariants}>
            <button 
              onClick={() => scrollToSection("home")} 
              className="relative group text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
            >
              Home
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] dark:bg-[#aed4cf] transition-all duration-300 group-hover:w-full"></span>
            </button>
          </motion.li>
          <motion.li variants={childVariants}>
            <button 
              onClick={() => scrollToSection("about")} 
              className="relative group text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
            >
              About
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] dark:bg-[#aed4cf] transition-all duration-300 group-hover:w-full"></span>
            </button>
          </motion.li>
          <motion.li variants={childVariants}>
            <button 
              onClick={() => scrollToSection("services")} 
              className="relative group text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
            >
              Services
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] dark:bg-[#aed4cf] transition-all duration-300 group-hover:w-full"></span>
            </button>
          </motion.li>
          <motion.li variants={childVariants}>
            <Link 
              to="/contact" 
              className="relative group text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
            >
              Contact
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] dark:bg-[#aed4cf] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.li>
        </motion.ul>
        
        <div className="flex items-center space-x-4">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            <Link
              to="/register"
              className="px-5 rounded-full text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] hover:underline text-sm transition-colors duration-300"
            >
              Register
            </Link>
            <Link
              to="/login"
              className="bg-[#1C3F3A] dark:bg-[#28685e] text-[#EBE8D8] dark:text-gray-100 p-3 px-5 rounded-full hover:bg-[#2b5a53] dark:hover:bg-[#1C3F3A] text-sm transition-all duration-300"
            >
              Login →
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div
          className="md:hidden cursor-pointer text-xl text-gray-700 dark:text-gray-300 transition-colors duration-300"
          onClick={() => setOpen(!open)}
        >
          {open ? <IoClose /> : <GiHamburgerMenu />}
        </div>
      </div>

      {open && (
        <motion.ul
          className="md:hidden flex flex-col gap-4 px-6 pb-4 shadow-lg bg-[#f7fffa] dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300"
          variants={parentVariants}
          initial="hidden"
          animate="show"
        >
          <motion.li variants={mobVariants}>
            <button
              onClick={() => scrollToSection("home")}
              className="relative group text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
            >
              Home
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] dark:bg-[#aed4cf] transition-all duration-300 group-hover:w-full"></span>
            </button>
          </motion.li>
          <motion.li variants={mobVariants}>
            <button
              onClick={() => scrollToSection("about")}
              className="relative group text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
            >
              About
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] dark:bg-[#aed4cf] transition-all duration-300 group-hover:w-full"></span>
            </button>
          </motion.li>
          <motion.li variants={mobVariants}>
            <button
              onClick={() => scrollToSection("services")}
              className="relative group text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
            >
              Services
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] dark:bg-[#aed4cf] transition-all duration-300 group-hover:w-full"></span>
            </button>
          </motion.li>
          <motion.li variants={mobVariants}>
            <Link
              to="/contact"
              className="relative group text-gray-700 dark:text-gray-300 hover:text-[#1C3F3A] dark:hover:text-[#aed4cf] transition-colors duration-300"
            >
              Contact
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] dark:bg-[#aed4cf] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.li>

          <motion.li
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="pt-2 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300"
          >
            <div className="flex items-center justify-between">
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="text-[#1C3F3A] dark:text-[#aed4cf] font-semibold transition-colors duration-300"
              >
                Login
              </Link>
              <ThemeToggle />
            </div>
          </motion.li>
        </motion.ul>
      )}
    </motion.div>
  );
}

export default Header;