import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { Navigate, Outlet, replace, useLocation } from "react-router-dom";
import { useAuth } from "../context/Authprovider";
import Loading from "../components/Loading";

const DashBoardLayout = () => {
  const location = useLocation()
  const {user, loading} = useAuth()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
      if (loading) return <Loading label="Loading your workspace…" />;
      if(!user) return <Navigate to="/login" state={{from :   location}} replace/>
      else return (
          <div className="min-h-screen bg-stone-50 dark:bg-[#101713]">
            <Sidebar
              collapsed={sidebarCollapsed}
              mobileOpen={mobileSidebarOpen}
              onMobileClose={() => setMobileSidebarOpen(false)}
              onToggle={() => setSidebarCollapsed((value) => !value)}
            />
            {mobileSidebarOpen && (
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setMobileSidebarOpen(false)}
                className="fixed inset-0 z-20 bg-black/40 sm:hidden"
              />
            )}
            <div className={`min-h-screen transition-[margin] duration-200 ${sidebarCollapsed ? "ml-16" : "ml-64"} max-sm:ml-0`}>
              <button
                type="button"
                aria-label="Open navigation"
                aria-expanded={mobileSidebarOpen}
                onClick={() => setMobileSidebarOpen(true)}
                className="fixed left-3 top-3 z-10 grid size-10 place-items-center rounded-lg border border-stone-200 bg-white text-xl text-stone-700 shadow-sm dark:border-white/10 dark:bg-[#1b2920] dark:text-white sm:hidden"
              >
                ☰
              </button>
              <Outlet />
            </div>
          </div>
        );
};

export default DashBoardLayout;
