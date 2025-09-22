//Routing
import { Outlet } from "react-router-dom";

//Components
import RightSide from "../component/rightSide";
import Footer from "../component/footer";
import Header from "../component/header";

const AuthLayout = () => {
  return (
    <div className="w-full h-[100dvh] flex justify-center items-center gap-20 sm:h-auto">
      {/* Common Components */}
      <div className="flex flex-col items-center justify-center gap-7 w-[40%] md:gap-6 sm:gap-5 md:w-full sm:w-full sm:p-2">
        <Header />
        <Outlet />
        <Footer />
      </div>
      {/* Right side component */}
      <RightSide />
    </div>
  );
};

export default AuthLayout;
