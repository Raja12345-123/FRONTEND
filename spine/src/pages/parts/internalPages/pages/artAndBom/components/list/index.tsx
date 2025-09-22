import { useEffect, useState, useMemo, useRef, useCallback } from "react";
import toast from "react-hot-toast";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

// UI Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Assets
import minus from "@/assets/icons/accordionMinus.svg";
import plus from "@/assets/icons/accordionPlus.svg";
import noImageAvailable from "@/assets/images/noImageAvailable.png";

// Redux
import {
  usePostPartsAdvanceSearchAggregateListMutation,
  usePostPartsAggregateSearchMutation,
  usePostPartsAssemblyListMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import {
  setAllAggregates,
  setAllAssemblies,
  setSelectedAggregate,
  setSelectedAssembly,
  setCurrentAggregateIndex,
  setCurrentAssemblyIndex,
  setOpenAccordion,
  setIsNavigationLoading,
  clearUrls,
} from "@/redux/slice/state/parts/navigationSlice";
import {
  setHighlightParts,
  setCanvasReset,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";

// Utility Functions
const debounce = (func: Function, delay: number) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

const safeLocalStorageGet = (key: string, defaultValue: any = null) => {
  try {
    return localStorage.getItem(key) || defaultValue;
  } catch (error) {
    console.warn(`Failed to access localStorage for key: ${key}`, error);
    return defaultValue;
  }
};

const safeJSONParse = (str: string, defaultValue: any = {}) => {
  try {
    return JSON.parse(str);
  } catch (error) {
    console.warn("Failed to parse JSON:", error);
    return defaultValue;
  }
};

interface ListProps {
  onBomUpdate: (requestBody: any, signal?: AbortSignal) => Promise<any>;
}

const List = ({ onBomUpdate }: ListProps) => {
  const location = useLocation();
  const dispatch = useDispatch();

  // Navigation state
  const {
    allAggregates,
    allAssemblies,
    selectedAggregate,
    selectedAssembly,
    openAccordion,
    isNavigationLoading,
  } = useSelector((state: RootState) => state.navigation);

  // Refs to prevent excessive API calls
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const currentRequestRef = useRef<AbortController | null>(null);
  const hasInitializedRef = useRef(false);
  const lastAggregateRequestRef = useRef<string>("");

  // Local state
  const [isLoading, setIsLoading] = useState(false);

  // Stable memoized values to prevent unnecessary re-renders
  const stableInitialState = useMemo(() => {
    const assemblyRequestBody = location.state?.assemblyRequestBody;
    return {
      initialAggCode: assemblyRequestBody?.agg_code,
      initialAssemblyCode: assemblyRequestBody?.assembly_code,
      assemblyRequestBody: assemblyRequestBody,
    };
  }, [location.state?.assemblyRequestBody]);

  // Stable search parameters - only calculated once on mount
  const stableSearchParams = useMemo(() => {
    const selectedTab = safeLocalStorageGet("selectedTab");
    const searchSelection = safeJSONParse(
      safeLocalStorageGet("searchSelection", "{}")
    );

    return {
      selectedTab,
      searchSelection,
    };
  }, []); // Empty dependency array - only calculated once

  const aggregateRequestBody = useMemo(() => {
    if (stableSearchParams.selectedTab === "aggregate") {
      return {
        div_id: Number(stableSearchParams.searchSelection.division) || 0,
        emission_id: Number(stableSearchParams.searchSelection.emission) || 0,
        app_id: Number(stableSearchParams.searchSelection.application) || 0,
        model_id: Number(stableSearchParams.searchSelection.model) || 0,
        fert_id: Number(stableSearchParams.searchSelection.fertList) || 0,
      };
    }
    return stableInitialState.assemblyRequestBody || {};
  }, [stableSearchParams, stableInitialState]);

  // API hooks - stable references
  const [postPartsAdvanceSearchAggregateList] =
    usePostPartsAdvanceSearchAggregateListMutation();
  const [postPartsAggregateSearch] = usePostPartsAggregateSearchMutation();
  const [postPartsAssemblyList, { isLoading: isAssemblyListLoading }] =
    usePostPartsAssemblyListMutation();

  // Stable utility functions
  const scrollToAggregate = useCallback((aggCode: string) => {
    if (!scrollContainerRef.current) return;

    const targetElement = scrollContainerRef.current.querySelector(
      `[data-agg-code="${aggCode}"]`
    );

    if (targetElement) {
      setTimeout(() => {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "center",
          inline: "nearest",
        });
      }, 100);
    }
  }, []);

  const buildPayload = useCallback(
    (aggregate: any) => {
      return stableSearchParams.selectedTab === "aggregate"
        ? {
            fert_no: aggregate.fert_no,
            agg_code: String(aggregate.agg_code),
          }
        : {
            [aggregate.search_type]: aggregate.identifier,
            agg_code: String(aggregate.agg_code),
          };
    },
    [stableSearchParams.selectedTab]
  );

  const buildBomRequestBody = useCallback(
    (aggregate: any, assemblyCode: string) => {
      return stableSearchParams.selectedTab === "aggregate"
        ? {
            fert_no: aggregate.fert_no,
            assembly_code: assemblyCode,
          }
        : {
            [aggregate.search_type]: aggregate.identifier,
            assembly_code: assemblyCode,
          };
    },
    [stableSearchParams.selectedTab]
  );

  // Clear BOM and Art components
  const clearBomAndArt = useCallback(() => {
    // Clear BOM data
    dispatch(setHighlightParts([]));

    // Clear URLs for Art component
    dispatch(clearUrls());

    // Reset canvas
    dispatch(setCanvasReset());
  }, [dispatch]);

  // Stable debounced BOM update
  const debouncedBomUpdate = useMemo(() => {
    return debounce(async (bomRequestBody: any) => {
      // Cancel ongoing requests
      if (currentRequestRef.current) {
        currentRequestRef.current.abort();
      }

      const abortController = new AbortController();
      currentRequestRef.current = abortController;

      try {
        const result = await onBomUpdate(
          bomRequestBody,
          abortController.signal
        );

        // If the BOM fetch returned error or no data, deselect the assembly
        if (
          result?.error ||
          !result?.data?.parts ||
          result.data.parts.length === 0
        ) {
          dispatch(setSelectedAssembly(null));
        }
      } catch (error: any) {
        if (error?.name !== "AbortError") {
          console.error("BOM update failed:", error);
          dispatch(setSelectedAssembly(null));
        }
      } finally {
        currentRequestRef.current = null;
      }
    }, 300);
  }, [onBomUpdate, dispatch]);

  // Fetch aggregates with request deduplication
  const fetchAggregates = useCallback(async () => {
    if (
      !aggregateRequestBody ||
      Object.keys(aggregateRequestBody).length === 0
    ) {
      toast.error("No search criteria found");
      return;
    }

    // Prevent duplicate requests
    const requestKey = JSON.stringify(aggregateRequestBody);
    if (lastAggregateRequestRef.current === requestKey) {
      return;
    }
    lastAggregateRequestRef.current = requestKey;

    setIsLoading(true);
    try {
      const isAdvanceSearch =
        stableSearchParams.selectedTab === "advance" ||
        stableSearchParams.selectedTab === "graphical";
      const apiCall = isAdvanceSearch
        ? postPartsAdvanceSearchAggregateList
        : postPartsAggregateSearch;

      const response = await apiCall(aggregateRequestBody).unwrap();
      dispatch(setAllAggregates(response?.data || []));
    } catch (error) {
      toast.error("Failed to fetch aggregates");
      dispatch(setAllAggregates([]));
    } finally {
      setIsLoading(false);
    }
  }, [
    aggregateRequestBody,
    stableSearchParams.selectedTab,
    postPartsAdvanceSearchAggregateList,
    postPartsAggregateSearch,
    dispatch,
  ]);

  // Initialize defaults with proper guards
  const initializeDefaults = useCallback(async () => {
    if (
      allAggregates.length === 0 ||
      hasInitializedRef.current ||
      !stableInitialState.initialAggCode
    ) {
      return;
    }

    hasInitializedRef.current = true;

    try {
      const defaultAggregate = allAggregates.find(
        (agg: any) =>
          String(agg.agg_code) === String(stableInitialState.initialAggCode)
      );

      if (!defaultAggregate) {
        return;
      }

      // Set selected aggregate
      dispatch(setSelectedAggregate(defaultAggregate));
      const aggregateIndex = allAggregates.findIndex(
        (agg: any) =>
          String(agg.agg_code) === String(stableInitialState.initialAggCode)
      );
      dispatch(setCurrentAggregateIndex(aggregateIndex));
      dispatch(setOpenAccordion(`item-${defaultAggregate.agg_code}`));

      // Fetch assemblies
      const payload = buildPayload(defaultAggregate);
      const response = await postPartsAssemblyList(payload).unwrap();
      dispatch(setAllAssemblies(response.data));

      // Set default assembly if available
      if (stableInitialState.initialAssemblyCode && response.data.length > 0) {
        const defaultAssembly = response.data.find((assembly: any) => {
          const assemblyCode = assembly.assembly_name.split("[")[0].trim();
          return assemblyCode === stableInitialState.initialAssemblyCode;
        });

        if (defaultAssembly) {
          dispatch(setSelectedAssembly(defaultAssembly));
          const assemblyIndex = response.data.findIndex(
            (assembly: any) =>
              assembly.assembly_name === defaultAssembly.assembly_name
          );
          dispatch(setCurrentAssemblyIndex(assemblyIndex));
        }
      }
    } catch (error) {
      console.error("Initialization error:", error);
    }
  }, [
    allAggregates.length,
    stableInitialState.initialAggCode,
    stableInitialState.initialAssemblyCode,
    dispatch,
    buildPayload,
    postPartsAssemblyList,
  ]);

  // UPDATED: Handle accordion changes with BOM/Art clearing
  const handleAccordionChange = useCallback(
    async (val: string) => {
      const aggCode = val.replace("item-", "");
      const aggregate = allAggregates.find(
        (agg: any) => String(agg.agg_code) === aggCode
      );

      if (!aggregate) return;

      // CLEAR BOM AND ART COMPONENTS IMMEDIATELY
      clearBomAndArt();

      // Update state
      dispatch(setSelectedAggregate(aggregate));
      dispatch(setSelectedAssembly(null)); // Clear selected assembly
      dispatch(setOpenAccordion(val));

      const aggregateIndex = allAggregates.findIndex(
        (agg: any) => String(agg.agg_code) === aggCode
      );
      dispatch(setCurrentAggregateIndex(aggregateIndex));
      dispatch(setCurrentAssemblyIndex(-1));

      // Fetch assemblies
      try {
        dispatch(setIsNavigationLoading(true));
        const payload = buildPayload(aggregate);
        const response = await postPartsAssemblyList(payload).unwrap();
        dispatch(setAllAssemblies(response.data));
      } catch (error) {
        console.error("Error fetching assemblies:", error);
      } finally {
        dispatch(setIsNavigationLoading(false));
      }
    },
    [
      allAggregates,
      dispatch,
      buildPayload,
      postPartsAssemblyList,
      clearBomAndArt,
    ]
  );

  // UPDATED: Handle assembly click to load BOM/Art data
  const handleAssemblyClick = useCallback(
    (assembly: any) => {
      // First clear everything
      clearBomAndArt();

      // Update state
      dispatch(setCurrentAssemblyIndex(-1));
      dispatch(setSelectedAssembly(assembly));

      const assemblyIndex = allAssemblies.findIndex(
        (a: any) => a.assembly_name === assembly.assembly_name
      );
      dispatch(setCurrentAssemblyIndex(assemblyIndex));

      // NOW trigger BOM update to load new data
      if (selectedAggregate) {
        const assembly_code = assembly.assembly_name.split("[")[0].trim();
        const bomRequestBody = buildBomRequestBody(
          selectedAggregate,
          assembly_code
        );
        debouncedBomUpdate(bomRequestBody);
      }
    },
    [
      allAssemblies,
      selectedAggregate,
      dispatch,
      buildBomRequestBody,
      debouncedBomUpdate,
      clearBomAndArt,
    ]
  );

  // Effects with proper dependencies and guards
  useEffect(() => {
    fetchAggregates();
  }, [fetchAggregates]);

  useEffect(() => {
    if (allAggregates.length > 0 && !hasInitializedRef.current) {
      initializeDefaults();
    }
  }, [allAggregates.length, initializeDefaults]);

  useEffect(() => {
    if (selectedAggregate?.agg_code && openAccordion) {
      const timeoutId = setTimeout(() => {
        scrollToAggregate(String(selectedAggregate.agg_code));
      }, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [selectedAggregate?.agg_code, openAccordion, scrollToAggregate]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (currentRequestRef.current) {
        currentRequestRef.current.abort();
      }
    };
  }, []);

  // Computed values
  const isAnyLoading =
    isLoading || isAssemblyListLoading || isNavigationLoading;

  // Render functions
  // const renderLoadingState = useCallback(
  //   () => (
  //     <div className="absolute inset-0 flex items-center justify-center bg-white/70 z-10">
  //       <h1 className="text-md text-center text-muted-foreground italic">
  //         Loading aggregates...
  //       </h1>
  //     </div>
  //   ),
  //   []
  // );

  const renderAssemblyContent = useCallback(() => {
    if (isAssemblyListLoading) {
      return (
        <div className="flex items-center justify-center py-4">
          <p className="text-sm text-gray-500 italic">Loading assemblies...</p>
        </div>
      );
    }

    if (allAssemblies.length === 0) {
      return (
        <p className="text-sm text-gray-500 px-2 italic">
          No Assemblies available.
        </p>
      );
    }

    return allAssemblies.map((assembly, index) => {
      const isSelected =
        selectedAssembly?.assembly_name === assembly.assembly_name;

      return (
        <div
          key={`${assembly.assembly_name}-${index}`}
          className={`flex items-center gap-2 px-2 py-1 cursor-pointer hover:bg-accent rounded-sm transition-colors ${
            isSelected ? "font-bold text-secondary" : ""
          } ${isAnyLoading ? "cursor-not-allowed hover:bg-transparent" : ""}`}
          onClick={() => !isAnyLoading && handleAssemblyClick(assembly)}
        >
          <p className="truncate w-full text-sm text-gray-700 overflow-hidden text-ellipsis whitespace-nowrap">
            {index + 1}. {assembly.assembly_name}
          </p>
        </div>
      );
    });
  }, [
    allAssemblies,
    selectedAssembly?.assembly_name,
    isAnyLoading,
    handleAssemblyClick,
    isAssemblyListLoading,
  ]);

  const renderAggregateItem = useCallback(
    (item: any, index: number) => {
      const itemValue = `item-${item.agg_code}`;
      const isOpen = openAccordion === itemValue;
      const isAggregateSelected = selectedAggregate?.agg_code === item.agg_code;

      return (
        <AccordionItem
          key={`${item.agg_code}-${index}`}
          value={itemValue}
          data-agg-code={item.agg_code}
        >
          <AccordionTrigger
            className={`justify-between items-center gap-3 text-md no-underline hover:no-underline cursor-pointer [&>svg]:hidden py-3 md:py-2 ${
              isAggregateSelected ? "font-bold " : ""
            } ${isAnyLoading ? "cursor-not-allowed" : ""}`}
          >
            <div className="flex items-center gap-2">
              <img
                src={
                  item.file_name === null ? noImageAvailable : item.signed_url
                }
                alt=""
                className="w-8 shrink-0"
              />
              <span className="truncate w-full block text-ellipsis overflow-hidden whitespace-nowrap">
                {item.aggregate_name.length > 15
                  ? `${item.aggregate_name.toUpperCase().slice(0, 15)}...`
                  : item.aggregate_name.toUpperCase()}
              </span>
            </div>
            <img
              src={isOpen ? minus : plus}
              alt="arrow"
              className="w-5 h-5 transition-transform duration-200"
            />
          </AccordionTrigger>
          <AccordionContent>{renderAssemblyContent()}</AccordionContent>
        </AccordionItem>
      );
    },
    [
      openAccordion,
      selectedAggregate?.agg_code,
      isAnyLoading,
      renderAssemblyContent,
    ]
  );

  return (
    <div
      ref={scrollContainerRef}
      className={`px-1 h-full overflow-y-auto scrollable-container transition-opacity duration-200 ${
        isAnyLoading ? "opacity-50 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* {isLoading && renderLoadingState()} */}

      <Accordion
        type="single"
        collapsible
        className="w-full"
        value={openAccordion}
        onValueChange={handleAccordionChange}
      >
        {allAggregates.map(renderAggregateItem)}
      </Accordion>
    </div>
  );
};

export default List;
