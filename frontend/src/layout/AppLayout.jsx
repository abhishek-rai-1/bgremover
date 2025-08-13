import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export const Applayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="mx-auto w-[85%]">
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </div>
  );
};
