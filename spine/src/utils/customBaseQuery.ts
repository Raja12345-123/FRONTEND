//Alert
import toast from "react-hot-toast";

//Redux
import { setIsAuthenticated } from "@/redux/slice/state/auth/authSlice";
import { fetchBaseQuery, type BaseQueryFn } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: `${import.meta.env.VITE_API_BASE_URL}`,
  credentials: "include",
  prepareHeaders: (headers) => {
    const access_token = localStorage.getItem("access_token");
    if (access_token) {
      headers.set("Authorization", `Bearer ${access_token}`);
    }
    if (!headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }

    return headers;
  },
});

// wrapper to handle 401 errors and retry logic
export const customBaseQuery: BaseQueryFn<any, unknown, unknown> = async (
  args,
  api,
  extraOptions
) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result?.error?.status === 401) {
    const access_token = localStorage.getItem("access_token");

    try {
      // refresh token call
      const refreshRes = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/parts/refresh-token`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${access_token}`,
          },
        }
      );

      const data = await refreshRes.json();

      if (refreshRes.status === 200 && data.role === "Dealer") {
        localStorage.setItem("role", data.role);
        localStorage.setItem("access_token", data.access_token);
        api.dispatch(setIsAuthenticated(true));

        // retry original call
        result = await baseQuery(args, api, extraOptions);
      } else {
        toast.error("Session expired. Please login again.");
        api.dispatch(setIsAuthenticated(false));
        localStorage.clear();
      }
    } catch {
      toast.error("Session expired. Please login again.");
      api.dispatch(setIsAuthenticated(false));
      localStorage.clear();
    }
  }

  return result;
};
