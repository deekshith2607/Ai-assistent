import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { Navigate, Outlet, replace, useLocation } from "react-router-dom";
import { useAuth } from "../context/Authprovider";
import Loading from "../components/Loading";

const DashBoardLayout = () => {
  const location = useLocation()
  const {user, loading} = useAuth()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
      if (loading) return <Loading label="Loading your workspace…" />;
      if(!user) return <Navigate to="/login" state={{from :   location}} replace/>
      else return (
          <div className="min-h-screen bg-stone-50 dark:bg-[#101713]">
            <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((value) => !value)} />
            <div className={`min-h-screen transition-[margin] duration-200 ${sidebarCollapsed ? "ml-16" : "ml-64"} max-sm:ml-16`}>
              <Outlet />
            </div>
          </div>
        );
};

export default DashBoardLayout;
