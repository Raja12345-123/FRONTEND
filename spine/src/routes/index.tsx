//Routing
import { Routes, Route } from "react-router-dom";

//Type
import { IRoute } from "@/types/routing";

//Pages
import { pages } from "./route";

//Error Page
import { NotFound } from "@/pages/error";

// render a route + its children
const renderRoute = (route: IRoute): React.ReactNode => {
  return (
    <Route key={route.key} path={route.path} element={route.element}>
      {route.children?.map(renderRoute)}
    </Route>
  );
};

// main route structure
export const AppRoutes = () => {
  return (
    <Routes>
      {pages.map(renderRoute)} {/* fallback for unmatched routes */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
