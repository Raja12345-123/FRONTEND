//Components
import Menu from "./components/menu";
import Language from "./components/language";
import Profile from "./components/profile";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-18 bg-foreground text-white h-[8dvh]">
      <Menu /> {/* Main menu */}
      <div className="flex justify-between items-center gap-5">
        <Language /> {/* Language selector */}
        <Profile /> {/* User profile */}
      </div>
    </nav>
  );
};

export default Navbar;
