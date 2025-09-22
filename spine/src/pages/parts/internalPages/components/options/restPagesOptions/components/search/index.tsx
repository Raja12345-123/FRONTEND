//UI Components
import { Input } from "@/components/ui/input";

//Icons
import { Search, X, Loader2 } from "lucide-react";

// Redux
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store/store";
import {
  applyGlobalSearch,
  clearAllFilters,
  setDownloadAndPrintData,
} from "@/redux/slice/state/parts/partsSlice";
import { usePostPartsAdvanceSearchMutation } from "@/redux/slice/api/parts/partsApiSlice";

// React
import { useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router";
import toast from "react-hot-toast";

const SearchField = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  // Get search state from Redux
  const { searchQuery, isSearchActive } = useSelector(
    (state: RootState) => state.parts
  );

  // Local state
  const [inputValue, setInputValue] = useState(searchQuery || "");
  const [isSearching, setIsSearching] = useState(false);

  // API mutation hook
  const [postPartsAdvanceSearch] = usePostPartsAdvanceSearchMutation();

  // Check if current route is advance-search-result
  const isAdvanceSearchRoute =
    location.pathname === "/parts/advance-search-result";

  // Get search criteria from location state
  const searchCriteria = location.state?.searchCriteria;

  // Define valid search field type
  type SearchField =
    | "part_no"
    | "part_description"
    | "chassis_no"
    | "registration_no"
    | "fert_no";

  // Determine which field to search based on what's available in searchCriteria
  const getSearchField = (): SearchField => {
    if (!searchCriteria) return "part_no"; // Default fallback

    // Priority order for which field to use for search
    if (searchCriteria.partNumber) return "part_no";
    if (searchCriteria.partDescription) return "part_description";
    if (searchCriteria.chessis) return "chassis_no";
    if (searchCriteria.registration) return "registration_no";
    if (searchCriteria.fert) return "fert_no";

    // Default to part_no if nothing specific is found
    return "part_no";
  };

  // API call function with only the search input value
  const fetchAdvanceSearchData = async (searchTerm: string) => {
    if (!searchCriteria) {
      console.error("No search criteria found");
      toast.error("No search criteria found");
      return;
    }

    const searchField = getSearchField();

    try {
      // Create payload with only the search term in the appropriate field
      const searchPayload = {
        chassis_no: "",
        fert_no: "",
        registration_no: "",
        division: {
          div_id: Number(searchCriteria?.division) || 0,
          emission_id: Number(searchCriteria?.emission) || 0,
          app_id: Number(searchCriteria?.application) || 0,
          model_id: Number(searchCriteria?.model) || 0,
          fert_id: Number(searchCriteria?.fertList) || 0,
        },
        part_no: "",
        part_description: "",
      };

      // Set only the search term in the appropriate field
      searchPayload[searchField] = searchTerm;

      const response = await postPartsAdvanceSearch({
        data: searchPayload,
        page: 1,
        limit: 1000, // Get all results for search filtering
      }).unwrap();

      // Update Redux store with the API response data
      dispatch(setDownloadAndPrintData(response?.data || []));

      return response?.data || [];
    } catch (error) {
      console.error("API Error:", error);
      toast.error("Failed to fetch search results");
      return [];
    }
  };

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce(async (searchTerm: string) => {
      if (isAdvanceSearchRoute && searchTerm.length > 0) {
        // Call API for advance search route
        setIsSearching(true);
        try {
          await fetchAdvanceSearchData(searchTerm);
          // Apply global search to the API data
          dispatch(applyGlobalSearch(searchTerm));
        } catch (error) {
          console.error("Search failed:", error);
        } finally {
          setIsSearching(false);
        }
      } else {
        // Normal search functionality for other routes
        dispatch(applyGlobalSearch(searchTerm));
        setIsSearching(false);
      }
    }, 300),
    [dispatch, isAdvanceSearchRoute, location.pathname, searchCriteria]
  );

  // Sync local state with Redux state
  useEffect(() => {
    setInputValue(searchQuery || "");
  }, [searchQuery]);

  // Handle input change with debouncing
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (value.length > 0) {
      setIsSearching(true);
    }

    debouncedSearch(value);
  };

  // Handle clear search
  const handleClearSearch = () => {
    setInputValue("");
    setIsSearching(false);
    dispatch(clearAllFilters());
  };

  // Handle key press events
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      handleClearSearch();
    }
    if (e.key === "Enter") {
      // Trigger immediate search on Enter
      if (isAdvanceSearchRoute && inputValue.length > 0) {
        setIsSearching(true);
        fetchAdvanceSearchData(inputValue).finally(() => {
          setIsSearching(false);
          dispatch(applyGlobalSearch(inputValue));
        });
      } else {
        setIsSearching(false);
        dispatch(applyGlobalSearch(inputValue));
      }
    }
  };

  // Get placeholder text based on search field
  const getPlaceholder = () => {
    if (!isAdvanceSearchRoute) return "Search across all fields...";

    const searchField = getSearchField();
    const fieldNames: Record<SearchField, string> = {
      part_no: "part number",
      part_description: "part description",
      chassis_no: "chassis number",
      registration_no: "registration number",
      fert_no: "fert number",
    };

    return `Search by ${fieldNames[searchField]}...`;
  };

  // Get field display name for indicator
  // const getFieldDisplayName = () => {
  //   const searchField = getSearchField();
  //   const fieldNames: Record<SearchField, string> = {
  //     part_no: "part number",
  //     part_description: "part description",
  //     chassis_no: "chassis number",
  //     registration_no: "registration number",
  //     fert_no: "fert number",
  //   };

  //   return fieldNames[searchField];
  // };

  return (
    <section className="md:w-full">
      <div className="relative">
        {/* Search input box */}
        <Input
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyPress}
          placeholder={getPlaceholder()}
          className={`w-90 py-6 md:py-5 border-2 md:w-full pr-12 transition-colors duration-200 ${
            isSearchActive
              ? "border-primary bg-blue-50/30"
              : "border-gray-300 hover:border-gray-400"
          }`}
        />

        {/* Search/Clear/Loading Icon */}
        <div className="absolute top-[50%] translate-y-[-50%] right-2 z-10">
          {isSearching ? (
            <Loader2 className="text-primary w-5 h-5 md:w-4 md:h-4 animate-spin" />
          ) : inputValue.length > 0 || isSearchActive ? (
            <button
              onClick={handleClearSearch}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
              title="Clear search (Esc)"
            >
              <X className="text-gray-500 hover:text-primary w-5 h-5 md:w-4 md:h-4" />
            </button>
          ) : (
            <Search className={`w-6 h-6 md:w-5 md:h-5 `} />
          )}
        </div>
      </div>
    </section>
  );
};

// Debounce utility function
function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export default SearchField;
