//Pages Imports
import {
  AuthLayout,
  MainLayout,
  Login,
  PartsCatalog,
  ServiceShopManual,
  ServiceOperatorManual,
  ServiceWarrantyManual,
  Diagnostic,
  Training1,
  Editor,
  ServicesBulletin,
} from "./main";

//Types
import { IRoute } from "@/types/routing";

//Protected Wrapper
import { ProtectedRoutes } from "./protectedRoutes";
import { PublicRoutes } from "./publicRoutes";

//Error Boundary
import { NotFound } from "@/pages/error";

export const pages: IRoute[] = [
  {
    key: "auth",
    path: "/",
    name: "Auth",
    menu: false,
    element: (
      <PublicRoutes>
        <AuthLayout />
      </PublicRoutes>
    ),
    children: [
      {
        key: "login",
        path: "/",
        name: "Login",
        menu: false,
        element: <Login />,
      },
    ],
  },

  {
    key: "main",
    path: "/",
    name: "Main",
    menu: false,
    element: (
      <ProtectedRoutes>
        <MainLayout />
      </ProtectedRoutes>
    ),
    children: [
      {
        key: "partsCatalog",
        path: "/content/parts-catalog",
        name: "partsCatalog",
        menu: true,
        element: <PartsCatalog />,
      },
      {
        key: "serviceShopManual",
        path: "/content/shop-manual",
        name: "serviceShopManual",
        menu: true,
        element: <ServiceShopManual />,
      },
      {
        key: "serviceWarrantyManual",
        path: "/content/Warranty-Manual",
        name: "serviceWarrantyManual",
        menu: true,
        element: <ServiceWarrantyManual />,
      },
      {
        key: "serviceOperatorManual",
        path: "/content/operator-manual",
        name: "serviceOperatorManual",
        menu: true,
        element: <ServiceOperatorManual />,
      },


      {
        key: "diagnostic",
        path: "/content/diagnostic",
        name: "diagnostic",
        menu: true,
        element: <Diagnostic />,
      },
      {
        key: "servicesbulletin",
        path: "/content/services-bulletin",
        name: "servicesbulletin",
        menu: true,
        element: <ServicesBulletin />,
      },
      {
        key: "training",
        path: "/content/training",
        name: "training",
        menu: true,
        element: <Training1 />,
      },

      {
        key: "editor",
        path: "/content/editor",
        name: "editor",
        menu: true,
        element: <Editor />,
      },

      {
        key: "notfound",
        path: "*",
        name: "Not Found",
        menu: false,
        element: <NotFound />,
      },
    ],
  },
];
