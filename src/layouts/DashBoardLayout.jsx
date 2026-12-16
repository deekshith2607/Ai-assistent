import React from 'react'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'

const DashBoardLayout = () => {
  return (
    <div>
        <div >
            <Sidebar />
        </div>
        <div>
            <Outlet />
        </div>
      
    </div>
  )
}

export default DashBoardLayout
