//Assets
import facebook_auth from "@/assets/icons/facebook_auth.svg";
import twitter_auth from "@/assets/icons/twitter_auth.svg";
import linkedin_auth from "@/assets/icons/linkedin_auth.svg";
import youtube_auth from "@/assets/icons/youtube_auth.svg";
import chrome_auth from "@/assets/icons/chrome_auth.svg";
import firefox_auth from "@/assets/icons/firefox_auth.svg";
import microsoft from "@/assets/icons/microsoft.png";

//UI components
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const Footer = () => {
  return (
    <div className="flex w-[400px] justify-between sm:flex-col sm:items-center sm:w-full">
      {/* Social media links */}
      <div>
        <p className="text-sm text-gray-600 font-[250] sm:text-center">
          Follow us on
        </p>
        <div className="flex gap-5 mt-1.5 md:gap-4 sm:gap-3 ">
          <Tooltip>
            <TooltipTrigger>
              <img src={facebook_auth} alt="" />
            </TooltipTrigger>
            <TooltipContent>
              <p>Facebook</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <img src={twitter_auth} alt="" />
            </TooltipTrigger>
            <TooltipContent>
              <p>Twitter</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <img src={linkedin_auth} alt="" />
            </TooltipTrigger>
            <TooltipContent>
              <p>LinkedIn</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <img src={youtube_auth} alt="" />
            </TooltipTrigger>
            <TooltipContent>
              <p>Youtube</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Supported browsers */}
      <div>
        <p className="text-sm text-gray-600 font-[250] sm:mt-1.5">
          Compatible with
        </p>
        <div className="flex gap-5 mt-1.5 md:gap-4 sm:gap-3">
          <img src={chrome_auth} alt="" className="w-6" />
          <img src={firefox_auth} alt="" className="w-6" />
          <img src={microsoft} alt="" className="w-6" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
