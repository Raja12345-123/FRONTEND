import { useEffect, useState, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import Art from "./components/art";
import Bom from "./components/bom";
import List from "./components/list";
import { useSelector, useDispatch } from "react-redux";
import { usePostPartsBomDetailsMutation } from "@/redux/slice/api/parts/partsApiSlice";
import { RootState } from "@/redux/store/store";
import {
  setBomData,
  clearBomData,
} from "@/redux/slice/state/parts/navigationSlice";

interface PartData {
  callout: string;
  part_no: string;
  part_desc: string;
  qty: number;
  remarks: string | null;
  orderQuantity?: number;
}

interface BomResponse {
  svg_file: string;
  svg_url: string;
  glb_file: string;
  glb_url: string;
  parts: PartData[];
}

const ArtAndBom = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { assemblyRequestBody } = location.state || {};
  const selectedTab = localStorage.getItem("selectedTab");

  const { selectedView, hideList } = useSelector((state: any) => state.parts);
  const {
    selectedAggregate,
    selectedAssembly,
    openAccordion,
    bomData: reduxBomData,
    isNavigationLoading,
  } = useSelector((state: RootState) => state.navigation);

  const [postPartsBomDetails, { isLoading }] = usePostPartsBomDetailsMutation();
  const [bomResponse, setBomResponse] = useState<BomResponse | null>(null);
  const [localPartsData, setLocalPartsData] = useState<PartData[]>([]);
  const [hasDataLoaded, setHasDataLoaded] = useState(false);
  const [refreshKey, setRefreshKey] = useState<number>(0);
  const prevPayloadRef = useRef<any>(null);

  // Track URLs separately to ensure they update correctly
  const [currentUrls, setCurrentUrls] = useState<{
    glbUrl?: string;
    svgUrl?: string;
  }>({
    glbUrl: undefined,
    svgUrl: undefined,
  });

  // Check if assembly is selected
  const isAssemblySelected = Boolean(
    openAccordion && selectedAssembly && selectedAggregate
  );

  // Use Redux data if available and assembly is selected, otherwise show empty
  const partsData = (() => {
    if (!selectedAssembly || !selectedAggregate || !openAccordion) {
      return [];
    }
    return reduxBomData.length > 0 ? reduxBomData : localPartsData;
  })();

  // Helper function to build request body
  const buildRequestBody = useCallback(
    (requestBody: any) => {
      const baseBody = { assembly_code: requestBody.assembly_code };

      if (selectedTab === "aggregate" && selectedAggregate) {
        return selectedAggregate.fert_no
          ? { ...baseBody, fert_no: selectedAggregate.fert_no }
          : {
              ...baseBody,
              [selectedAggregate.search_type]: selectedAggregate.identifier,
            };
      }

      // Add additional fields based on what's available in requestBody
      const additionalFields = ["chassis_no", "fert_no", "registration_no"];
      const extraFields = additionalFields.reduce((acc, field) => {
        if (requestBody[field]) acc[field] = requestBody[field];
        return acc;
      }, {} as any);

      return { ...baseBody, ...extraFields };
    },
    [selectedTab, selectedAggregate]
  );

  // Clear all BOM data and response
  const clearAllBomData = useCallback(() => {
    dispatch(clearBomData());
    setLocalPartsData([]);
    setBomResponse(null);
    setHasDataLoaded(false);
    setRefreshKey(0);
    setCurrentUrls({ glbUrl: undefined, svgUrl: undefined });
    prevPayloadRef.current = null;
  }, [dispatch]);

  // Enhanced fetchBomDetails function with immediate URL updates
  const fetchBomDetails = useCallback(
    async (requestBody: any) => {
      if (!requestBody?.assembly_code) {
        toast.error("No valid assembly code found");
        return { data: null, error: true };
      }
      try {
        const bomRequestBody = buildRequestBody(requestBody);
        const response = await postPartsBomDetails(bomRequestBody).unwrap();
        const bomData = response.data;

        // Update states in the correct order and immediately
        setBomResponse(bomData);
        setLocalPartsData(bomData.parts);
        dispatch(setBomData(bomData.parts));
        setHasDataLoaded(true);

        // Update URLs immediately after setting bomResponse
        setCurrentUrls({
          glbUrl: bomData.glb_url,
          svgUrl: bomData.svg_url,
        });

        // Force Art component re-render with guaranteed unique timestamp
        const uniqueKey = Date.now() + Math.random();
        setRefreshKey(uniqueKey);

        prevPayloadRef.current = requestBody;

        return { data: bomData, error: false };
      } catch (error) {
        toast.error("Failed to fetch BOM details");
        setHasDataLoaded(false);
        setRefreshKey(0);
        setCurrentUrls({ glbUrl: undefined, svgUrl: undefined });
        return { data: null, error: true };
      }
    },
    [postPartsBomDetails, dispatch, buildRequestBody]
  );

  // Check if payload has changed
  const hasPayloadChanged = useCallback((newPayload: any) => {
    return (
      JSON.stringify(newPayload) !== JSON.stringify(prevPayloadRef.current)
    );
  }, []);

  // Clear and fetch BOM data
  const clearAndFetchBomData = useCallback(async () => {
    clearAllBomData();

    if (assemblyRequestBody?.assembly_code) {
      await fetchBomDetails(assemblyRequestBody);
    }
  }, [clearAllBomData, fetchBomDetails, assemblyRequestBody]);

  // Effect to clear data when accordion is closed or assembly is deselected
  useEffect(() => {
    if (!openAccordion) {
      // Accordion is closed - clear everything
      clearAllBomData();
    } else if (selectedAggregate && !selectedAssembly && !isNavigationLoading) {
      // Only clear if not navigating - prevents flickering during navigation
      setHasDataLoaded(false);
      setBomResponse(null);
      setLocalPartsData([]);
      setRefreshKey(0);
      setCurrentUrls({ glbUrl: undefined, svgUrl: undefined });
      dispatch(clearBomData());
    }
  }, [
    openAccordion,
    selectedAggregate,
    selectedAssembly,
    isNavigationLoading,
    clearAllBomData,
    dispatch,
  ]);

  // Effect to update URLs when bomResponse changes
  useEffect(() => {
    if (bomResponse && hasDataLoaded) {
      setCurrentUrls({
        glbUrl: bomResponse.glb_url,
        svgUrl: bomResponse.svg_url,
      });
    }
  }, [bomResponse, hasDataLoaded]);

  // Effect to handle assembly changes specifically
  useEffect(() => {
    if (
      selectedAssembly &&
      selectedAggregate &&
      !isNavigationLoading &&
      bomResponse
    ) {
      // Force refresh when assembly changes AND we have data
      const uniqueKey = Date.now() + Math.random();
      setRefreshKey(uniqueKey);
    }
  }, [
    selectedAssembly?.assembly_name,
    selectedAggregate,
    isNavigationLoading,
    bomResponse,
  ]);

  // Initial data fetch effect
  useEffect(() => {
    if (
      !assemblyRequestBody?.assembly_code ||
      !hasPayloadChanged(assemblyRequestBody)
    ) {
      return;
    }
    clearAndFetchBomData();
  }, [assemblyRequestBody, hasPayloadChanged, clearAndFetchBomData]);

  // Handle BOM updates from child components
  const handleBomUpdate = useCallback(
    async (bomRequestBody: any) => {
      // Always call fetchBomDetails for navigation updates
      const result = await fetchBomDetails(bomRequestBody);
      return result;
    },
    [fetchBomDetails]
  );

  // Component configuration for different views
  const viewConfigs = {
    artAndBom: {
      showList: hideList,
      showArt: true,
      showBom: true,
      listBasis: "basis-[20%]",
      artBasis: hideList ? "basis-[40%]" : "basis-[50%]",
      bomBasis: hideList ? "basis-[40%]" : "basis-[50%]",
    },
    art: {
      showList: hideList,
      showArt: true,
      showBom: false,
      listBasis: "basis-[20%]",
      artBasis: hideList ? "basis-[80%]" : "basis-[100%]",
      bomBasis: "",
    },
    bom: {
      showList: hideList,
      showArt: false,
      showBom: true,
      listBasis: "basis-[20%]",
      artBasis: "",
      bomBasis: hideList ? "basis-[80%]" : "basis-[100%]",
    },
  };

  const currentConfig = viewConfigs[selectedView as keyof typeof viewConfigs];

  // Render "No Assembly Selected" state
  const renderNoAssemblyState = (componentType: "art" | "bom") => (
    <div
      className={`w-full h-full flex items-center justify-center ${
        componentType === "art" ? "border-2 rounded-xl" : ""
      }`}
    >
      <div className="text-center text-gray-500">
        <div className="text-sm">No data available!</div>
        {/* <div className="text-xs mt-1 text-gray-400">
          {componentType === "art"
            ? "Please select an assembly to view 3D/2D art"
            : "Please select an assembly to view BOM data"}
        </div> */}
      </div>
    </div>
  );

  // Enhanced render with better conditions and debugging
  const renderContent = () => {
    if (!currentConfig) return null;

    const shouldShowArt =
      isAssemblySelected && (currentUrls.glbUrl || currentUrls.svgUrl);

    return (
      <section className="w-full h-[68dvh] flex justify-between gap-5 lg:flex-col lg:h-auto lg:gap-6">
        {currentConfig.showList && (
          <div
            className={`${currentConfig.listBasis} min-w-0 border-2 rounded-xl px-2 py-1 md:px-1 md:py-0.5`}
          >
            <List onBomUpdate={handleBomUpdate} />
          </div>
        )}

        {currentConfig.showArt && (
          <div className={`min-w-0 ${currentConfig.artBasis}`}>
            {shouldShowArt ? (
              <Art
                key={`art-${refreshKey}-${
                  selectedAssembly?.assembly_name
                }-${currentUrls.glbUrl?.slice(-10)}`}
                glbUrl={currentUrls.glbUrl}
                svgUrl={currentUrls.svgUrl}
              />
            ) : (
              renderNoAssemblyState("art")
            )}
          </div>
        )}

        {currentConfig.showBom && (
          <div
            className={`min-w-0 border-2 rounded-xl ${currentConfig.bomBasis}`}
          >
            {isAssemblySelected || isNavigationLoading ? (
              <Bom bomData={partsData} />
            ) : (
              renderNoAssemblyState("bom")
            )}
          </div>
        )}
      </section>
    );
  };

  return (
    <div
      className={`w-full transition-opacity duration-200 ${
        isLoading
          ? "opacity-50 pointer-events-none cursor-not-allowed"
          : "opacity-100"
      }`}
    >
      {renderContent()}
    </div>
  );
};

export default ArtAndBom;
