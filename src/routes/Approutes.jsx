import React, { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import Login from "../pages/login.jsx";
import Register from "../pages/Register.jsx";
import DashBoardLayout from "../layouts/DashBoardLayout.jsx";
import Chat from "../pages/dashborad/Chat.jsx";
import Settings from "../pages/dashborad/settings.jsx";

const Approutes = () => {
  return (
    <Routes>
      {/* public */}

      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* dashbard */}
      <Route path="/dashboard" element={<DashBoardLayout />}>
        <Route path="chat" index element={<Chat />} />

        <Route path="chat/:chatId" element={<Chat />} />

        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
};

export default Approutes;
