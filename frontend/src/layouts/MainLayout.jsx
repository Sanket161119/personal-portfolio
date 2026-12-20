/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import React from "react";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import ConstellationBackground from "../components/effects/ConstellationBackground";

const MainLayout = ({ children }) => {
  return (
    <div className="relative flex min-h-svh flex-col bg-[#0b0e16]">
      <ConstellationBackground className="fixed z-0" />
      <Navbar />
      <div className="relative flex flex-1 flex-col">{children}</div>
      <Footer />
    </div>
  );
};

export default MainLayout;
