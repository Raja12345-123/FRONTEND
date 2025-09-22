import { useEffect, useState } from "react";

//Icons
import { ChevronDown, Menu as MenuIcon } from "lucide-react";

//Assets
import spineLogo from "@/assets/images/spine_logo.png";

//Routing
import { NavLink, useLocation } from "react-router";

//UI Components
import { Typography } from "@/components/ui/typography";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

//Types
import { MenuData } from "../../types";

//Data
const menuData: MenuData[] = [
  { title: "Home", url: "/home" },
  {
    title: "Parts",
    url: "/parts",
    // submenu: [
    //   { title: "Parts Catalog", url: "/parts" },
    //   { title: "Service Kits", url: "/service-kits" },
    //   { title: "PTO Matrix", url: "/part3" },
    //   { title: "Engine SO Matrix", url: "/part4" },
    //   { title: "Compare Model", url: "/part5" },
    //   { title: "Parts Bulletin", url: "/part6" },
    // ],
  },
  {
    title: "Services",
    submenu: [
      { title: "Shop Manual", url: "/shop-manual" },
      // { title: "Wiring Manual", url: "/writing-manual" },
      // { title: "Diagnostic Manual", url: "/diagnostic-manual" },
      { title: "Operator Manual", url: "/operator-manual" },
      // {
      //   title: "Workshop Productivity Tools",
      //   url: "/workshop-productivity-tool",
      // },
      // // { title: "Service Bulletin", url: "/service5" },
      // { title: "Electric Circuit Manual", url: "/electric-circuit-manual" },
      // // { title: "Trouble Shooting Guideline", url: "/service7" },
      // { title: "Driver Training Manual", url: "/driver-training-manual" },
      { title: "Warranty Manual", url: "/warranty-manual" },
      { title: "Special Tool Manual", url: "/special-tool-manual" },
      { title: "Body Building Guidelines", url: "/Body-Building-Guidelines" },

    ],
  },
  { title: "Diagnostic", url: "/diagnostic" },
  {
    title: "Training",
    submenu: [
      // { title: "Driver Training", url: "/training1" },
      { title: "Interactive Training", url: "/interactive-training" },
      // {
      //   title: "Training Text, Wall Chart & Service Data",
      //   url: "/training1",
      // },
      // { title: "Play to Learn Gamification", url: "/training3" },
      { title: "Video & Animated Content", url: "/video-animated-content" },
      // { title: "Training Management", url: "/training4" },
      { title: "Driver Training Manual", url: "/Driver-Training-Manual" },
      { title: "Technician Training Manual", url: "/Technician-Training-Manual" },
    ],
  },
  // { title: "Blogs", url: "/blogs" },
  {
    title: "Ticket Rising", 
    url: "/Ticket-Rising",
  }
];

const Menu = () => {
  const location = useLocation();
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(
    null
  );
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    setOpenDropdownIndex(null);
    setIsSheetOpen(false); // Close sheet on route change
  }, [location]);

  return (
    <>
      {/* Desktop Menu */}
      <div className="lg:hidden flex justify-between items-center gap-7 h-full">
        {menuData.map((menu, index) => (
          <div key={index} className="flex items-center h-full relative">
            {menu.submenu ? (
              (() => {
                const isSubmenuActive = menu.submenu!.some((submenu) =>
                  location.pathname.startsWith(submenu.url)
                );

                return (
                  <DropdownMenu
                    modal={false}
                    open={openDropdownIndex === index}
                    onOpenChange={(isOpen) =>
                      setOpenDropdownIndex(isOpen ? index : null)
                    }
                  >
                    <DropdownMenuTrigger asChild>
                      <div
                        className={`flex items-center gap-2 cursor-pointer h-full relative ${
                          isSubmenuActive
                            ? "after:content-[''] after:absolute after:bottom-0 after:-left-1 after:w-full after:h-[3px] after:rounded-2xl after:bg-primary"
                            : ""
                        }`}
                      >
                        <Typography
                          variant="body2"
                          className={`${
                            isSubmenuActive
                              ? "text-white font-bold"
                              : "text-muted"
                          } h-full flex items-center text-sm`}
                        >
                          {menu.title}
                        </Typography>
                        <ChevronDown className="h-4 w-4 mt-0.5" />
                      </div>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent className="relative -top-1 left-15 w-60 flex flex-col gap-2 rounded-md shadow-lg">
                      {menu.submenu.map((submenu, subIndex) => (
                        <NavLink
                          key={subIndex}
                          to={submenu.url}
                          className={({ isActive }) =>
                            isActive ? "font-bold" : ""
                          }
                        >
                          <DropdownMenuItem className="cursor-pointer">
                            {submenu.title}
                          </DropdownMenuItem>
                        </NavLink>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                );
              })()
            ) : (
              <NavLink
                to={menu.url || "#"}
                className={({ isActive }) =>
                  isActive
                    ? "relative text-sm text-white h-full flex items-center after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:rounded-2xl after:bg-primary font-bold"
                    : "text-sm text-muted h-full flex items-center"
                }
              >
                {menu.title}
              </NavLink>
            )}
          </div>
        ))}
      </div>

      {/* Mobile Menu */}
      <div className="hidden lg:block">
        <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
          <SheetTrigger className="text-white">
            <MenuIcon className="h-6 w-6" />
          </SheetTrigger>
          <SheetContent side="left" className="w-[50vw]">
            <SheetHeader>
              <SheetTitle className="text-xl font-bold p-0">
                <img src={spineLogo} alt="Eicher Logo" className="h-6" />
              </SheetTitle>
            </SheetHeader>
            <div className=" flex flex-col gap-3 px-4">
              <Accordion
                type="single"
                collapsible
                className="w-full flex flex-col gap-3"
              >
                {menuData.map((menu, idx) => (
                  <div key={idx}>
                    {menu.submenu ? (
                      <AccordionItem value={`item-${idx}`}>
                        <AccordionTrigger className="text-sm font-semibold text-muted-foreground p-0 no-underline hover:no-underline focus:no-underline">
                          {menu.title}
                        </AccordionTrigger>
                        <AccordionContent className="flex flex-col gap-1.5 pb-0 pl-4 pt-2">
                          {menu.submenu.map((submenu, subIdx) => (
                            <NavLink
                              key={subIdx}
                              to={submenu.url}
                              onClick={() => setIsSheetOpen(false)}
                              className={({ isActive }) =>
                                isActive
                                  ? "text-primary font-medium text-sm"
                                  : "text-muted-foreground text-sm"
                              }
                            >
                              {submenu.title}
                            </NavLink>
                          ))}
                        </AccordionContent>
                      </AccordionItem>
                    ) : (
                      <NavLink
                        to={menu.url || "#"}
                        onClick={() => setIsSheetOpen(false)}
                        className={({ isActive }) =>
                          isActive
                            ? "text-primary font-semibold text-sm block"
                            : "text-muted-foreground text-sm font-semibold"
                        }
                      >
                        {menu.title}
                      </NavLink>
                    )}
                  </div>
                ))}
              </Accordion>
              <div className="flex flex-col gap-3">
                <NavLink
                  to="/news-and-events"
                  onClick={() => setIsSheetOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-primary font-semibold text-sm block"
                      : "text-muted-foreground text-sm font-semibold"
                  }
                >
                  News and Events
                </NavLink>
                <NavLink
                  to="/help"
                  onClick={() => setIsSheetOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-primary font-semibold text-sm block"
                      : "text-muted-foreground text-sm font-semibold"
                  }
                >
                  Help
                </NavLink>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default Menu;
