import { useEffect, useState } from "react";

// Redux - Updated to use UBOM state actions
import {
  setStructure,
  setSelectedItem,
  setIsUbomAssemblySelected,
  setSelectedLevel,
  setUbomBomData,
  setIsUbomBomDataLoading,
  setUbomStructureAttributesData,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import {
  usePostUbomPartsMutation,
  usePostStructureAttributesMutation,
  usePostPartsAssemblyListMutation,
} from "@/redux/slice/api/parts/partsApiSlice";

// Utils
import { scrollToSelectedUbomItem } from "@/utils/scrollToSelectedUbom";

const Assembly = ({
  assemblyData,
  initialAssemblyData,
}: {
  assemblyData: any;
  initialAssemblyData?: any;
}) => {
  const dispatch = useDispatch();
  const { selectedItem, structure } = useSelector(
    (state: RootState) => state.parts
  );

  const [postUbomParts, { isLoading: isUbomPartsLoading }] =
    usePostUbomPartsMutation();
  const [postStructureAttributes] = usePostStructureAttributesMutation();
  const [postPartsAssemblyList] = usePostPartsAssemblyListMutation();

  // Track if restoration has been attempted
  const [restorationAttempted, setRestorationAttempted] = useState(false);

  // Local state for assembly data
  const [localAssemblyData, setLocalAssemblyData] = useState(
    assemblyData || initialAssemblyData || []
  );

  // Set loading state in Redux - Updated to use UBOM loading state
  useEffect(() => {
    dispatch(setIsUbomBomDataLoading(isUbomPartsLoading));
  }, [isUbomPartsLoading, dispatch]);

  // Update local assembly data when props change
  useEffect(() => {
    if (assemblyData) {
      setLocalAssemblyData(assemblyData);
    } else if (initialAssemblyData) {
      setLocalAssemblyData(initialAssemblyData);
    }
  }, [assemblyData, initialAssemblyData]);

  // Function to clear assembly-level localStorage data
  const clearAssemblyLocalStorage = () => {
    localStorage.removeItem("selectedUbomAssemblyId");
    localStorage.removeItem("ubomAssemblyStructure");
    localStorage.removeItem("selectedUbomAssemblyItem");
    localStorage.removeItem("ubomAssemblyPartsData");
    localStorage.removeItem("ubomStructureAttributesData");
    localStorage.removeItem("selectedUbomBomAttributeData");
  };

  // Function to refetch assembly data
  const refetchAssemblyData = async () => {
    if (structure.fert?.fert_no && structure.aggregate?.agg_code) {
      try {
        const result = await postPartsAssemblyList({
          fert_no: String(structure.fert.fert_no),
          agg_code: String(structure.aggregate.agg_code),
        }).unwrap();
        return result;
      } catch (error) {
        console.error("❌ Error refetching UBOM assembly data:", error);
        throw error;
      }
    } else {
      console.warn("⚠️ Missing fert_no or agg_code for UBOM assembly refetch");
    }
  };

  // Function to refetch structure attributes data - Updated to use UBOM state
  const refetchStructureAttributes = async (structureId: string) => {
    try {
      const attributesResponse = await postStructureAttributes({
        id: structureId,
        context: "ubom",
      }).unwrap();

      dispatch(setUbomStructureAttributesData(attributesResponse));
      localStorage.setItem(
        "ubomStructureAttributesData",
        JSON.stringify(attributesResponse)
      );
      return attributesResponse;
    } catch (error) {
      console.error("❌ Error refetching UBOM structure attributes:", error);
      throw error;
    }
  };

  // Restore assembly selection and BOM data on component mount
  useEffect(() => {
    const restoreFromLocalStorage = async () => {
      // Prevent multiple restoration attempts
      if (restorationAttempted) return;

      const savedSelectedAssemblyId = localStorage.getItem(
        "selectedUbomAssemblyId"
      );
      const savedAssemblyStructure = localStorage.getItem(
        "ubomAssemblyStructure"
      );
      const savedSelectedAssembly = localStorage.getItem(
        "selectedUbomAssemblyItem"
      );
      const savedPartsData = localStorage.getItem("ubomAssemblyPartsData");

      // Only proceed if we have all required saved data AND assemblyData is available
      if (
        savedSelectedAssemblyId &&
        savedAssemblyStructure &&
        savedSelectedAssembly &&
        localAssemblyData &&
        Array.isArray(localAssemblyData) &&
        localAssemblyData.length > 0
      ) {
        try {
          setRestorationAttempted(true);

          const parsedStructure = JSON.parse(savedAssemblyStructure);
          const parsedSelectedItem = JSON.parse(savedSelectedAssembly);
          const parsedPartsData = savedPartsData
            ? JSON.parse(savedPartsData)
            : [];

          // Verify that the saved assembly still exists in current data
          const existingAssembly = localAssemblyData.find(
            (a: any) =>
              String(a.structure_id) === String(savedSelectedAssemblyId)
          );

          if (existingAssembly) {
            // Restore Redux state - Updated to use UBOM assembly state
            dispatch(setStructure(parsedStructure));
            dispatch(setSelectedItem(parsedSelectedItem));
            dispatch(setSelectedLevel("assembly"));
            dispatch(setIsUbomAssemblySelected(true));

            // Restore parts data if available - Updated to use UBOM BOM data
            if (parsedPartsData && parsedPartsData.length > 0) {
              dispatch(setUbomBomData(parsedPartsData));
            } else {
              // Refetch parts data if no saved parts data
              try {
                const response = await postUbomParts({
                  structure_id: existingAssembly.structure_id,
                }).unwrap();
                dispatch(setUbomBomData(response));
                localStorage.setItem(
                  "ubomAssemblyPartsData",
                  JSON.stringify(response)
                );
              } catch (apiError) {
                console.error("Error fetching parts data:", apiError);
              }
            }

            // Restore structure attributes data - Updated to use UBOM state
            const savedStructureAttributes = localStorage.getItem(
              "ubomStructureAttributesData"
            );
            if (savedStructureAttributes) {
              const parsedAttributesData = JSON.parse(savedStructureAttributes);
              dispatch(setUbomStructureAttributesData(parsedAttributesData));
            } else {
              // Refetch structure attributes if no saved data
              if (existingAssembly.structure_id) {
                await refetchStructureAttributes(
                  String(existingAssembly.structure_id)
                );
              }
            }
          } else {
            clearAssemblyLocalStorage();
          }
        } catch (error) {
          console.error(
            "Error restoring UBOM assembly from localStorage:",
            error
          );
          clearAssemblyLocalStorage();
        }
      } else if (
        localAssemblyData &&
        Array.isArray(localAssemblyData) &&
        localAssemblyData.length > 0
      ) {
        // Mark restoration as attempted even if no saved data exists
        setRestorationAttempted(true);
      }
    };

    // Only run restoration if assemblyData is available and restoration hasn't been attempted
    if (!restorationAttempted && localAssemblyData) {
      restoreFromLocalStorage();
    }
  }, [localAssemblyData, dispatch, postUbomParts, restorationAttempted]);

  // Listen for move and paste operation completion to refetch data
  useEffect(() => {
    const handleMoveComplete = async (event: Event) => {
      const customEvent = event as CustomEvent;
      const { sourceLevel, targetLevel } = customEvent.detail;

      if (sourceLevel === "assembly" || targetLevel === "assembly") {
        try {
          await refetchAssemblyData();

          if (structure.assembly?.structure_id) {
            // Refetch parts data - Updated to use UBOM BOM data
            const partsResponse = await postUbomParts({
              structure_id: structure.assembly.structure_id,
            }).unwrap();

            dispatch(setUbomBomData(partsResponse));
            localStorage.setItem(
              "ubomAssemblyPartsData",
              JSON.stringify(partsResponse)
            );

            // Refetch structure attributes
            await refetchStructureAttributes(
              String(structure.assembly.structure_id)
            );
          }
        } catch (error) {
          console.error("❌ Error during UBOM data refresh after move:", error);
        }
      }
    };

    const handlePasteComplete = async (event: Event) => {
      const customEvent = event as CustomEvent;
      const { sourceLevel, targetLevel } = customEvent.detail;

      if (sourceLevel === "assembly" || targetLevel === "assembly") {
        try {
          await refetchAssemblyData();

          if (structure.assembly?.structure_id) {
            // Refetch parts data - Updated to use UBOM BOM data
            const partsResponse = await postUbomParts({
              structure_id: structure.assembly.structure_id,
            }).unwrap();

            dispatch(setUbomBomData(partsResponse));
            localStorage.setItem(
              "ubomAssemblyPartsData",
              JSON.stringify(partsResponse)
            );

            // Refetch structure attributes
            await refetchStructureAttributes(
              String(structure.assembly.structure_id)
            );
          }
        } catch (error) {
          console.error(
            "❌ Error during UBOM data refresh after paste:",
            error
          );
        }
      }
    };

    window.addEventListener("moveOperationComplete", handleMoveComplete);
    window.addEventListener("pasteOperationComplete", handlePasteComplete);

    return () => {
      window.removeEventListener("moveOperationComplete", handleMoveComplete);
      window.removeEventListener("pasteOperationComplete", handlePasteComplete);
    };
  }, [
    structure.fert?.fert_no,
    structure.aggregate?.agg_code,
    structure.assembly?.structure_id,
  ]);

  const handleClick = async (assembly: any) => {
    try {
      const newStructure = {
        ...structure,
        assembly,
      };

      // Update Redux state - Updated to use UBOM assembly state
      dispatch(setSelectedItem(assembly));
      dispatch(setStructure(newStructure));
      dispatch(setSelectedLevel("assembly"));
      dispatch(setIsUbomAssemblySelected(true));

      // Store in localStorage for persistence
      localStorage.setItem(
        "selectedUbomAssemblyId",
        String(assembly.structure_id)
      );
      localStorage.setItem(
        "ubomAssemblyStructure",
        JSON.stringify(newStructure)
      );
      localStorage.setItem(
        "selectedUbomAssemblyItem",
        JSON.stringify(assembly)
      );

      // Fetch parts data - Updated to use UBOM BOM data
      try {
        const partsResponse = await postUbomParts({
          structure_id: assembly.structure_id,
        }).unwrap();
        dispatch(setUbomBomData(partsResponse));
        localStorage.setItem(
          "ubomAssemblyPartsData",
          JSON.stringify(partsResponse)
        );
      } catch (partsError) {
        console.error("Error fetching parts data:", partsError);
      }

      // Fetch structure attributes - Updated to use UBOM structure attributes
      try {
        const attributesResponse = await postStructureAttributes({
          id: assembly.structure_id,
          context: "ubom",
        }).unwrap();
        dispatch(setUbomStructureAttributesData(attributesResponse));
        localStorage.setItem(
          "ubomStructureAttributesData",
          JSON.stringify(attributesResponse)
        );
      } catch (attributesError) {
        console.error("Error fetching attributes data:", attributesError);
        dispatch(setUbomStructureAttributesData([]));
        localStorage.removeItem("ubomStructureAttributesData");
      }

      // Scroll to selected item
      setTimeout(() => {
        scrollToSelectedUbomItem("ubomAssembly");
      }, 100);
    } catch (error) {
      console.error("General error:", error);
    }
  };

  return (
    <div className="relative flex flex-col">
      <ul className="pl-7 m-0 list-none">
        {localAssemblyData?.map((assembly: any, idx: number) => {
          const isSelected =
            selectedItem?.structure_id === assembly.structure_id;

          return (
            <div
              key={idx}
              data-ubom-assembly-id={String(assembly.structure_id)}
              className={`cursor-pointer justify-start items-center gap-2 text-muted-foreground text-md no-underline hover:no-underline [&>svg:last-child]:hidden m-0 mb-2`}
              onClick={() => handleClick(assembly)}
            >
              <p className={`text-md ${isSelected ? "font-bold" : ""}`}>
                {assembly.assembly_name}
              </p>
            </div>
          );
        })}
      </ul>
    </div>
  );
};

export default Assembly;
