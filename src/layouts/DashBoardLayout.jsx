import React from "react";
import Sidebar from "../components/Sidebar";
import { Navigate, Outlet, replace, useLocation } from "react-router-dom";
import { useAuth } from "../context/Authprovider";

const DashBoardLayout = () => {
  const location = useLocation()
  const {user} = useAuth()
      if(!user) return <Navigate to="/login" state={{from :   location}} replace/>
      else return (
          <div className="min-h-screen bg-stone-50 dark:bg-[#101713]">
            <Sidebar />
            <div className="ml-64 min-h-screen max-sm:ml-16">
              <Outlet />
            </div>
          </div>
        );
};

export default DashBoardLayout;
