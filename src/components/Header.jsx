import { motion } from "framer-motion";
import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";
import { Link } from "react-router-dom";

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
          className="hidden md:flex gap-6"
          variants={parentVariants}
          initial="hidden"
          animate="show"
        >
          <motion.li variants={childVariants}>
            <button onClick={() => scrollToSection("home")} className="relative group hover:text-[#1C3F3A]">
              Home
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] transition-all duration-300 group-hover:w-full"></span>
            </button>
          </motion.li>
          <motion.li variants={childVariants}>
            <button  onClick={() => scrollToSection("about")} className="relative group hover:text-[#1C3F3A]">
              About
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] transition-all duration-300 group-hover:w-full"></span>
            </button>
          </motion.li>
          <motion.li variants={childVariants}>
            <button onClick={() => scrollToSection("services")} className="relative group hover:text-[#1C3F3A]">
              Services
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] transition-all duration-300 group-hover:w-full"></span>
            </button>
          </motion.li>
          <motion.li variants={childVariants}>
            <Link to="/contact" className="relative group hover:text-[#1C3F3A]">
              Contact
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.li>
        </motion.ul>

        <div className="hidden md:block">
          <Link
            to="/register"
            className=" px-5 rounded-full hover:text-[#1C3F3A] hover:underline text-sm"
          >
            Register
          </Link>
          <Link
            to="/login"
            className="bg-[#1C3F3A] text-[#EBE8D8] p-3 px-5 rounded-full hover:bg-[#2b5a53] text-sm"
          >
            Login →
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div
          className="md:hidden cursor-pointer text-xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <IoClose /> : <GiHamburgerMenu />}
        </div>
      </div>

      {open && (
        <motion.ul
          className="md:hidden flex flex-col gap-4 px-6 pb-4 shadow bg-[#f7fffa]"
          variants={parentVariants}
          initial="hidden"
          animate="show"
        >
          <motion.li variants={mobVariants}>
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="relative group hover:text-[#1C3F3A]"
            >
              Home
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.li>
          <motion.li variants={mobVariants}>
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="relative group hover:text-[#1C3F3A]"
            >
              About
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.li>
          <motion.li variants={mobVariants}>
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="relative group hover:text-[#1C3F3A]"
            >
              Services
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.li>
          <motion.li variants={mobVariants}>
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="relative group hover:text-[#1C3F3A]"
            >
              Contact
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#1C3F3A] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </motion.li>

          <motion.li
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Link
              to="/select-role"
              onClick={() => setOpen(false)}
              className="text-[#1C3F3A] font-semibold"
            >
              Login
            </Link>
          </motion.li>
        </motion.ul>
      )}
    </motion.div>
  );
}

export default Header;
