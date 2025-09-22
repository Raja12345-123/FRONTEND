//Components
import Menu from "./components/menu";
import Language from "./components/language";
import Profile from "./components/profile";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center bg-foreground text-white h-[8dvh] md:h-[10dvh] px-18 xl:px-14 lg:px-10 md:px-7 sm:px-4">
      <Menu />
      <div className="flex justify-between items-center gap-5 md:gap-3">
        <Language /> {/*Change Language section */}
        <Profile /> {/* User profile section */}
      </div>
    </nav>
  );
};

export default Navbar;
