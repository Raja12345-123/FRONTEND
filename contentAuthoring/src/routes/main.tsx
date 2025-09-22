import { lazy } from "react";

//Layouts
export const AuthLayout = lazy(() => import("@/pages/auth/layout"));
export const MainLayout = lazy(() => import("@/pages/MainLayout"));

//Auth Pages
export const Login = lazy(() => import("@/pages/auth/pages/login/index"));

//Parts Pages
export const PartsCatalog = lazy(
  () => import("@/pages/parts/pages/partsCatalog")
);

//Service Pages
export const ServiceShopManual = lazy(
  () => import("@/pages/service/pages/shopManual")
);
export const ServiceOperatorManual = lazy(
  () => import("@/pages/service/pages/operatorManual")
);
export const ServiceWarrantyManual = lazy(
  () => import("@/pages/service/pages/WarrantyManual")
);

//Diagnostics Pages
export const Diagnostic = lazy(() => import("@/pages/diagnostics/pages/diagnostic"));
export const ServicesBulletin = lazy(() => import("@/pages/diagnostics/pages/servicesbulletin"));

//Training Pages

export const Training1 = lazy(() => import("@/pages/training/pages/training1"));

//Editor
export const Editor = lazy(() => import("@/components/core/editor"));

