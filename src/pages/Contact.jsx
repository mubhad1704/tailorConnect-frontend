import React from "react";
import Contactheader from "../components/Contactheader";
import { IoCall } from "react-icons/io5";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";

import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

function Contact() {
  // Updated styles to handle both light and dark visibility
  const inputStyle = {
    "& label": {
      color: "gray", // Default label color
    },
    "& label.Mui-focused": {
      color: "#1C3F3A",
    },
    "& .MuiInput-underline:before": {
      borderBottomColor: "gray", // Underline color when not focused
    },
    "& .MuiInput-underline:after": {
      borderBottomColor: "#1C3F3A",
    },
    // Styles for dark mode support (MUI inputs usually need explicit color for text)
    "& .MuiInputBase-input": {
      color: "inherit",
    },
    "& label.MuiFormLabel-root": {
      color: "rgb(156 163 175)", // Tailwind gray-400 for dark mode compatibility
    },
  };

  return (
    // 1. Added transition and dark background
    <div className="min-h-screen bg-[#f7fffa] dark:bg-slate-950 transition-colors duration-300">
      <Contactheader />

      {/* Header */}
      <div className="text-center px-4 py-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[#1C3F3A] dark:text-emerald-400">
          Contact Us
        </h1>
        <p className="mt-2 text-gray-600 dark:text-slate-400 max-w-xl mx-auto">
          Any question or remarks? Just write us a message!
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Info - Darker green in dark mode to pop against slate */}
        <div className="bg-[#1C3F3A] dark:bg-emerald-900/20 dark:border dark:border-emerald-800/50 text-white rounded-2xl p-6 flex flex-col justify-between shadow-xl">
          <div>
            <h2 className="text-2xl font-semibold dark:text-emerald-400">
              Contact Information
            </h2>
            <p className="text-sm mt-2 opacity-80 dark:text-slate-300">
              Fill up the form and our team will get back to you within 24
              hours.
            </p>
          </div>

          <div className="space-y-6 mt-8 text-sm">
            <div className="flex items-center gap-4 group">
              <IoCall className="text-xl text-emerald-400" />
              <span className="group-hover:text-emerald-300 transition-colors">
                +91 99900 09990
              </span>
            </div>
            <div className="flex items-center gap-4 group">
              <IoIosMail className="text-xl text-emerald-400" />
              <span className="group-hover:text-emerald-300 transition-colors">
                tailorconnect@gmail.com
              </span>
            </div>
            <div className="flex items-center gap-4 group">
              <FaLocationDot className="text-xl text-emerald-400" />
              <span className="group-hover:text-emerald-300 transition-colors">
                Kannur, Kerala, India
              </span>
            </div>
          </div>

          <div className="flex gap-6 text-2xl mt-10">
            <a
              href="#"
              className="text-white/70 hover:text-emerald-400 transition-all"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="text-white/70 hover:text-emerald-400 transition-all"
            >
              <FaFacebook />
            </a>
          </div>
        </div>

        {/* Form Container */}
        <div className="md:col-span-2 bg-white dark:bg-slate-900/50 rounded-2xl p-8 border border-gray-100 dark:border-slate-800 shadow-sm transition-colors">
          <Box
            component="form"
            noValidate
            autoComplete="off"
            className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-gray-900 dark:text-slate-100"
          >
            <TextField
              required
              label="First Name"
              variant="standard"
              fullWidth
              sx={inputStyle}
            />
            <TextField
              label="Last Name"
              variant="standard"
              fullWidth
              sx={inputStyle}
            />
            <TextField
              required
              label="Email"
              variant="standard"
              fullWidth
              sx={inputStyle}
            />
            <TextField
              label="Phone Number"
              variant="standard"
              fullWidth
              sx={inputStyle}
            />

            <div className="sm:col-span-2">
              <TextField
                required
                multiline
                rows={4}
                label="Your Message"
                variant="standard"
                fullWidth
                sx={inputStyle}
              />
            </div>

            <div className="sm:col-span-2 flex justify-end">
              <Button
                type="submit"
                variant="contained"
                sx={{
                  mt: 3,
                  px: 6,
                  py: 1.5,
                  bgcolor: "#1C3F3A",
                  // Added dark mode specific button color
                  ".dark &": { bgcolor: "#10b981" },
                  borderRadius: "12px",
                  textTransform: "none",
                  fontWeight: 600,
                  boxShadow: "0 4px 14px 0 rgba(28, 63, 58, 0.39)",
                  "&:hover": {
                    bgcolor: "#16332f",
                    ".dark &": { bgcolor: "#059669" },
                  },
                }}
              >
                Send Message
              </Button>
            </div>
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;
