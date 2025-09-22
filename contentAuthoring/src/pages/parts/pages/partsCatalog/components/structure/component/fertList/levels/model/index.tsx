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

// Components
import Menu from "../../menu";
import CreateStructure from "../../menu/component/createStructure";
import Edit from "../../menu/component/edit";
import Sort from "../../menu/component/sort";
import Fert from "../fert";

// Redux
import {
  setOperationByLevel,
  setSelectedItem,
  setSelectedLevel,
  setStructure,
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
import { OperationFlags } from "@/redux/slice/state/parts/types";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

import {
  usePostFertMutation,
  usePostModelMutation, // ADD: Import for refetching model data
} from "@/redux/slice/api/global/globalApiSlice";

//Utils
import { scrollToSelectedItem } from "@/utils/scrollToSelected";

// Constants
const allowedModelOperations: (keyof OperationFlags)[] = [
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

const Model = ({ initialModelData }: { initialModelData: any }) => {
  const dispatch = useDispatch();
  const {
    operationsByLevel,
    selectedItem,
    structure,
    enabledOperationsByLevel,
  } = useSelector((state: RootState) => state.parts);

  const [
    postFert,
    { data: fertData, isLoading: isFertLoading, isError: isFertError },
  ] = usePostFertMutation();

  // ADD: Model refetch mutation
  const [postModel] = usePostModelMutation();

  const modelOps = operationsByLevel.model;
  const isEditable = modelOps?.isEditable;
  const isSortable = modelOps?.isSortable ?? false;
  // const isCut = modelOps?.isCut;

  const enabledModelOperations =
    enabledOperationsByLevel.model?.length > 0
      ? enabledOperationsByLevel.model
      : defaultEnabledOps;

  // Initialize state from localStorage
  const [openModel, setOpenModel] = useState<string>(() => {
    return localStorage.getItem("openModel") || "";
  });

  const [modelData, setModelData] = useState(initialModelData || []);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // ADD: Function to refetch model data
  const refetchModelData = async () => {
    if (
      structure.division?.div_id &&
      structure.emission?.emission_id &&
      structure.application?.app_id
    ) {
      try {
        const result = await postModel({
          div_id: structure.division.div_id,
          emission_id: structure.emission.emission_id,
          app_id: structure.application.app_id,
        }).unwrap();
        return result;
      } catch (error) {
        console.error("❌ Error refetching model data:", error);
        throw error;
      }
    }
  };

  // UPDATED: Listen for both move and paste operation completion to refetch data
  useEffect(() => {
    const handleMoveComplete = async (event: Event) => {
      const customEvent = event as CustomEvent;
      const { sourceLevel, targetLevel } = customEvent.detail;

      // If the move involved model level, refetch both model and fert data
      if (sourceLevel === "model" || targetLevel === "model") {
        try {
          // Refetch model data first to get updated models list
          await refetchModelData();

          // Then refetch fert data if we have an open model
          if (structure.model?.model_id) {
            await refetchFertData();
          }
        } catch (error) {
          console.error("❌ Error during data refresh after move:", error);
        }
      }
    };

    // ADD: Listen for paste operation completion
    const handlePasteComplete = async (event: Event) => {
      const customEvent = event as CustomEvent;
      const { sourceLevel, targetLevel } = customEvent.detail;

      // If the paste involved model level, refetch both model and fert data
      if (sourceLevel === "model" || targetLevel === "model") {
        try {
          // Refetch model data first to get updated models list
          await refetchModelData();

          // Then refetch fert data if we have an open model
          if (structure.model?.model_id) {
            await refetchFertData();
          }
        } catch (error) {
          console.error("❌ Error during data refresh after paste:", error);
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
    structure.model?.model_id,
    structure.division?.div_id,
    structure.emission?.emission_id,
    structure.application?.app_id,
  ]);

  // Effect to manage model level operations when cut/copy state changes
  useEffect(() => {
    if (modelOps?.isCut) {
      // When cut is active, enable only move operations
      dispatch(
        setEnableDisableOptions({
          level: "model",
          baseEnabled: ["isMove"],
        })
      );
    } else if (modelOps?.isCopy) {
      // When copy is active, enable only paste operations
      dispatch(
        setEnableDisableOptions({
          level: "model",
          baseEnabled: ["isPaste"],
        })
      );
    } else {
      // When neither cut nor copy is active, restore default operations
      dispatch(
        setEnableDisableOptions({
          level: "model",
          baseEnabled: defaultEnabledOps,
        })
      );
    }
  }, [modelOps?.isCut, modelOps?.isCopy, dispatch]);

  // Accordion toggle lockout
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
    // Model level
    localStorage.removeItem("openModel");
    localStorage.removeItem("modelStructure");
    localStorage.removeItem("selectedModelItem");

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

  // Function to refetch fert data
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
        return result;
      } catch (error) {
        throw error;
      }
    }
  };

  // Update local modelData after edit to reflect changes immediately
  const updateLocalModelData = (updatedModel: any) => {
    setModelData((prevData: any[]) =>
      prevData.map((model: any) =>
        model.model_id === updatedModel.model_id ? updatedModel : model
      )
    );
  };

  // Enhanced success callback for Edit component
  const handleEditSuccess = async (updatedModel: any) => {
    // Update local modelData FIRST
    updateLocalModelData(updatedModel);

    // Create the updated structure
    const updatedStructure = {
      ...structure,
      model: updatedModel,
    };

    // Update localStorage with the UPDATED data (not the old model)
    localStorage.setItem("selectedModelItem", JSON.stringify(updatedModel));
    localStorage.setItem("modelStructure", JSON.stringify(updatedStructure));

    // Add a small delay before refetching to ensure localStorage persists
    setTimeout(async () => {
      await refetchFertData();
    }, 100);
  };

  // Update modelData when initialModelData changes
  useEffect(() => {
    if (initialModelData) {
      setModelData(initialModelData);
    }
  }, [initialModelData]);

  // Restore model state and fert data on component mount
  useEffect(() => {
    const restoreFromLocalStorage = async () => {
      const savedOpenModel = localStorage.getItem("openModel");
      const savedModelStructure = localStorage.getItem("modelStructure");
      const savedSelectedModel = localStorage.getItem("selectedModelItem");

      if (
        savedOpenModel &&
        savedModelStructure &&
        savedSelectedModel &&
        modelData?.length > 0
      ) {
        try {
          const parsedStructure = JSON.parse(savedModelStructure);
          const parsedSelectedItem = JSON.parse(savedSelectedModel);

          // Verify that the saved model still exists in current data
          const id = Number(savedOpenModel.replace("model-", ""));
          const existingModel = modelData.find((m: any) => m.model_id === id);

          if (existingModel) {
            // Restore Redux state
            dispatch(setStructure(parsedStructure));
            dispatch(setSelectedItem(parsedSelectedItem));
            dispatch(setSelectedLevel("model"));

            // Restore fert data if model is open
            if (
              structure.division?.div_id &&
              structure.emission?.emission_id &&
              structure.application?.app_id
            ) {
              await postFert({
                div_id: structure.division.div_id,
                emission_id: structure.emission.emission_id,
                app_id: structure.application.app_id,
                model_id: id,
              });
            }
          } else {
            // Clear localStorage if model no longer exists
            clearChildStoredData();
            setOpenModel("");
          }
        } catch (error) {
          // Clear all child data if there's an error
          clearChildStoredData();
          setOpenModel("");
        }
      }
    };

    if (modelData && modelData.length > 0) {
      restoreFromLocalStorage();
    }
  }, [
    modelData,
    dispatch,
    postFert,
    structure.division?.div_id,
    structure.emission?.emission_id,
    structure.application?.app_id,
  ]);

  // UPDATED: Accordion toggle with level-specific cut operation check
  const handleAccordionToggle = async (val?: string) => {
    try {
      // Check if cut operation is active specifically at THIS level (model)
      const isModelCutActive = operationsByLevel.model?.isCut === true;

      // Block accordion toggle if cut operation is active at this level
      if (isModelCutActive) {
        return;
      }

      if (isAnyOperationActive) return;

      const newOpenModel = val || "";

      if (!isEditable) setOpenModel(newOpenModel);

      // Update localStorage
      localStorage.setItem("openModel", newOpenModel);

      if (val) {
        const id = Number(val.replace("model-", ""));
        const selectedModel = modelData.find((m: any) => m.model_id === id);

        if (selectedModel) {
          const newStructure = {
            ...structure,
            model: { ...selectedModel },
          };

          dispatch(setSelectedItem(selectedModel));
          dispatch(setSelectedLevel("model"));
          dispatch(setStructure(newStructure));

          // Save to localStorage
          localStorage.setItem("modelStructure", JSON.stringify(newStructure));
          localStorage.setItem(
            "selectedModelItem",
            JSON.stringify(selectedModel)
          );
        }

        await postFert({
          div_id: structure.division.div_id,
          emission_id: structure.emission.emission_id,
          app_id: structure.application.app_id,
          model_id: Number(selectedModel?.model_id),
        });

        // For immediate user interactions
        setTimeout(() => {
          scrollToSelectedItem("model");
        }, 100);
      } else {
        // Model is being closed - clear ALL child localStorage data
        const resetStructure = {
          ...structure,
          model: {},
          fert: {},
          aggregate: {},
          assembly: {},
        };

        dispatch(setSelectedLevel("application"));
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
    const updated = [...modelData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setModelData(updated);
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
        value={openModel}
      >
        {modelData?.map((model: any, idx: any) => {
          const val = `model-${model.model_id}`;
          const isOpen = openModel === val;
          const isSel = selectedItem?.model_id === model.model_id;

          return (
            <AccordionItem
              key={model.model_id}
              value={val}
              className="border-none"
            >
              <Menu
                selectedItem={model}
                allowedOperations={allowedModelOperations}
                enabledOperations={enabledModelOperations}
                level="model"
              >
                <Sort
                  index={idx}
                  isSortable={isSortable}
                  onDragStart={handleSortDragStart}
                  onDragOver={handleSortDragOver}
                  onDrop={handleSortDrop}
                  className={`px-2.5 rounded-sm hover:bg-accent ${
                    isSortable ? "cursor-move" : "cursor-pointer"
                  }`}
                  onContextMenu={() => {
                    dispatch(setSelectedItem(model));
                    dispatch(setSelectedLevel("model"));
                    dispatch(setStructure({ ...structure, model }));
                  }}
                >
                  {isEditable && isSel ? (
                    <div className="flex items-center gap-2 py-1.5">
                      <Edit
                        isSelected={isSel}
                        item={model}
                        labelKey="model_name"
                        iconBefore=""
                        onSuccess={handleEditSuccess}
                      />
                    </div>
                  ) : isAnyOperationActive ||
                    operationsByLevel.model?.isCut === true ? (
                    <div className="flex justify-start items-center gap-2 text-md py-1.5 opacity-85 cursor-not-allowed">
                      {isOpen ? (
                        <CircleMinus className="w-[19px] text-secondary" />
                      ) : (
                        <CirclePlus className="w-[19px] text-gray-800" />
                      )}
                      <p
                        className={`text-md ${
                          isOpen ? "font-bold" : "font-normal"
                        }`}
                      >
                        {model.model_name}
                      </p>
                    </div>
                  ) : (
                    // When operations are not active, show the normal accordion trigger
                    <AccordionTrigger
                      value={val}
                      className="justify-start items-center gap-2 text-md no-underline hover:no-underline [&>svg:last-child]:hidden m-0 py-1.5 cursor-pointer"
                    >
                      {isOpen ? (
                        <CircleMinus className="w-[19px] text-secondary" />
                      ) : (
                        <CirclePlus className="w-[19px] text-gray-800" />
                      )}
                      <p
                        className={`text-md ${
                          isOpen ? "font-bold" : "font-normal"
                        }`}
                      >
                        {model.model_name}
                      </p>
                    </AccordionTrigger>
                  )}
                </Sort>
              </Menu>

              <AccordionContent className="p-0 m-0 ml-3">
                {isFertLoading ? (
                  <h1 className="text-muted text sm italic ml-5 mb-2">
                    Loading...
                  </h1>
                ) : isFertError ? (
                  <h1 className="text-muted-foreground text sm italic ml-5 mb-2">
                    No fert available!
                  </h1>
                ) : (
                  <Fert initialFertData={fertData || []} />
                )}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      {isSortable && (
        <div className="pl-7">
          <Button
            variant="link"
            size="sm"
            className="text-xs"
            onClick={() =>
              dispatch(
                setOperationByLevel({
                  level: "model",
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

      {/* Operation Components */}
      <CreateStructure onSuccess={refetchFertData} />
    </div>
  );
};

export default Model;
