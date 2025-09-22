import { useState, useEffect } from "react";

// Icons
import { CircleMinus, CirclePlus } from "lucide-react";

// UI Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

// Global Components
import Menu from "../../menu";

// Components
import BulkUpload from "../../menu/component/bulkUpload";
import CreateStructure from "../../menu/component/createStructure";
import Edit from "../../menu/component/edit";
import Sort from "../../menu/component/sort";
import Aggregate from "../aggregate";

// Redux
import {
  setOperationByLevel,
  setStructure,
  setSelectedItem,
  setSelectedLevel,
  setEnableDisableOptions,
  setBomData,
  setStructureAttributesData,
  setBomAttributesData,
  setIsAssemblySelected,
  setSelectedBom,
  setSelectedStructureAttribute,
  setSelectedBomAttribute,
  setGlbUrl,
  setSvgUrl,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import { usePostPartsAggregateListMutation } from "@/redux/slice/api/parts/partsApiSlice";
import {
  usePostFertMutation, // Import for refetching fert data
} from "@/redux/slice/api/global/globalApiSlice";

import { OperationFlags } from "@/redux/slice/state/parts/types";

//Utils
import { scrollToSelectedItem } from "@/utils/scrollToSelected";

// Define level-specific operations here
const allowedFertOperations: (keyof OperationFlags)[] = [
  "isEditable",
  "isSortable",
  "isBulkUpload",
  "isBulkDownload",
  "isCreateStructure",
  "isEditStructure",
  "isCut",
  "isMove",
  "isPaste",
  "isCopy",
];

const defaultEnabledOps: (keyof OperationFlags)[] = [
  "isEditable",
  "isBulkUpload",
  "isBulkDownload",
  "isCreateStructure",
  "isCut",
  "isCopy",
];

const Fert = ({ initialFertData }: { initialFertData: any }) => {
  const dispatch = useDispatch();
  const {
    operationsByLevel,
    selectedItem,
    structure,
    enabledOperationsByLevel,
  } = useSelector((state: RootState) => state.parts);

  const [
    postPartsAggregateList,
    {
      data: aggregateData,
      isLoading: isAggregateLoading,
      isError: isAggregateError,
    },
  ] = usePostPartsAggregateListMutation();

  // Fert refetch mutation
  const [postFert] = usePostFertMutation();

  const fertOps = operationsByLevel.fert;
  const isEditable = fertOps?.isEditable;
  const isSortable = fertOps?.isSortable ?? false;

  const enabledFertOperations =
    enabledOperationsByLevel.fert?.length > 0
      ? enabledOperationsByLevel.fert
      : defaultEnabledOps;

  // Initialize state from localStorage
  const [openFert, setOpenFert] = useState<string>(() => {
    return localStorage.getItem("openFert") || "";
  });

  const [fertData, setFertData] = useState(initialFertData || []);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // UPDATED: Function to refetch fert data and return the result
  const refetchFertData = async () => {
    if (
      structure.division?.div_id &&
      structure.emission?.emission_id &&
      structure.application?.app_id &&
      structure.model?.model_id
    ) {
      try {
        const result = await postFert({
          div_id: structure.division.div_id,
          emission_id: structure.emission.emission_id,
          app_id: structure.application.app_id,
          model_id: structure.model.model_id,
        }).unwrap();

        return result; // Return the data for use by caller
      } catch (error) {
        throw error;
      }
    }
    return null;
  };

  // UPDATED: Listen for move, paste, and bulk upload operation completion to refetch data
  useEffect(() => {
    const handleMoveComplete = async (event: Event) => {
      const customEvent = event as CustomEvent;
      const { sourceLevel, targetLevel } = customEvent.detail;

      // If the move involved fert level, refetch both fert and aggregate data
      if (sourceLevel === "fert" || targetLevel === "fert") {
        try {
          // Refetch fert data first to get updated ferts list
          const updatedFertData = await refetchFertData();
          if (updatedFertData) {
            setFertData(updatedFertData);
          }

          // Then refetch aggregate data if we have an open fert
          if (structure.fert?.fert_no) {
            await refetchAggregateData();
          }
        } catch (error) {
          console.error("❌ Error during data refresh after move:", error);
        }
      }
    };

    const handlePasteComplete = async (event: Event) => {
      const customEvent = event as CustomEvent;
      const { sourceLevel, targetLevel } = customEvent.detail;

      // If the paste involved fert level, refetch both fert and aggregate data
      if (sourceLevel === "fert" || targetLevel === "fert") {
        try {
          // Refetch fert data first to get updated ferts list
          const updatedFertData = await refetchFertData();
          if (updatedFertData) {
            setFertData(updatedFertData);
          }

          // Then refetch aggregate data if we have an open fert
          if (structure.fert?.fert_no) {
            await refetchAggregateData();
          }
        } catch (error) {
          console.error("❌ Error during data refresh after paste:", error);
        }
      }
    };

    // NEW: Listen for bulk upload completion to refetch data
    const handleBulkUploadComplete = async (event: Event) => {
      const customEvent = event as CustomEvent;
      const { level } = customEvent.detail;

      // If the bulk upload was for fert level, refetch fert data
      if (level === "fert") {
        try {
          // Refetch fert data to get updated list including newly uploaded ferts
          const updatedFertData = await refetchFertData();

          if (updatedFertData) {
            setFertData(updatedFertData);
          }

          // Also refetch aggregate data if we have an open fert
          if (structure.fert?.fert_no) {
            await refetchAggregateData();
          }
        } catch (error) {
          console.error(
            "❌ Error during data refresh after bulk upload:",
            error
          );
        }
      }
    };

    window.addEventListener("moveOperationComplete", handleMoveComplete);
    window.addEventListener("pasteOperationComplete", handlePasteComplete);
    window.addEventListener("bulkUploadComplete", handleBulkUploadComplete);

    return () => {
      window.removeEventListener("moveOperationComplete", handleMoveComplete);
      window.removeEventListener("pasteOperationComplete", handlePasteComplete);
      window.removeEventListener(
        "bulkUploadComplete",
        handleBulkUploadComplete
      );
    };
  }, [
    structure.fert?.fert_no,
    structure.division?.div_id,
    structure.emission?.emission_id,
    structure.application?.app_id,
    structure.model?.model_id,
  ]);

  // Effect to manage fert level operations when cut/copy state changes
  useEffect(() => {
    if (fertOps?.isCut) {
      // When cut is active, enable only move operations
      dispatch(
        setEnableDisableOptions({
          level: "fert",
          baseEnabled: ["isMove"],
        })
      );
    } else if (fertOps?.isCopy) {
      // When copy is active, enable only paste operations
      dispatch(
        setEnableDisableOptions({
          level: "fert",
          baseEnabled: ["isPaste"],
        })
      );
    } else {
      // When neither cut nor copy is active, restore default operations
      dispatch(
        setEnableDisableOptions({
          level: "fert",
          baseEnabled: defaultEnabledOps,
        })
      );
    }
  }, [fertOps?.isCut, fertOps?.isCopy, dispatch]);

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true &&
          !["isCut", "isCopy", "isMove", "isPaste"].includes(opKey)
      )
  );

  // Function to clear all child-level data
  const clearChildStoredData = () => {
    // Fert level
    localStorage.removeItem("openFert");
    localStorage.removeItem("fertStructure");
    localStorage.removeItem("selectedFertItem");

    // Aggregate level
    localStorage.removeItem("openAggregate");
    localStorage.removeItem("aggregateStructure");
    localStorage.removeItem("selectedAggregateItem");

    // Assembly level
    localStorage.removeItem("assemblyStructure");
    localStorage.removeItem("selectedAssemblyData");
    localStorage.removeItem("selectedAssemblyId");

    localStorage.removeItem("bomAttributesData");
    localStorage.removeItem("selectedBomData");
    localStorage.removeItem("selectedStructureAttributeData");
    localStorage.removeItem("selectedBomAttributeData");

    dispatch(setBomData(null));
    dispatch(setStructureAttributesData(null));
    dispatch(setBomAttributesData(null));
    dispatch(setSelectedBom(null));
    dispatch(setSelectedStructureAttribute(null));
    dispatch(setSelectedBomAttribute(null));
    dispatch(setIsAssemblySelected(false));
    dispatch(setGlbUrl(null));
    dispatch(setSvgUrl(null));
  };

  // Function to refetch aggregate data with enhanced error handling
  const refetchAggregateData = async () => {
    if (structure.fert?.fert_no) {
      try {
        const result = await postPartsAggregateList({
          fert_no: String(structure.fert.fert_no),
        }).unwrap();
        return result;
      } catch (error) {
        throw error;
      }
    } else {
      console.warn("⚠️ Missing fert_no for aggregate refetch");
    }
  };

  // Update local fertData after edit to reflect changes immediately
  const updateLocalFertData = (updatedFert: any) => {
    setFertData((prevData: any[]) =>
      prevData.map((fert: any) =>
        fert.fert_id === updatedFert.fert_id ? updatedFert : fert
      )
    );
  };

  // Enhanced success callback for Edit component
  const handleEditSuccess = async (updatedFert: any) => {
    // Update local fertData FIRST
    updateLocalFertData(updatedFert);

    // Create the updated structure
    const updatedStructure = {
      ...structure,
      fert: updatedFert,
    };

    // Update localStorage with the UPDATED data
    localStorage.setItem("selectedFertItem", JSON.stringify(updatedFert));
    localStorage.setItem("fertStructure", JSON.stringify(updatedStructure));

    // Add a small delay before refetching to ensure localStorage persists
    setTimeout(async () => {
      await refetchAggregateData();
    }, 100);
  };

  // Update fertData when initialFertData changes
  useEffect(() => {
    if (initialFertData) {
      setFertData(initialFertData);
    }
  }, [initialFertData]);

  // Restore fert state and aggregate data on component mount
  useEffect(() => {
    const restoreFromLocalStorage = async () => {
      const savedOpenFert = localStorage.getItem("openFert");
      const savedFertStructure = localStorage.getItem("fertStructure");
      const savedSelectedFert = localStorage.getItem("selectedFertItem");

      if (
        savedOpenFert &&
        savedFertStructure &&
        savedSelectedFert &&
        fertData?.length > 0
      ) {
        try {
          const parsedStructure = JSON.parse(savedFertStructure);
          const parsedSelectedItem = JSON.parse(savedSelectedFert);

          // Verify that the saved fert still exists in current data
          const id = Number(savedOpenFert.replace("fert-", ""));
          const existingFert = fertData.find((f: any) => f.fert_id === id);

          if (existingFert) {
            // Restore Redux state
            dispatch(setStructure(parsedStructure));
            dispatch(setSelectedItem(parsedSelectedItem));
            dispatch(setSelectedLevel("fert"));

            // Restore aggregate data if fert is open
            await postPartsAggregateList({
              fert_no: String(existingFert.fert_no),
            });
          } else {
            // Clear localStorage if fert no longer exists
            clearChildStoredData();
            setOpenFert("");
          }
        } catch (error) {
          // Clear all child data if there's an error
          clearChildStoredData();
          setOpenFert("");
        }
      }
    };

    if (fertData && fertData.length > 0) {
      restoreFromLocalStorage();
    }
  }, [fertData, dispatch, postPartsAggregateList]);

  // UPDATED: Accordion toggle with level-specific cut operation check
  const handleAccordionToggle = async (val?: string) => {
    try {
      // Check if cut operation is active specifically at THIS level (fert)
      const isFertCutActive = operationsByLevel.fert?.isCut === true;

      // Block accordion toggle if cut operation is active at this level
      if (isFertCutActive) {
        return;
      }

      if (isAnyOperationActive) return;

      const newOpenFert = val || "";

      if (!isEditable) setOpenFert(newOpenFert);

      // Update localStorage
      localStorage.setItem("openFert", newOpenFert);

      if (val) {
        const id = Number(val.replace("fert-", ""));
        const selectedFert = fertData.find((f: any) => f.fert_id === id);

        if (selectedFert) {
          const newStructure = {
            ...structure,
            fert: { ...selectedFert },
          };

          dispatch(setSelectedItem(selectedFert));
          dispatch(setSelectedLevel("fert"));
          dispatch(setStructure(newStructure));

          // Save to localStorage
          localStorage.setItem("fertStructure", JSON.stringify(newStructure));
          localStorage.setItem(
            "selectedFertItem",
            JSON.stringify(selectedFert)
          );

          await postPartsAggregateList({
            fert_no: String(selectedFert?.fert_no),
          });

          // For immediate user interactions
          setTimeout(() => {
            scrollToSelectedItem("fert");
          }, 100);
        }
      } else {
        // Fert is being closed - clear ALL child localStorage data
        const resetStructure = {
          ...structure,
          fert: {},
          aggregate: {},
          assembly: {},
        };

        dispatch(setSelectedItem(null));
        dispatch(setSelectedLevel("model"));
        dispatch(setStructure(resetStructure));

        // Clear ALL child-level localStorage data
        clearChildStoredData();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSortDragStart = (e: React.DragEvent, index: number) => {
    console.log(e);
    setDraggedIndex(index);
  };

  const handleSortDragOver = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const updated = [...fertData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setFertData(updated);
    setDraggedIndex(targetIndex);
  };

  const handleSortDrop = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="relative">
      <Accordion
        type="single"
        collapsible
        onValueChange={handleAccordionToggle}
        value={openFert}
      >
        {fertData?.map((fert: any, idx: any) => {
          const val = `fert-${fert.fert_id}`;
          const isOpen = openFert === val;
          const isSel = selectedItem?.fert_id === fert.fert_id;

          return (
            <AccordionItem
              key={fert.fert_id}
              value={val}
              className="border-none"
            >
              <Menu
                selectedItem={fert}
                allowedOperations={allowedFertOperations}
                enabledOperations={enabledFertOperations}
                level="fert"
              >
                <Sort
                  index={idx}
                  isSortable={isSortable}
                  onDragStart={handleSortDragStart}
                  onDragOver={handleSortDragOver}
                  onDrop={handleSortDrop}
                  className={`px-3 rounded-sm hover:bg-accent ${
                    isSortable ? "cursor-move" : "cursor-pointer"
                  }`}
                  onContextMenu={() => {
                    dispatch(setSelectedItem(fert));
                    dispatch(setSelectedLevel("fert"));
                    dispatch(setStructure({ ...structure, fert: { ...fert } }));
                  }}
                >
                  {isEditable && isSel ? (
                    <div className="flex items-center gap-2 py-1.5">
                      <Edit
                        isSelected={isSel}
                        item={fert}
                        labelKey="fert_no"
                        iconBefore=""
                        onSuccess={handleEditSuccess}
                      />
                    </div>
                  ) : isAnyOperationActive ||
                    operationsByLevel.fert?.isCut === true ? (
                    <div className="flex justify-start items-center gap-2 text-md py-1.5 opacity-85 cursor-not-allowed">
                      {isOpen ? (
                        <CircleMinus className="w-[18px] text-secondary" />
                      ) : (
                        <CirclePlus className="w-[18px] text-gray-800" />
                      )}
                      <p
                        className={`text-md ${
                          isOpen ? "font-bold" : "font-normal"
                        }`}
                      >
                        {fert.fert_no}
                      </p>
                    </div>
                  ) : (
                    <AccordionTrigger
                      value={val}
                      className="justify-start items-center gap-2 text-md no-underline hover:no-underline [&>svg:last-child]:hidden m-0 py-1.5 cursor-pointer"
                    >
                      {isOpen ? (
                        <CircleMinus className="w-[18px] text-secondary" />
                      ) : (
                        <CirclePlus className="w-[18px] text-gray-800" />
                      )}
                      <p
                        className={`text-md ${
                          isOpen ? "font-bold" : "font-normal"
                        }`}
                      >
                        {fert.fert_no}
                      </p>
                    </AccordionTrigger>
                  )}
                </Sort>
              </Menu>

              <AccordionContent className="p-0 m-0 ml-3">
                {isAggregateLoading ? (
                  <h1 className="text-muted text sm italic ml-5 mb-2">
                    Loading...
                  </h1>
                ) : isAggregateError || aggregateData?.data?.length === 0 ? (
                  <h1 className="text-muted-foreground text sm italic ml-5 mb-2">
                    No aggregate available!
                  </h1>
                ) : (
                  <Aggregate initialAggregateData={aggregateData?.data || []} />
                )}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      {isSortable && (
        <div className="pl-7 mt-2">
          <Button
            variant="link"
            size="sm"
            className="text-xs"
            onClick={() =>
              dispatch(
                setOperationByLevel({
                  level: "fert",
                  operation: "isSortable",
                  value: false,
                })
              )
            }
          >
            Save
          </Button>
        </div>
      )}

      <CreateStructure onSuccess={refetchAggregateData} />
      <BulkUpload
        level="fert"
        title="Upload Fert Data"
        fertNo={structure.fert?.fert_no}
      />
    </div>
  );
};

export default Fert;
