//Routing
import { useLocation, useNavigate } from "react-router-dom";

//Icons
import {
  // LogOut, Newspaper, Settings,
  SquarePen,
  // Wrench
} from "lucide-react";

//Redux
import { useDispatch } from "react-redux";
import {
  setIsSidebarOpen,
  setSpeechToText,
  setQuestion,
  setResponse,
  clearChatHistory,
} from "@/redux/slice/state/ai/aiSlice";

const navigationLinks = [
  { title: "New Chat", url: "/spine", icon: SquarePen },
  // { title: "Part Bulletins", url: "/spine/parts-bulletins", icon: Wrench },
  // { title: "News", url: "/spine/news", icon: Newspaper },
  // { title: "Settings", url: "/spine/settings", icon: Settings },
  // { title: "Logout", url: "#", icon: LogOut },
];

const Links = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleNavigation = (url: string) => {
    dispatch(setSpeechToText(""));
    dispatch(setQuestion(""));
    dispatch(setResponse(""));
    dispatch(clearChatHistory());
    if (pathname !== url) {
      navigate(url);
      dispatch(setIsSidebarOpen(false));
    }
  };
  return (
    <nav className="flex flex-col">
      {/* map nav links */}
      {navigationLinks.map((item) => (
        <p
          onClick={() => handleNavigation(item.url)}
          key={item.title}
          className="flex items-center gap-2 sm:gap-1.5 text-sm text-gray-700 hover:bg-gray-200 transition-all rounded px-2 py-3 sm:px-1.5 sm:py-2.5 cursor-pointer"
        >
          <item.icon size={18} />
          <span>{item.title}</span>
        </p>
      ))}
    </nav>
  );
};

export default Links;
