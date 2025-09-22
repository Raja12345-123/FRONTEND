import { useState, useEffect } from "react";
import { CircleMinus, CirclePlus } from "lucide-react";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

import Model from "../model";

import { useDispatch, useSelector } from "react-redux";
import {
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
import {
  usePostModelMutation,
  usePostApplicationMutation, // Add this import
} from "@/redux/slice/api/global/globalApiSlice";

import { OperationFlags } from "@/redux/slice/state/parts/types";
import Menu from "../../menu";
import CreateStructure from "../../menu/component/createStructure";

//Utils
import { scrollToSelectedItem } from "@/utils/scrollToSelected";

// Constants (same as before)
const allowedApplicationOperations: (keyof OperationFlags)[] = [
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

const defaultEnabledOps: (keyof OperationFlags)[] = ["isCreateStructure"];

const Application = ({ applicationData }: { applicationData: any }) => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel, enabledOperationsByLevel } =
    useSelector((state: RootState) => state.parts);

  const [
    postModel,
    { data: modelData, isLoading: isModelLoading, isError: isModelError },
  ] = usePostModelMutation();

  // ADD: Application refetch mutation
  const [postApplication] = usePostApplicationMutation();

  const enabledApplicationOperations =
    enabledOperationsByLevel.application?.length > 0
      ? enabledOperationsByLevel.application
      : defaultEnabledOps;

  // Initialize state from localStorage
  const [openApplication, setOpenApplication] = useState<string>(() => {
    return localStorage.getItem("openApplication") || "";
  });

  // ADD: Function to refetch application data
  const refetchApplicationData = async () => {
    if (structure.division?.div_id && structure.emission?.emission_id) {
      try {
        const result = await postApplication({
          div_id: structure.division.div_id,
          emission_id: structure.emission.emission_id,
        }).unwrap();
        return result;
      } catch (error) {
        console.error("❌ Error refetching application data:", error);
        throw error;
      }
    }
  };

  // UPDATED: Listen for both move and paste operation completion to refetch data
  useEffect(() => {
    const handleMoveComplete = async (event: Event) => {
      const customEvent = event as CustomEvent;
      const { sourceLevel, targetLevel } = customEvent.detail;

      // If the move involved application level, refetch both application and model data
      if (sourceLevel === "application" || targetLevel === "application") {
        try {
          // Refetch application data first to get updated applications list
          await refetchApplicationData();

          // Then refetch model data if we have an open application
          if (structure.application?.app_id) {
            await refetchModelData();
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

      // If the paste involved application level, refetch both application and model data
      if (sourceLevel === "application" || targetLevel === "application") {
        try {
          // Refetch application data first to get updated applications list
          await refetchApplicationData();

          // Then refetch model data if we have an open application
          if (structure.application?.app_id) {
            await refetchModelData();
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
    structure.application?.app_id,
    structure.division?.div_id,
    structure.emission?.emission_id,
  ]);

  // Rest of your component remains the same...
  useEffect(() => {
    const modelOps = operationsByLevel.model;

    if (modelOps?.isCut) {
      dispatch(
        setEnableDisableOptions({
          level: "application",
          baseEnabled: ["isMove"],
        })
      );
    } else if (modelOps?.isCopy) {
      dispatch(
        setEnableDisableOptions({
          level: "application",
          baseEnabled: ["isPaste"],
        })
      );
    } else {
      dispatch(
        setEnableDisableOptions({
          level: "application",
          baseEnabled: defaultEnabledOps,
        })
      );
    }
  }, [
    operationsByLevel.model?.isCut,
    operationsByLevel.model?.isCopy,
    dispatch,
  ]);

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
    localStorage.removeItem("openApplication");
    localStorage.removeItem("applicationStructure");
    localStorage.removeItem("selectedApplicationItem");

    localStorage.removeItem("openModel");
    localStorage.removeItem("modelStructure");
    localStorage.removeItem("selectedModelItem");

    localStorage.removeItem("openFert");
    localStorage.removeItem("fertStructure");
    localStorage.removeItem("selectedFertItem");

    localStorage.removeItem("openAggregate");
    localStorage.removeItem("aggregateStructure");
    localStorage.removeItem("selectedAggregateItem");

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

  // Function to refetch model data (with error handling)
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

  // Rest of your component remains exactly the same...
  useEffect(() => {
    const restoreFromLocalStorage = async () => {
      const savedOpenApplication = localStorage.getItem("openApplication");
      const savedApplicationStructure = localStorage.getItem(
        "applicationStructure"
      );
      const savedSelectedApplication = localStorage.getItem(
        "selectedApplicationItem"
      );

      if (
        savedOpenApplication &&
        savedApplicationStructure &&
        savedSelectedApplication &&
        applicationData?.length > 0
      ) {
        try {
          const parsedStructure = JSON.parse(savedApplicationStructure);
          const parsedSelectedItem = JSON.parse(savedSelectedApplication);

          const id = Number(savedOpenApplication.replace("application-", ""));
          const existingApplication = applicationData.find(
            (a: any) => a.app_id === id
          );

          if (existingApplication) {
            dispatch(setStructure(parsedStructure));
            dispatch(setSelectedItem(parsedSelectedItem));
            dispatch(setSelectedLevel("application"));

            if (structure.division?.div_id && structure.emission?.emission_id) {
              await postModel({
                div_id: structure.division.div_id,
                emission_id: structure.emission.emission_id,
                app_id: id,
              });
            }
          } else {
            clearChildStoredData();
            setOpenApplication("");
          }
        } catch (error) {
          clearChildStoredData();
          setOpenApplication("");
        }
      }
    };

    if (applicationData && applicationData.length > 0) {
      restoreFromLocalStorage();
    }
  }, [
    applicationData,
    dispatch,
    postModel,
    structure.division?.div_id,
    structure.emission?.emission_id,
  ]);

  const handleApplicationToggle = async (val: string | undefined) => {
    try {
      if (isAnyOperationActive) return;

      const newOpenApplication = val || "";
      setOpenApplication(newOpenApplication);

      localStorage.setItem("openApplication", newOpenApplication);

      if (val) {
        const id = Number(val.replace("application-", ""));
        const selectedApplication = applicationData.find(
          (a: any) => a.app_id === id
        );

        if (selectedApplication) {
          const newStructure = {
            ...structure,
            application: { ...selectedApplication },
          };

          dispatch(setSelectedLevel("application"));
          dispatch(setSelectedItem(selectedApplication));
          dispatch(setStructure(newStructure));

          localStorage.setItem(
            "applicationStructure",
            JSON.stringify(newStructure)
          );
          localStorage.setItem(
            "selectedApplicationItem",
            JSON.stringify(selectedApplication)
          );
        }

        await postModel({
          div_id: structure.division.div_id,
          emission_id: structure.emission.emission_id,
          app_id: Number(selectedApplication?.app_id),
        });

        setTimeout(() => {
          scrollToSelectedItem("application");
        }, 100);
      } else {
        const resetStructure = {
          ...structure,
          application: {},
          model: {},
          fert: {},
          aggregate: {},
          assembly: {},
        };

        dispatch(setSelectedItem(null));
        dispatch(setSelectedLevel("emission"));
        dispatch(setStructure(resetStructure));

        clearChildStoredData();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="relative">
      <Accordion
        type="single"
        collapsible
        value={openApplication}
        onValueChange={handleApplicationToggle}
      >
        {applicationData?.map((application: any) => {
          const applicationVal = `application-${application.app_id}`;
          const isOpen = openApplication === applicationVal;

          return (
            <AccordionItem
              key={application.app_id}
              value={applicationVal}
              className="border-none"
            >
              <Menu
                selectedItem={application}
                allowedOperations={allowedApplicationOperations}
                enabledOperations={enabledApplicationOperations}
                level="application"
              >
                <AccordionTrigger
                  value={applicationVal}
                  onContextMenu={() => {
                    dispatch(setSelectedItem(application));
                    dispatch(setSelectedLevel("application"));
                    dispatch(
                      setStructure({
                        ...structure,
                        application: { ...application },
                      })
                    );
                  }}
                  className={`justify-start items-center gap-2 text-md no-underline hover:no-underline cursor-pointer rounded-sm hover:bg-accent [&>svg:last-child]:hidden m-0 py-1.5 px-2 ${
                    isAnyOperationActive
                      ? "opacity-85 cursor-not-allowed"
                      : "cursor-pointer"
                  }`}
                >
                  {isOpen ? (
                    <CircleMinus className="w-[20px] text-secondary" />
                  ) : (
                    <CirclePlus className="w-[20px] text-gray-800" />
                  )}
                  <p
                    className={`text-md ${
                      isOpen ? "font-bold" : "font-normal"
                    }`}
                  >
                    {application.application_type}
                  </p>
                </AccordionTrigger>
              </Menu>

              <AccordionContent className="p-0 m-0 ml-3">
                {isModelLoading ? (
                  <h1 className="text-muted text sm italic ml-5 mb-2">
                    Loading...
                  </h1>
                ) : isModelError ? (
                  <h1 className="text-muted-foreground text sm italic ml-5 mb-2">
                    No model available!
                  </h1>
                ) : (
                  <Model initialModelData={modelData || []} />
                )}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      <CreateStructure onSuccess={refetchModelData} />
    </div>
  );
};

export default Application;
