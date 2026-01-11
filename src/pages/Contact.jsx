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
  const inputStyle = {
    "& label.Mui-focused": {
      color: "#1C3F3A",
    },
    "& .MuiInput-underline:after": {
      borderBottomColor: "#1C3F3A",
    },
  };
  return (
    <div className="min-h-screen bg-[#f7fffa]">
      <Contactheader />

      {/* Header */}
      <div className="text-center px-4 py-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[#1C3F3A]">
          Contact Us
        </h1>
        <p className="mt-2 text-gray-600 max-w-xl mx-auto">
          Any question or remarks? Just write us a message!
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 pb-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="bg-[#1C3F3A] text-white rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Contact Information</h2>
            <p className="text-sm mt-2 opacity-80">
              Fill up the form and our team will get back to you within 24
              hours.
            </p>
          </div>

          <div className="space-y-4 mt-6 text-sm">
            <div className="flex items-center gap-3">
              <IoCall /> <span>+91 99900 09990</span>
            </div>
            <div className="flex items-center gap-3">
              <IoIosMail /> <span>tailorconnect@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <FaLocationDot /> <span>Kannur, Kerala, India</span>
            </div>
          </div>

          <div className="flex gap-4 text-xl mt-6">
            <a href="#" className="hover:text-[#aed4cf]">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-[#aed4cf]">
              <FaFacebook />
            </a>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-2  rounded-2xl p-6 ">
          <Box
            component="form"
            noValidate
            autoComplete="off"
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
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
                  px: 5,
                  py: 1.2,
                  bgcolor: "#1C3F3A",
                  borderRadius: "999px",
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": {
                    bgcolor: "#16332f",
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
