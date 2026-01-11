import React from "react";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Footer from "../components/Footer";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const ctaContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const ctaItem = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function Landingpage() {
  return (
    <div className="h-screen">
      <section id="home" className=" min-h-screen flex flex-col bg-[#f7fffa]">
        <Header />
        <div className="flex-1 flex flex-col lg:flex-row justify-center items-center px-4 sm:px-6 gap-10">
          {/* LEFT*/}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center text-center lg:text-left max-w-2xl space-y-4"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-[#1C3F3A]"
            >
              TRY IT NOW!
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-3xl sm:text-4xl md:text-6xl font-bold"
            >
              Find Skilled Tailors. <br />
              Manage Work. <br />
              Grow Your Business.
            </motion.h1>

            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-xl text-[#1C3F3A] font-semibold"
            >
              A modern freelance marketplace and management platform for
              tailors, tailoring shops, and customers — all in one place.
            </motion.h3>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
            >
              <Link to="/login">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="shadow-md border-2 border-[#1C3F3A] text-[#F1F3E0] p-2 px-6 rounded-lg bg-[#1C3F3A] hover:bg-[#1c3f3aee] mt-5"
                >
                  Get Started
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          {/* RIGHT*/}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:grid grid-cols-2 gap-4"
          >
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow p-6 flex items-center justify-center">
              <img src="tailor.png" alt="" width="200px" />
            </div>

            {/* Card 2 */}
            <div className="bg-[#1C3F3A] text-white rounded-xl shadow p-6 flex flex-col items-center justify-center">
              <p className="text-sm opacity-80">Orders Completed</p>
              <h3 className="text-3xl font-bold mt-2">25,000+</h3>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow p-6 ">
              <p className="text-sm text-gray-500">
                Customer Measurements Stored
              </p>
              <h3 className="text-3xl font-bold mt-2">50,000+</h3>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-xl shadow p-6">
              <p className="text-sm text-gray-500">Active Tailors</p>
              <h3 className="text-3xl font-bold mt-2">1,200+</h3>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className=" min-h-screen bg-[#1C3F3A] flex flex-col justify-center items-center">
        <div className="flex justify-center flex-col items-center pt-10 space-y-2 md:pb-10">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-3xl text-[#aed4cf] text-center"
          >
            WHAT
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl text-white text-center"
          >
            TailorConnect Does
          </motion.h2>
        </div>

        <div className="w-full max-w-7xl flex flex-col md:flex-row items-center justify-evenly gap-12 mt-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            viewport={{ once: true }}
            className=" md:w-1/2"
          >
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="text-base sm:text-lg md:text-3xl max-w-xl md:max-w-none md:tracking-wide md:leading-12 bg-linear-to-b from-[#ffffff] via-[#c8d8c4] to-[#b0bead] bg-clip-text text-transparent p-3"
            >
              TailorConnect is a digital platform that connects customers
              looking for custom stitching with freelance tailors and tailoring
              shops, while also providing powerful tools to manage orders,
              measurements, payments, and income.
            </motion.p>
          </motion.div>
          <motion.div
            className="bg-white px-8 mx-3 md:px-5 rounded-2xl mb-2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src="cts.jpg"
              alt=""
              className="w-[220px] sm:w-[280px] md:w-[350px] lg:w-[400px]
        rounded-2xl object-cover max-w-[400px]"
            />
          </motion.div>
        </div>
      </section>

      <section id="services" className=" min-h-screen  flex flex-col justify-center items-center bg-[#f7fffa]">
        <div className="flex justify-center flex-col items-center pt-10 md:space-y-2 md:pb-10">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-3xl text-[#1C3F3A] text-center"
          >
            WHY
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl  text-center"
          >
            TailorConnect
          </motion.h2>
        </div>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10 px-4 mt-2 md:mt-0"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-center items-center p-5 bg-linear-to-b from-[#f7fffa] via-[#1c3f3a07] to-[#1c3f3a2c] rounded-3xl gap-3"
          >
            <h1
              className="hidden sm:block text-5xl text-[#406b65] font-bold"
              style={{ fontFamily: "Roboto Slab, serif" }}
            >
              1
            </h1>
            <p className="md:text-lg text-base">
              No more paper measurement books
            </p>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-center items-center p-5 bg-linear-to-b from-[#f7fffa] via-[#1c3f3a07] to-[#1c3f3a2c] rounded-3xl gap-3"
          >
            <h1
              className="hidden sm:block text-5xl text-[#406b65] font-bold"
              style={{ fontFamily: "Roboto Slab, serif" }}
            >
              2
            </h1>
            <p className="md:text-lg text-base">No missed deadlines</p>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-center items-center p-5 bg-linear-to-b from-[#f7fffa] via-[#1c3f3a07] to-[#1c3f3a2c] rounded-3xl gap-3"
          >
            <h1
              className="hidden sm:block text-5xl text-[#406b65] font-bold"
              style={{ fontFamily: "Roboto Slab, serif" }}
            >
              3
            </h1>
            <p className="md:text-lg text-base">Clear payment tracking</p>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-center items-center p-5 bg-linear-to-b from-[#f7fffa] via-[#1c3f3a07] to-[#1c3f3a2c] rounded-3xl md:gap-3"
          >
            <h1
              className="hidden sm:block text-5xl text-[#406b65] font-bold"
              style={{ fontFamily: "Roboto Slab, serif" }}
            >
              4
            </h1>
            <p className="md:text-lg text-base">
              Better customer communication
            </p>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-center items-center p-5 bg-linear-to-b from-[#f7fffa] via-[#1c3f3a07] to-[#1c3f3a2c] rounded-3xl gap-3"
          >
            <h1
              className="hidden sm:block text-5xl text-[#406b65] font-bold"
              style={{ fontFamily: "Roboto Slab, serif" }}
            >
              5
            </h1>
            <p className="md:text-lg text-base">
              Designed for mobile & desktop
            </p>
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-center items-center p-5 bg-linear-to-b from-[#f7fffa] via-[#1c3f3a07] to-[#1c3f3a2c] rounded-3xl gap-3"
          >
            <h1
              className="hidden sm:block text-5xl text-[#406b65] font-bold"
              style={{ fontFamily: "Roboto Slab, serif" }}
            >
              6
            </h1>
            <p className="md:text-lg text-base">
              Built specifically for tailoring businesses
            </p>
          </motion.div>
        </motion.div>
      </section>

      <section className=" min-h-screen  flex flex-col   bg-[#f7fffa] ">
        <motion.div
          variants={ctaContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, root: document.querySelector(".your-scroll-container") }}
          className="relative text-[#f7fffa] h-[50vh] w-full bg-cover bg-center flex flex-col justify-center items-center"
          style={{ backgroundImage: "url('/greencloth.jpg')" }}
        >
          <motion.div
            className="absolute h-[50vh] w-full bg-black/50"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          />
          <div className="z-10 flex flex-col justify-center items-center">
            <motion.h1 variants={ctaItem} className="text-3xl sm:text-4xl md:text-5xl font-bold text-center px-4">
              Join the future of tailoring today.
            </motion.h1>
            <motion.p variants={ctaItem} className="text-sm sm:text-lg text-center px-4">
              Whether you stitch, manage, or order — TailorConnect makes
              tailoring simple.
            </motion.p>
            <motion.div variants={ctaItem}>
              <Link to="/login">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="shadow-md border-2 border-[#1C3F3A] text-[#1C3F3A] p-2 px-6 rounded-lg bg-[#f1f3e0] hover:bg-[#1c3f3a2f] hover:text-[#F1F3E0] mt-5"
                >
                  Get Started
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
        <motion.div className=""
        initial={{opacity:0,y:40}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:0.8, delay:0.4}}
        viewport={{once:true}}
        >
          <Footer />
        </motion.div>
      </section>
    </div>
  );
}

export default Landingpage;
