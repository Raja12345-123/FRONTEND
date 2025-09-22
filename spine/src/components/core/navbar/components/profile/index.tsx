import toast from "react-hot-toast";

//Assets
import demoProfile from "@/assets/images/demo_profile.webp";

//Icons
import {
  Bell,
  // ShoppingCart
} from "lucide-react";

//UI Components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

//Redux
import { useLogoutMutation } from "@/redux/slice/api/auth/authApiSlice";
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";
import { useDispatch } from "react-redux";

const Profile = () => {
  const dispatch = useDispatch();
  const [logout] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      const response = await logout().unwrap();
      localStorage.clear();
      dispatch(setIsAuthenticated(false));
      if (response?.message) {
        toast.success(response.message);
      }
    } catch (err) {
      toast.error("Logout failed");
    }
  };

  return (
    <>
      {/* Mobile-only icons */}
      {/* <ShoppingCart className="w-5 md:hidden" /> */}
      <Tooltip>
        <TooltipTrigger>
          <Bell className="w-5" />
        </TooltipTrigger>
        <TooltipContent>
          <p>Notifications</p>
        </TooltipContent>
      </Tooltip>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <img
            src={demoProfile}
            alt="Profile"
            className="w-8 h-8 rounded-full cursor-pointer"
          />
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          className="relative top-2 left-10 lg:left-0"
        >
          <DropdownMenuItem className="cursor-pointer">
            Profile
          </DropdownMenuItem>
          {/* md+ only: show as text menu items */}
          <div className="hidden md:block">
            <DropdownMenuItem className="cursor-pointer">
              Shopping Cart
            </DropdownMenuItem>
          </div>
          <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};

export default Profile;
