import React from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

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

function LoginHeader() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login", { replace: true });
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
          className=" md:flex gap-6"
          variants={parentVariants}
          initial="hidden"
          animate="show"
        >
          <motion.li variants={childVariants}>
            <button
              onClick={handleLogout}
              className="bg-[#1C3F3A] text-white text-sm md:text-base p-3 rounded-xl px-5 hover:bg-[#1c3f3ade] cursor-pointer"
            >
              Logout
            </button>
          </motion.li>
        </motion.ul>
      </div>
    </motion.div>
  );
}

export default LoginHeader;
