import React from 'react'
import { NavLink } from 'react-router-dom'

function TailorSideBar() {
  return (
    <div className="h-full bg-[#1F3A60] text-white p-5 md:flex flex-col text-center">
      

      <div className='flex justify-center'>
        <nav className="space-y-4">
        <NavLink className="block hover:text-[#D4A017] text-xl" to="/tailor">
          Dashboard
        </NavLink>

        <NavLink className="block hover:text-[#D4A017] text-xl" to="/tailor/profile">
          My Profile
        </NavLink>

        <NavLink className="block hover:text-[#D4A017] text-xl" to="/tailor/orders">
          Orders
        </NavLink>

        <NavLink className="block hover:text-[#D4A017] text-xl" to="/tailor/measurement">
          Measurements
        </NavLink>

        <NavLink className="block hover:text-[#D4A017] text-xl" to="/tailor/payments">
          Payments
        </NavLink>

        <NavLink className="block hover:text-[#D4A017] text-xl" to="/tailor/history">
          Payment History
        </NavLink>

        <NavLink className="block hover:text-[#D4A017] text-xl" to="/tailor/portfolio">
          Portfolio
        </NavLink>

        <NavLink className="block hover:text-red-400 text-xl" to="/logout">
          Logout
        </NavLink>
      </nav>
      </div>
    </div>
  )
}

export default TailorSideBar

