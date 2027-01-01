import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Loader from "../components/loader/Loader";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import ConstellationBackground from "../components/effects/ConstellationBackground";

const MainLayout = () => {
  return (
    <div className="relative flex min-h-svh flex-col bg-[#0b0e16]">
      <ConstellationBackground className="fixed z-0" />
      <Navbar />
      <div className="relative flex flex-1 flex-col">
        <Suspense fallback={<Loader isLoading label="Loading page" />}>
          <Outlet />
        </Suspense>
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
