import { useEffect, useState } from "react";

// Icons
import { ChevronDown, MenuIcon } from "lucide-react";

// Routing
import { NavLink, useLocation } from "react-router";

// UI Components
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import spineLogo from "@/assets/images/spine_logo.png";

// Types
import { MenuData } from "../../types";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Import the modal component (adjust the path as needed)
import FileUploader from "../fileUploader";

const menuData: MenuData[] = [
  {
    title: "Parts",
    url: "/content/parts-catalog",
  },
  {
    title: "Services",
    submenu: [
      { title: "Shop Manual", url: "/content/shop-manual" },
      // { title: "Wiring Manual", url: "/content/service2" },
      // { title: "Diagnostic Manual", url: "/content/service2" },
      { title: "Operator Manual", url: "/content/operator-manual" },
      // {
      //   title: "Workshop Productivity Tools",
      //   url: "/content/workshop-productivity-tool",
      // },
      // { title: "Service Bulletin", url: "/content/service2" },
      // { title: "Electric Circuit Manual", url: "/content/service2" },
      // { title: "Trouble Shooting Guideline", url: "/content/service2" },
      // { title: "Driver Training Manual", url: "/content/service2" },
      { title: "Warranty Manual", url: "/content/Warranty-Manual" },
    ],
  },
  { title: "Diagnostics",
    submenu: [
      { title: "Diagnostic", url: "/content/diagnostic" },
      { title: "ServicesBulletin", url: "/content/services-bulletin" },
    ],
   },
  {
    title: "Training",
    submenu: [{ title: "Training", url: "/content/training" }],
  },
  // New menu item for modal
  { title: "Upload Files", modal: true },
  // {
  //   title: "Misc",
  //   url: "/content/fileUploader",
  // },
];

const Menu = () => {
  const location = useLocation();
  const [openDropdownIndex, setOpenDropdownIndex] = useState<number | null>(
    null
  );
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  // Modal state
  const [showFileUploader, setShowFileUploader] = useState(false);

  useEffect(() => {
    setOpenDropdownIndex(null);
    setIsSheetOpen(false);
  }, [location]);

  // Only handles modal menu items
  const handleMenuClick = (menu: MenuData) => {
    if (menu.modal) setShowFileUploader(true);
  };

  return (
    <>
      <div className="flex justify-between items-center gap-7 h-full lg:hidden">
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
                        <p
                          className={`${
                            isSubmenuActive
                              ? "text-white font-bold"
                              : "text-muted"
                          } h-full flex items-center text-sm`}
                        >
                          {menu.title}
                        </p>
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
            ) : menu.modal ? (
              // Modal trigger item, uses existing text-muted styling
              <div
                onClick={() => handleMenuClick(menu)}
                className="text-sm text-muted h-full flex items-center cursor-pointer hover:text-white"
              >
                {menu.title}
              </div>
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
                    ) : menu.modal ? (
                      <div
                        onClick={() => {
                          handleMenuClick(menu);
                          setIsSheetOpen(false);
                        }}
                        className="text-muted-foreground text-sm font-semibold cursor-pointer hover:text-primary"
                      >
                        {menu.title}
                      </div>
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

      {/* File Uploader Modal */}
      <FileUploader
        isOpen={showFileUploader}
        setShowUploader={() => setShowFileUploader(false)}
      />
    </>
  );
};

export default Menu;
