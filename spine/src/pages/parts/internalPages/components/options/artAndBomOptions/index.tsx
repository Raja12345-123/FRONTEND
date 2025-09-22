import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import toast from "react-hot-toast";

// Components
import ApiLoader from "@/components/core/loader/apiLoader";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Modal from "./component/modal";
import AggregateNavigation from "./component/navigation/aggregate";
import AssemblyNavigation from "./component/navigation/assembly";

// Icons
import {
  ChevronDown,
  Eye,
  EyeOff,
  FilePenLine,
  Info,
  MapPin,
  Printer,
  Table,
} from "lucide-react";

// Hooks
import { usePrint } from "@/hooks/usePrint";
import useExcelDownload from "@/hooks/useExcelDownload";

// Redux
import {
  usePostPartsAssemblyGroupInfoListMutation,
  usePostPartsAssemblyWhereUsedListMutation,
  usePostPartsAggregateSearchMutation,
  usePostPartsAdvanceSearchAggregateListMutation,
  usePostPartsBomDetailsMutation,
  usePostPartsAssemblyListMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import {
  setCanvasReset,
  setHideList,
  setSelectedView,
} from "@/redux/slice/state/parts/partsSlice";
import {
  setAllAggregates,
  setAllAssemblies,
  setBomData,
  setSelectedAggregate,
  setSelectedAssembly,
  setCurrentAggregateIndex,
  setCurrentAssemblyIndex,
  setIsNavigationLoading,
  setSearchParameters,
  clearUrls,
  setSvgUrl,
  setGblUrl,
} from "@/redux/slice/state/parts/navigationSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

// Utility Functions
const debounce = (func: Function, delay: number) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

const safeLocalStorageGet = (key: string, defaultValue: string = "") => {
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

const ArtAndBomOptions = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { print } = usePrint();
  const { downloadExcel, isDownloading: isExcelDownloading } =
    useExcelDownload();

  const { assemblyRequestBody } = location.state || {};
  const selectedTab = useMemo(
    () => safeLocalStorageGet("selectedTab", "aggregate"),
    []
  );

  // Refs
  const currentRequestRef = useRef<AbortController | null>(null);
  const initializationRef = useRef(false);

  // Redux state
  const htmlMap = useSelector((state: RootState) => state.global.printHtml);
  const { selectedView, hideList } = useSelector((state: any) => state.parts);
  const { bomData, selectedAggregate, selectedAssembly } = useSelector(
    (state: RootState) => state.navigation
  );

  // Local state
  const [isInitialized, setIsInitialized] = useState(false);
  const [groupInfoData, setGroupInfoData] = useState<any[]>([]);
  const [whereUsedData, setWhereUsedData] = useState<any[]>([]);

  // API hooks
  const apiHooks = {
    postPartsAggregateSearch: usePostPartsAggregateSearchMutation()[0],
    postPartsAdvanceSearchAggregateList:
      usePostPartsAdvanceSearchAggregateListMutation()[0],
    postPartsBomDetails: usePostPartsBomDetailsMutation()[0],
    postPartsAssemblyList: usePostPartsAssemblyListMutation()[0],
    postPartsAssemblyGroupInfoList:
      usePostPartsAssemblyGroupInfoListMutation()[0],
    postPartsAssemblyWhereUsedList:
      usePostPartsAssemblyWhereUsedListMutation()[0],
  };

  // Memoized search parameters
  const searchParameters = useMemo(() => {
    if (selectedTab !== "aggregate") return assemblyRequestBody;

    const searchSelection = safeJSONParse(
      safeLocalStorageGet("searchSelection")
    );
    return {
      div_id: Number(searchSelection.division) || 0,
      emission_id: Number(searchSelection.emission) || 0,
      app_id: Number(searchSelection.application) || 0,
      model_id: Number(searchSelection.model) || 0,
      fert_id: Number(searchSelection.fertList) || 0,
    };
  }, [assemblyRequestBody, selectedTab]);

  // Stable assembly request body
  const stableAssemblyRequestBody = useMemo(() => {
    if (!assemblyRequestBody) return null;
    const { chassis_no, assembly_code, agg_code, ...rest } =
      assemblyRequestBody;
    return { chassis_no, assembly_code, agg_code, ...rest };
  }, [
    assemblyRequestBody?.chassis_no,
    assemblyRequestBody?.assembly_code,
    assemblyRequestBody?.agg_code,
  ]);

  // API call helper with error handling
  const safeApiCall = useCallback(
    async (apiFunction: any, payload: any, errorMessage: string) => {
      if (!apiFunction || typeof apiFunction !== "function") {
        toast.error(`${errorMessage} - API service not available`);
        return null;
      }

      try {
        const mutationResult = apiFunction(payload);
        if (!mutationResult || typeof mutationResult.unwrap !== "function") {
          console.error("Invalid mutation result");
          return null;
        }

        const response = await mutationResult.unwrap();
        return response?.data || [];
      } catch (error) {
        console.error(`${errorMessage}:`, error);
        // toast.error(errorMessage);
        return null;
      }
    },
    []
  );

  // BOM update with URL generation
  const updateBomWithUrls = useCallback(
    (bomResponse: any, assemblyCode: string) => {
      const partsData = bomResponse.parts || [];
      dispatch(setBomData(partsData));

      // Handle SVG URL
      const svgUrl =
        bomResponse.svgUrl ||
        bomResponse.svg_url ||
        `/api/svg/${assemblyCode}?t=${Date.now()}`;
      dispatch(setSvgUrl(svgUrl));

      // Handle GLB URL
      const glbUrl =
        bomResponse.gblUrl ||
        bomResponse.glb_url ||
        bomResponse.threeDUrl ||
        `/api/glb/${assemblyCode}?t=${Date.now()}`;
      dispatch(setGblUrl(glbUrl));

      // Trigger canvas reset
      setTimeout(() => dispatch(setCanvasReset()), 100);
    },
    [dispatch]
  );

  // Debounced BOM update
  const debouncedBomUpdate = useCallback(
    debounce(async (bomRequestBody: any) => {
      // Cancel ongoing requests
      if (currentRequestRef.current) {
        currentRequestRef.current.abort();
      }

      const abortController = new AbortController();
      currentRequestRef.current = abortController;

      try {
        // Clear visual components
        dispatch(clearUrls());
        dispatch(setCanvasReset());

        const response = await safeApiCall(
          apiHooks.postPartsBomDetails,
          bomRequestBody,
          "Failed to fetch BOM data"
        );

        if (response) {
          updateBomWithUrls(response, bomRequestBody.assembly_code);
          return { data: response };
        }
      } catch (error: any) {
        if (error?.name !== "AbortError") {
          dispatch(setSelectedAssembly(null));
        }
        throw error;
      } finally {
        currentRequestRef.current = null;
      }
    }, 300),
    [apiHooks.postPartsBomDetails, dispatch, safeApiCall, updateBomWithUrls]
  );

  // Fetch aggregates
  const fetchAllAggregates = useCallback(async () => {
    if (!searchParameters) return [];

    const isAdvanceSearch =
      selectedTab === "advance" || selectedTab === "graphical";
    const apiFunction = isAdvanceSearch
      ? apiHooks.postPartsAdvanceSearchAggregateList
      : apiHooks.postPartsAggregateSearch;

    const aggregates = await safeApiCall(
      apiFunction,
      searchParameters,
      "Failed to fetch aggregates"
    );
    if (aggregates) {
      dispatch(setAllAggregates(aggregates));
    }
    return aggregates || [];
  }, [searchParameters, selectedTab, apiHooks, safeApiCall, dispatch]);

  // Fetch assemblies for aggregate
  const fetchAssembliesForAggregate = useCallback(
    async (aggregate: any) => {
      if (!aggregate) return [];

      const payload =
        selectedTab === "aggregate"
          ? { fert_no: aggregate.fert_no, agg_code: String(aggregate.agg_code) }
          : {
              [aggregate.search_type]: aggregate.identifier,
              agg_code: String(aggregate.agg_code),
            };

      const assemblies = await safeApiCall(
        apiHooks.postPartsAssemblyList,
        payload,
        "Failed to fetch assemblies"
      );

      if (assemblies) {
        dispatch(setAllAssemblies(assemblies));
      }
      return assemblies || [];
    },
    [selectedTab, apiHooks.postPartsAssemblyList, safeApiCall, dispatch]
  );

  // Initialize data
  useEffect(() => {
    const initializeData = async () => {
      if (
        !stableAssemblyRequestBody ||
        isInitialized ||
        initializationRef.current
      )
        return;

      initializationRef.current = true;
      dispatch(setIsNavigationLoading(true));

      try {
        const aggregates = await fetchAllAggregates();
        if (aggregates.length === 0) return;

        const targetAggCode = stableAssemblyRequestBody.agg_code;
        const aggregateIndex = aggregates.findIndex(
          (agg: any) => String(agg.agg_code) === String(targetAggCode)
        );

        if (aggregateIndex !== -1) {
          const foundAggregate = aggregates[aggregateIndex];
          dispatch(setSelectedAggregate(foundAggregate));
          dispatch(setCurrentAggregateIndex(aggregateIndex));

          const assemblies = await fetchAssembliesForAggregate(foundAggregate);
          const targetAssemblyCode = stableAssemblyRequestBody.assembly_code;
          const assemblyIndex = assemblies.findIndex((assembly: any) => {
            const code = assembly.assembly_name.split("[")[0].trim();
            return code === targetAssemblyCode;
          });

          if (assemblyIndex !== -1) {
            const foundAssembly = assemblies[assemblyIndex];
            dispatch(setSelectedAssembly(foundAssembly));
            dispatch(setCurrentAssemblyIndex(assemblyIndex));

            const bomRequestBody = {
              [foundAggregate.search_type]: foundAggregate.identifier,
              assembly_code: targetAssemblyCode,
            };
            debouncedBomUpdate(bomRequestBody);
          }
        }

        setIsInitialized(true);
      } catch (error) {
        console.error("Failed to initialize data:", error);
        toast.error("Failed to initialize data");
        initializationRef.current = false;
      } finally {
        dispatch(setIsNavigationLoading(false));
      }
    };

    initializeData();
  }, [
    stableAssemblyRequestBody,
    isInitialized,
    fetchAllAggregates,
    fetchAssembliesForAggregate,
    debouncedBomUpdate,
    dispatch,
  ]);

  // Update search parameters
  useEffect(() => {
    if (searchParameters) {
      dispatch(setSearchParameters(searchParameters));
    }
  }, [searchParameters, dispatch]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (currentRequestRef.current) {
        currentRequestRef.current.abort();
      }
    };
  }, []);

  // Callback for aggregate changes
  const handleAggregateChange = useCallback(
    async (newAggregate: any) => {
      await fetchAssembliesForAggregate(newAggregate);
    },
    [fetchAssembliesForAggregate]
  );

  // Callback for assembly changes
  const handleAssemblyChange = useCallback(
    async (bomRequestBody: any) => {
      debouncedBomUpdate(bomRequestBody);
    },
    [debouncedBomUpdate]
  );

  // Event handlers
  const handleSelectChange = (value: string) => {
    dispatch(setSelectedView(value));
    dispatch(setCanvasReset());
  };

  const handleDownloadExcel = async () => {
    if (!bomData || bomData.length === 0) {
      toast.error("No BOM data available to download");
      return;
    }

    try {
      const currentDate = new Date().toISOString().split("T")[0];
      const currentAssemblyCode = selectedAssembly
        ? selectedAssembly.assembly_name.split("[")[0].trim()
        : stableAssemblyRequestBody?.assembly_code;
      const filename = `BOM_${currentAssemblyCode}_${currentDate}`;

      const downloadOptions = {
        filename,
        format: "excel" as const,
        toast: {
          success: "BOM Excel file downloaded successfully!",
          error: "Failed to download BOM file",
          loading: "Preparing BOM file...",
        },
        customHeaders: ["callout", "part_no", "part_desc", "qty", "remarks"],
        includeSerialNumber: true,
      };

      await downloadExcel(bomData, downloadOptions);
    } catch (error) {
      console.error("Failed to download Excel:", error);
      toast.error("Failed to download Excel file");
    }
  };

  const handleModalAction = async (
    actionType: "groupInfo" | "whereUsed",
    setData: (data: any[]) => void
  ) => {
    if (!selectedAggregate) {
      toast.error("No aggregate selected");
      return;
    }

    const currentAssemblyCode = selectedAssembly
      ? selectedAssembly.assembly_name.split("[")[0].trim()
      : stableAssemblyRequestBody?.assembly_code;

    const requestBody: any = { assembly_code: currentAssemblyCode };
    if (stableAssemblyRequestBody?.chassis_no) {
      requestBody.chassis_no = stableAssemblyRequestBody.chassis_no;
    }

    const apiFunction =
      actionType === "groupInfo"
        ? apiHooks.postPartsAssemblyGroupInfoList
        : apiHooks.postPartsAssemblyWhereUsedList;

    const data = await safeApiCall(
      apiFunction,
      requestBody,
      `Failed to fetch ${actionType} data`
    );
    if (data) {
      setData(data);
    }
  };

  const handleGroupInfo = () =>
    handleModalAction("groupInfo", setGroupInfoData);
  const handleWhereUsed = () =>
    handleModalAction("whereUsed", setWhereUsedData);

  const handlePrint = () => {
    try {
      const bomHtml = htmlMap["bom"];
      const artHtml = htmlMap["art"];

      if (!bomHtml && !artHtml) {
        toast.error("Nothing to print");
        return;
      }

      const htmlToPrint = [artHtml, bomHtml].filter(Boolean);
      print(htmlToPrint, { title: "2D ART & BOM" });
    } catch (error) {
      console.error("Print failed:", error);
      toast.error("Failed to print");
    }
  };

  const handleToggleList = () => {
    dispatch(setHideList());
    dispatch(setCanvasReset());
  };

  // Action buttons configuration
  const actionButtons = [
    {
      component: (
        <Modal
          data={groupInfoData}
          title="Group Info"
          isForm={false}
          component={
            <Button
              className="bg-primary !px-2 py-3 rounded-sm"
              onClick={handleGroupInfo}
              disabled={!selectedAggregate}
            >
              <Info className="text-white" />
            </Button>
          }
        />
      ),
      tooltip: "Group Info",
    },
    {
      component: (
        <Modal
          title="Feedback"
          isForm={true}
          component={
            <Button className="bg-primary !px-2 py-3 rounded-sm">
              <FilePenLine className="text-white" />
            </Button>
          }
        />
      ),
      tooltip: "Submit Feedback",
    },
    {
      component: (
        <Modal
          data={whereUsedData}
          title="Where Used?"
          isForm={false}
          component={
            <Button
              className="bg-primary !px-2 py-3 rounded-sm"
              onClick={(e) => {
                e.stopPropagation();
                handleWhereUsed();
              }}
              disabled={!selectedAggregate}
            >
              <MapPin className="text-white" />
            </Button>
          }
        />
      ),
      tooltip: "Where Used",
    },
    {
      onClick: handleDownloadExcel,
      disabled: isExcelDownloading || !bomData || bomData.length === 0,
      icon: isExcelDownloading
        ? () => <ApiLoader size={16} color="white" />
        : Table,
      tooltip: "Download BOM",
    },
    {
      onClick: handlePrint,
      icon: Printer,
      tooltip: "Print",
    },
  ];

  if (!stableAssemblyRequestBody?.assembly_code) {
    return (
      <div className="flex justify-center items-center p-4">
        <p className="text-muted-foreground">No assembly data available</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center gap-5 md:flex-col mb-0 mt-0">
      {/* View switcher */}
      <Select value={selectedView} onValueChange={handleSelectChange}>
        <SelectTrigger className="w-40 lg:w-30 md:w-full py-5 relative [&>svg]:hidden border-gray-300">
          <SelectValue />
          <span className="absolute right-2 top-1/2 -translate-y-1/2">
            <ChevronDown className="h-4 w-4 text-primary" />
          </span>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="artAndBom">ART & BOM</SelectItem>
            <SelectItem value="art">ART Only View</SelectItem>
            <SelectItem value="bom">BOM Only View</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>

      {/* Toolbar buttons */}
      <div className="flex items-center gap-3 xl:justify-between lg:gap-2 md:flex-col md:gap-4">
        <div className="flex flex-wrap md:justify-center gap-3 lg:gap-2 md:gap-2.5">
          {/* Navigation components */}
          <AggregateNavigation
            onAggregateChange={handleAggregateChange}
            currentRequestRef={currentRequestRef}
          />

          <AssemblyNavigation
            onAssemblyChange={handleAssemblyChange}
            selectedTab={selectedTab}
            currentRequestRef={currentRequestRef}
          />

          {/* Action buttons */}
          {actionButtons.map((button, index) => (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <div>
                  {button.component || (
                    <Button
                      className="bg-primary !px-2 py-3 rounded-sm"
                      onClick={button.onClick}
                      disabled={button.disabled}
                    >
                      {button.icon && <button.icon className="text-white" />}
                    </Button>
                  )}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>{button.tooltip}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

        {/* Toggle list button */}
        <div className="flex gap-3 lg:gap-2 md:w-full md:justify-center">
          <Button
            variant="outline"
            className="w-25 h-10 lg:w-25 sm:w-[45%] lg:h-9 border-primary text-primary hover:bg-accent hover:text-primary"
            onClick={handleToggleList}
          >
            {hideList ? (
              <>
                <EyeOff /> Hide List
              </>
            ) : (
              <>
                <Eye /> Show List
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ArtAndBomOptions;
