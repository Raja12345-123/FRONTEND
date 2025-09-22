import { ReactNode, useEffect, useState } from "react";

//Routing
import { Navigate } from "react-router-dom";

//Global Component
import PageLoader from "@/components/core/loader/pageLoader";

//Redux
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

//Types
interface PublicRoutesProps {
  children: ReactNode;
}

export const PublicRoutes = ({ children }: PublicRoutesProps) => {
  const dispatch = useDispatch();
  // const location = useLocation();
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated // get auth state
  );
  const [isLoading, setIsLoading] = useState(true); // loader state

  useEffect(() => {
    const token = localStorage.getItem("access_token");
    const role = localStorage.getItem("role");

    if (token && role === "Dealer") {
      dispatch(setIsAuthenticated(true)); // set auth true
    } else {
      dispatch(setIsAuthenticated(false)); // set auth false
    }

    setIsLoading(false); // stop loader
  }, [dispatch]);

  if (isLoading) {
    return <PageLoader />; // show loader
  }

  if (isAuthenticated) {
    // const from = location.state?.from?.pathname || "/home"; // get previous route
    return <Navigate to={"/home"} />; // redirect if auth
  }

  return <>{children}</>; // show public content
};
