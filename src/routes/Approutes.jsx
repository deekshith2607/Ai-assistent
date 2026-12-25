import React, { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Loading from "../components/Loading";

//  lazy import of all routing element
const LandingPage = lazy( () => import("../pages/LandingPage"))
const Login = lazy( () => import("../pages/Login.jsx"))
const Register = lazy( () => import("../pages/Register.jsx"))
const DashBoardLayout = lazy( ()=> import("../layouts/DashBoardLayout.jsx"))
const Chat = lazy( () => import("../pages/dashborad/Chat.jsx")) 
const Settings = lazy( () => import("../pages/dashborad/Settings.jsx"))
const NotFound = lazy(() => import("../pages/NotFound.jsx"));


const Approutes = () => {
  return (
    <Suspense fallback={<Loading />}>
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
      <Route path="*" element={<NotFound />} />
    </Routes>
    </Suspense>
  );
};

export default Approutes;
