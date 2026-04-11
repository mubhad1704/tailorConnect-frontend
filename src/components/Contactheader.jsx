import { motion } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";
import { IoHome } from "react-icons/io5";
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

function Contactheader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      // Added sticky and z-index to ensure it stays on top during scroll
      className="sticky top-0 z-50"
    >
      <div className="flex justify-between items-center py-4 px-6 w-full bg-[#f7fffa] dark:bg-slate-950 border-b border-transparent dark:border-slate-800 transition-colors duration-300">
        
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="dark:bg-gray-100 rounded-full">
          <img src="/tailor360.png" alt="logo" className="w-10 h-10" />
          </div>
          <Link
            to="/"
            className="hidden md:block font-bold text-2xl text-[#1C3F3A] dark:text-emerald-400 tracking-tight"
          >
            Tailor<span className="text-[#28685e] dark:text-emerald-200">Connect</span>
          </Link>
        </div>

        {/* Navigation Links */}
        <motion.ul
          className="flex gap-6 items-center"
          variants={parentVariants}
          initial="hidden"
          animate="show"
        > <motion.li>
            <ThemeToggle/>
        </motion.li>
          <motion.li variants={childVariants}>
            <Link 
              to="/" 
              className="relative group text-[#1C3F3A] dark:text-slate-300 hover:text-[#28685e] dark:hover:text-emerald-400 transition-colors"
            >
              <IoHome className="text-2xl"/>
              {/* Animated Underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] dark:bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.li>
        </motion.ul>

      </div>
    </motion.div>
  );
}

export default Contactheader;