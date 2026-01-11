import React from 'react'
import AdminSidebar from '../components/AdminSidebar'
import { Outlet } from 'react-router-dom'
import LoginHeader from '../../components/LoginHeader'

function AdminDashboard() {
  return (
     <div>
      <LoginHeader />

      <div className="md:grid grid-cols-5 min-h-screen">
        {/* Sidebar */}
        <div className="col-span-1">
          <AdminSidebar />
        </div>

        {/* Main Content */}
        <div className="col-span-4 p-6 bg-gray-100">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
