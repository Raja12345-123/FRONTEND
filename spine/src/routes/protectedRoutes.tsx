import { ReactNode } from "react";

//Routing
import { Navigate } from "react-router-dom";

//Global Components
import PageLoader from "@/components/core/loader/pageLoader";

//Hooks
import { useProtected } from "@/hooks/useProtected";

//Redux
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";


//Types
interface ProtectedRoutesProps {
  children: ReactNode;
}

export const ProtectedRoutes = ({ children }: ProtectedRoutesProps) => {
  const { isLoading, role } = useProtected(); // auth check hook
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated // get auth state
  );
  // const location = useLocation(); // for redirect

  if (isLoading) {
    return <PageLoader />; // show loader while checking
  }

  if (!isAuthenticated || role !== "Dealer") {
    // return <Navigate to="/" state={{ from: location }} replace />; // redirect if not valid
    return <Navigate to="/" />; // Redirect unauthorized
  }

  return <>{children}</>; // render protected content
};
