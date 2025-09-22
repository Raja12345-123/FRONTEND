//Icons
import { Circle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary h-[7dvh] flex justify-between items-center px-10 sm:px-0 gap-5  text-white sm:h-auto sm:py-2 sm:flex-col">
      {/* Copyright */}
      <p className="text-sm sm:text-xs">
        Copyright © 2025 VE Commercial Vehicles. All Rights Reserved.
      </p>

      {/* Footer links with separators */}
      <div className="flex justify-center items-center gap-2 text-sm sm:flex-col  ">
        <div>
          <p>Sitemap</p>
        </div>
        <Circle className="fill-white stroke-none" size={8} />
        <div>
          <p>Privacy Policy</p>
        </div>
        <Circle className="fill-white stroke-none" size={8} />
        <div>
          <p>Terms and Conditions</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
