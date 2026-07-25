import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import { Toaster } from "./ui/sonner";

const Layout = () => {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#dae0e6]">
      <Navbar />
      <div className="w-full flex-1 px-4 pt-16">
        <Outlet />
      </div>
      <Toaster />
    </div>
  );
};

export default Layout;
