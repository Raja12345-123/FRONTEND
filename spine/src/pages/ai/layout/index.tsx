//Routing
import { useLocation } from "react-router-dom";

//Icons
import { PanelRightClose, PanelRightOpen } from "lucide-react";

//Global Components
import UserInput from "@/components/core/aiWidget/components/userInput";
//Components
import Sidebar from "../components/sidebar";

//Redux
import { setIsSidebarOpen } from "@/redux/slice/state/ai/aiSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

//Types
interface Props {
  children: React.ReactNode;
}

const AiPagesLayout = ({ children }: Props) => {
  const path = useLocation();
  const dispatch = useDispatch();
  const { isSidebarOpen } = useSelector((state: RootState) => state.ai);

  // Adjust padding based on sidebar state
  const contentLeftPadding = isSidebarOpen
    ? "pl-[15vw] lg:pl-[0] py-3 mx-3 lg:mx-10 md:mx-7 sm:mx-4"
    : "py-3 px-18 xl:px-14 lg:px-10 md:px-7 sm:px-4";

  return (
    <div className="relative h-[85dvh] md:h-[83dvh] overflow-hidden">
      {/* Sidebar container */}
      <div
        className={`absolute left-0 top-0 h-full w-[15vw] lg:w-[40vw] md:w-[45vw] sm:w-[50vw] z-20 border-r bg-white transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar />
      </div>

      {/* Main content area */}
      <div
        className={`h-full flex flex-col relative transition-all duration-300 ease-in-out ${contentLeftPadding}`}
      >
        {/* Sidebar toggle button */}
        <div
          className={`mb-2 transition-all duration-300 ease-in-out ml-0 
          ${
            isSidebarOpen ? "lg:ml-[37vw] md:ml-[43vw] sm:ml-[48vw]" : "lg:ml-0"
          }`}
        >
          {isSidebarOpen ? (
            <PanelRightOpen
              className="cursor-pointer w-10 h-10 p-2 rounded-md bg-gray-100 text-foreground"
              onClick={() => dispatch(setIsSidebarOpen(!isSidebarOpen))}
            />
          ) : (
            <PanelRightClose
              className="cursor-pointer w-10 h-10 p-2 rounded-md bg-gray-100 text-foreground"
              onClick={() => dispatch(setIsSidebarOpen(!isSidebarOpen))}
            />
          )}
        </div>

        {/* Scrollable children area */}
        <div className="flex-1 overflow-y-auto">{children}</div>

        {/* Chat input shown only on /spine */}
        {path.pathname === "/spine" && (
          <div className=" pt-2">
            <UserInput />
          </div>
        )}
      </div>
    </div>
  );
};

export default AiPagesLayout;
