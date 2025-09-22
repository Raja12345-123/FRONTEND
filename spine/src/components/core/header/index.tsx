//Assets
import eicherLogo from "@/assets/images/Eicher_Logo.png";
import spineLogo from "@/assets/images/spine_logo.png";

//Icons
import { Newspaper, CircleHelp } from "lucide-react";

const Header = () => {
  return (
    <section className="flex justify-between lg:justify-center items-center w-full h-[7dvh]  bg-white px-18 xl:px-14 ">
      <div className="h-8 xl:h-7 sm:h-5">
        <img src={eicherLogo} alt="Eicher Logo" className="h-full" />
      </div>
      <div className="flex justify-between items-center gap-15 xl:gap-12">
        <div className="flex justify-between items-center gap-5 lg:hidden">
          <div className="flex justify-between items-center gap-2">
            <Newspaper className="text-foreground" size={16} />
            <p className="text-foreground text-md lg:text-sm">
              News and Events
            </p>
          </div>
          <div className="flex justify-between items-center gap-2 ">
            <CircleHelp className="text-foreground" size={16} />
            <p className="text-foreground text-md lg:text-sm">Help</p>
          </div>
        </div>
        <div>
          {/* Product logo */}
          <img
            src={spineLogo}
            alt="SPINE Logo"
            className="h-8 xl:h-7 lg:hidden "
          />
        </div>
      </div>
    </section>
  );
};

export default Header;
