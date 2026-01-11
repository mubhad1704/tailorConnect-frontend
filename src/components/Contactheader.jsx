import { motion } from "framer-motion";
import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";
import { IoHome } from "react-icons/io5";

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
    >
      <div className="flex justify-between items-center py-4 px-6  w-full z-50 bg-[#f7fffa]">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src="/tailor360.png" alt="logo" className="w-10 h-10" />
          <Link
            to="/"
            className="hidden md:block font-bold text-2xl text-[#1C3F3A]"
          >
            Tailor<span className="text-[#28685e]">Connect</span>
          </Link>
        </div>

        <motion.ul
          className=" md:flex gap-6"
          variants={parentVariants}
          initial="hidden"
          animate="show"
        >
          <motion.li variants={childVariants}>
            <Link to="/" className="relative group hover:text-[#1C3F3A]">
              <IoHome className="text-2xl"/>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.li>
         
        </motion.ul>

       

  
      </div>

    </motion.div>
  );
}

export default Contactheader
