//Routing
import { Outlet, useLocation } from "react-router";

//Global Components
import Header from "@/components/core/header";
import Navbar from "@/components/core/navbar";
import BreadcrumbComponent from "@/components/core/breadcrumb";
import SBom from "./parts/pages/partsCatalog/components/sBom";

export default function MainLayout() {
  const { pathname } = useLocation();

  // Get route after `/content`
  const secondSegment = `/${pathname.split("/")[2]}`;

  const breadcrumbVisibleRoutes = [
    "/parts-catalog",
    "/shop-manual",
    "/operator-manual",
    "/diagnostics",
    "/training",
    "/editor",
  ];

  const shouldShowBreadcrumb = breadcrumbVisibleRoutes.includes(secondSegment);
  return (
    <div>
      <div className="sticky top-0 z-9">
        <Header />
        <Navbar />
      </div>
      <div
        className={`${
          shouldShowBreadcrumb ? "px-18 py-8 flex flex-col gap-5" : ""
        }`}
      >
        <div className="flex justify-between items-end">
          {shouldShowBreadcrumb && <BreadcrumbComponent />}
          {pathname === "/content/parts-catalog" && <SBom />}
        </div>

        <Outlet />
      </div>
    </div>
  );
}
