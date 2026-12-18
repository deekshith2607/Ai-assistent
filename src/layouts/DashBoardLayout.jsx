import React from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const DashBoardLayout = () => {
  return (
    <div className="min-h-screen bg-stone-50 dark:bg-[#101713]">
      <Sidebar />
      <div className="ml-64 min-h-screen max-sm:ml-16">
        <Outlet />
      </div>
    </div>
  );
};

export default DashBoardLayout;
