import { useEffect, useState } from "react";

//Routing
import { useLocation } from "react-router-dom";

//Redux
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";
import { useDispatch } from "react-redux";

export const useProtected = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const [isLoading, setIsLoading] = useState(true); // tracks auth check status
  const [role, setRole] = useState<string | null>(null); // stores user role

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("access_token");

      // no token → unauthenticated
      if (!token || token === "undefined" || token === "null") {
        dispatch(setIsAuthenticated(false));
        setRole(null);
        setIsLoading(false);
        return;
      }

      try {
        // call protected API
        const res = await fetch(
          // `/api/protected`,
          `${import.meta.env.VITE_API_BASE_URL}/parts/protected`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await res.json();

        // if valid and role is Dealer
        if (res.status === 200 && data.role === "Dealer") {
          dispatch(setIsAuthenticated(true));
          setRole(data.role);
          localStorage.setItem("role", data.role);
        } else {
          // invalid response → unauthenticate
          dispatch(setIsAuthenticated(false));
          localStorage.removeItem("access_token");
          localStorage.removeItem("role");
          setRole(null);
        }
      } catch (err) {
        // API failure → unauthenticate
        dispatch(setIsAuthenticated(false));
        localStorage.removeItem("access_token");
        localStorage.removeItem("role");
        setRole(null);
      } finally {
        setIsLoading(false); // done checking
      }
    };

    // small delay to avoid race conditions
    const timeout = setTimeout(() => {
      checkAuth();
    }, 150);

    return () => clearTimeout(timeout);
  }, [dispatch, location]);

  return { isLoading, role }; // expose loading + role
};
