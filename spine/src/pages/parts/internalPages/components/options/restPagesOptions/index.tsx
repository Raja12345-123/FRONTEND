//Routing
import { useLocation } from "react-router";

//Components
import SearchField from "./components/search";
import Download from "./components/download";
import Result from "./components/result";

const RestPagesOptions = () => {
  const { pathname } = useLocation(); // Current route path
  const path = pathname.split("/").pop(); // Extract last segment

  const location = useLocation();
  const previousPath = location.state?.from; // Track previous route

  return (
    <div className="flex justify-between items-center w-full md:flex-col-reverse md:gap-4 md:items-end">
      {/* Conditional render for non-fert routes */}
      {path !== "advance-search-result" ? (
        <>
          <SearchField />
          {/* Show download only if navigated from fert */}
          {path === "aggregate" &&
            previousPath === "/parts/advance-search-result" && <Download />}
        </>
      ) : (
        <>
          {/* Fert-specific result and search */}
          <Result />
          <SearchField />
        </>
      )}
    </div>
  );
};

export default RestPagesOptions;
