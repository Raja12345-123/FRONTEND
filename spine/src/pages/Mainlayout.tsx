//Routing
import { Outlet, useLocation } from "react-router";

//Global Components
import Header from "@/components/core/header";
import Navbar from "@/components/core/navbar";
import AiWidget from "@/components/core/aiWidget";

const MainLayout = () => {
  const path = useLocation();

  return (
    <div>
      {/* Sticky header and navbar */}
      <div className="sticky top-0 z-9">
        <Header />
        <Navbar />
      </div>

      {/* Conditionally render AI widget except on /spine routes */}
      {!path.pathname.includes("/spine") && <AiWidget />}

      {/* Render nested routes */}
      <Outlet />
    </div>
  );
};

export default MainLayout;
