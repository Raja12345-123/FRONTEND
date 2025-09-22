//Assets
import noImageAvailable from "@/assets/images/noImageAvailable.png";

//Routing
import { useLocation, useNavigate } from "react-router";
import { useEffect } from "react";

// Redux
import { useDispatch, useSelector } from "react-redux";
import {
  setDownloadAndPrintData,
  setIsDownloadAndPrintLoading,
  clearAllFilters,
  setHighlightParts,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";

import { Skeleton } from "@/components/ui/skeleton";

const AggregateAndAssemblyList = ({
  apiData,
  isLoading = false,
}: {
  apiData: any[];
  isLoading?: boolean;
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname.split("/").pop();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setHighlightParts([]));
  }, []);

  // Get search data from Redux store
  const { filteredData, isSearchActive } = useSelector(
    (state: RootState) => state.parts
  );

  // Helper function to safely convert to uppercase
  const safeToUpperCase = (value: any): string => {
    if (value === null || value === undefined) {
      return "";
    }
    return String(value).toUpperCase();
  };

  // Helper function to safely extract assembly code
  const safeExtractAssemblyCode = (assemblyName: any): string => {
    if (!assemblyName) return "";
    const assemblyString = String(assemblyName);
    return assemblyString.split("[")[0].trim();
  };

  // Clear search on route change
  useEffect(() => {
    dispatch(clearAllFilters());
  }, [location.pathname, dispatch]);

  // Update Redux store whenever apiData or isLoading changes
  useEffect(() => {
    dispatch(setDownloadAndPrintData(apiData || []));
  }, [apiData, dispatch]);

  useEffect(() => {
    dispatch(setIsDownloadAndPrintLoading(isLoading));
  }, [isLoading, dispatch]);

  // // Handle aggregate card click
  // const handleAggregateClick = (agg: any) => {
  //   const key =
  //     agg.search_type === "fert_search"
  //       ? "fert_no"
  //       : agg.search_type || "fert_no";
  //   const value = agg.identifier || agg.fert_no;
  //   navigate("/parts/assembly", {
  //     state: {
  //       aggregateRequestBody: {
  //         [key]: value,
  //         agg_code: String(agg.agg_code),
  //       },
  //     },
  //   });
  //   localStorage.setItem(
  //     "requestBody",
  //     JSON.stringify({
  //       [key]: value,
  //       agg_code: String(agg.agg_code),
  //     })
  //   );
  // };

  const selectedTab = localStorage.getItem("selectedTab");

  // // Handle assembly card click
  // const handleAssemblyClick = async (assembly: any) => {
  //   try {
  //     const assembly_code = safeExtractAssemblyCode(assembly.assembly_name);

  //     let requestBody = {};

  //     if (selectedTab === "graphical") {
  //       requestBody = {
  //         ...location.state?.aggregateRequestBody,
  //         fert_no: location.state?.aggregateRequestBody?.fert_no,
  //       };
  //     } else {
  //       requestBody = location.state?.aggregateRequestBody || {};
  //     }

  //     navigate("/parts/bom/", {
  //       state: {
  //         assemblyRequestBody: {
  //           ...requestBody,
  //           assembly_code,
  //         },
  //       },
  //     });

  //     localStorage.setItem(
  //       "requestBody",
  //       JSON.stringify({
  //         ...requestBody,
  //         assembly_code,
  //       })
  //     );
  //   } catch (error) {
  //     console.error("Error handling assembly click:", error);
  //     // Handle the error gracefully - you might want to show a toast or alert
  //   }
  // };

  // Handle aggregate card click
  const handleAggregateClick = (agg: any) => {
    const key =
      agg.search_type === "fert_search"
        ? "fert_no"
        : agg.search_type || "fert_no";
    const value = agg.identifier || agg.fert_no;

    // Store aggregate_name in localStorage as 'secondValue'
    localStorage.setItem("secondValue", JSON.stringify(agg.aggregate_name));

    navigate("/parts/assembly", {
      state: {
        aggregateRequestBody: {
          [key]: value,
          agg_code: String(agg.agg_code),
        },
      },
    });
    localStorage.setItem(
      "requestBody",
      JSON.stringify({
        [key]: value,
        agg_code: String(agg.agg_code),
      })
    );
  };

  // Handle assembly card click
  const handleAssemblyClick = async (assembly: any) => {
    try {
      const assembly_code = safeExtractAssemblyCode(assembly.assembly_name);

      // Store assembly_code in localStorage as 'thirdValue'
      localStorage.setItem("thirdValue", JSON.stringify(assembly_code));

      let requestBody = {};

      if (selectedTab === "graphical") {
        requestBody = {
          ...location.state?.aggregateRequestBody,
          fert_no: location.state?.aggregateRequestBody?.fert_no,
        };
      } else {
        requestBody = location.state?.aggregateRequestBody || {};
      }

      navigate("/parts/bom/", {
        state: {
          assemblyRequestBody: {
            ...requestBody,
            assembly_code,
          },
        },
      });

      localStorage.setItem(
        "requestBody",
        JSON.stringify({
          ...requestBody,
          assembly_code,
        })
      );
    } catch (error) {
      console.error("Error handling assembly click:", error);
      // Handle the error gracefully
    }
  };

  // Get data to display - use filtered data if search is active, otherwise use API data
  const dataToDisplay = isSearchActive ? filteredData : apiData || [];

  // Show all data without filtering for images (REMOVED IMAGE FILTERING)
  const displayData = dataToDisplay;

  return (
    <>
      {/* Show skeleton while loading */}
      {isLoading ? (
        <div className="grid grid-cols-4 gap-4 md:grid-cols-2 sm:grid-cols-1">
          {Array(4)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="space-y-5">
                <Skeleton className="h-[250px] w-full rounded-md" />
                <div className="flex justify-center">
                  <Skeleton className="h-3 w-1/4 " />
                </div>
              </div>
            ))}
        </div>
      ) : (
        <>
          {/* Show search results info if search is active */}
          {isSearchActive && (
            <div className="mb-4 text-sm text-muted-foreground">
              <span>Showing {displayData?.length || 0} results</span>
            </div>
          )}

          {/* Show grid if display data exists */}
          {displayData?.length > 0 ? (
            <section className="grid grid-cols-4 md:grid-cols-3 sm:grid-cols-1 gap-5">
              {displayData?.map((item: any, index: number) => (
                <div
                  className={`border-1 flex flex-col justify-between items-center gap-5 md:gap-4 rounded-lg p-5 md:p-4 cursor-pointer hover:shadow-xs transition-shadow duration-200`}
                  key={`${item.id || index}-${
                    item.agg_code || item.assembly_name || index
                  }`} // Better key for search results
                  onClick={
                    path === "aggregate"
                      ? () => handleAggregateClick(item)
                      : () => handleAssemblyClick(item)
                  }
                >
                  {/* Image - handle missing images with fallback */}
                  <img
                    src={item.signed_url || noImageAvailable}
                    alt={item.file_name || item.image_name || "Image"}
                    className="w-[70%]"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback to noImageAvailable if the image fails to load
                      (e.target as HTMLImageElement).src = noImageAvailable;
                    }}
                  />

                  {/* Title */}
                  <h3 className="text-sm text-center font-semibold transition-all duration-300 hover:text-primary">
                    {path === "aggregate"
                      ? `${item.agg_code || ""}${item.agg_code ? ". " : ""}${
                          safeToUpperCase(item.aggregate_name) || "No Name"
                        }`
                      : safeToUpperCase(item.assembly_name) ||
                        "No Name Available"}
                  </h3>
                </div>
              ))}
            </section>
          ) : (
            // No data fallback
            <div className="h-[50dvh] flex justify-center items-center">
              <div className="text-center space-y-2">
                <div className="text-4xl">{isSearchActive ? "🔍" : "📦"}</div>
                <h1 className="text-md text-muted-foreground italic">
                  {isSearchActive
                    ? "No results found for your search!"
                    : "No data available!"}
                </h1>
                {isSearchActive && (
                  <p className="text-sm text-muted-foreground">
                    Try adjusting your search criteria or clearing filters
                  </p>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default AggregateAndAssemblyList;
