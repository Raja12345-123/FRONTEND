import { useState, useEffect } from "react";

//Icon
import { CircleMinus, CirclePlus } from "lucide-react";

//UI Components
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

//Components
import Application from "../application";

//Redux
import { useDispatch, useSelector } from "react-redux";
import {
  setStructure,
  setSelectedItem,
  setSelectedLevel,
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
import { usePostApplicationMutation } from "@/redux/slice/api/global/globalApiSlice";

//Utils
import { scrollToSelectedItem } from "@/utils/scrollToSelected"; // Keep this for immediate user interactions

const Emission = ({ emissionData }: { emissionData: any }) => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel } = useSelector(
    (state: RootState) => state.parts
  );

  const [
    postApplication,
    {
      data: applicationData,
      isLoading: isApplicationLoading,
      isError: isApplicationError,
    },
  ] = usePostApplicationMutation();

  // Initialize state from localStorage
  const [openEmission, setOpenEmission] = useState<string>(() => {
    return localStorage.getItem("openEmission") || "";
  });

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true && opKey !== "isCopy" && opKey !== "isCut"
      )
  );

  // Function to clear all child-level data
  const clearChildStoredData = () => {
    // Emission level
    localStorage.removeItem("openEmission");
    localStorage.removeItem("emissionStructure");
    localStorage.removeItem("selectedEmissionItem");

    // Application level
    localStorage.removeItem("openApplication");
    localStorage.removeItem("applicationStructure");
    localStorage.removeItem("selectedApplicationItem");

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

  // Restore emission state and application data on component mount - KEEP THIS!
  useEffect(() => {
    const restoreFromLocalStorage = async () => {
      const savedOpenEmission = localStorage.getItem("openEmission");
      const savedEmissionStructure = localStorage.getItem("emissionStructure");
      const savedSelectedEmission = localStorage.getItem(
        "selectedEmissionItem"
      );

      if (
        savedOpenEmission &&
        savedEmissionStructure &&
        savedSelectedEmission &&
        emissionData?.length > 0
      ) {
        try {
          const parsedStructure = JSON.parse(savedEmissionStructure);
          const parsedSelectedItem = JSON.parse(savedSelectedEmission);

          // Verify that the saved emission still exists in current data
          const id = Number(savedOpenEmission.replace("emission-", ""));
          const existingEmission = emissionData.find(
            (e: any) => e.emission_id === id
          );

          if (existingEmission) {
            // Restore Redux state
            dispatch(setStructure(parsedStructure));
            dispatch(setSelectedItem(parsedSelectedItem));
            dispatch(setSelectedLevel("emission"));

            // Restore application data if emission is open
            await postApplication({
              div_id: structure.division.div_id,
              emission_id: id,
            });

            // REMOVE ONLY THIS SCROLL CALL - Division component handles it
            // setTimeout(() => {
            //   scrollToDeepestSelection();
            // }, 100);
          } else {
            // Clear localStorage if emission no longer exists
            clearChildStoredData();
            setOpenEmission("");
          }
        } catch (error) {
          // Clear all child data if there's an error
          clearChildStoredData();
          setOpenEmission("");
        }
      }
    };

    if (emissionData && emissionData.length > 0) {
      restoreFromLocalStorage();
    }
  }, [emissionData, dispatch, postApplication, structure.division.div_id]);

  const handleEmissionToggle = async (val: string | undefined) => {
    try {
      if (isAnyOperationActive) return;

      const newOpenEmission = val || "";
      setOpenEmission(newOpenEmission);

      // Update localStorage
      localStorage.setItem("openEmission", newOpenEmission);

      if (val) {
        const id = Number(val.replace("emission-", ""));
        const selectedEmission = emissionData.find(
          (e: any) => e.emission_id === id
        );

        if (selectedEmission) {
          const newStructure = {
            ...structure,
            emission: { ...selectedEmission },
          };

          dispatch(setSelectedItem(selectedEmission));
          dispatch(setSelectedLevel("emission"));
          dispatch(setStructure(newStructure));

          // Save to localStorage
          localStorage.setItem(
            "emissionStructure",
            JSON.stringify(newStructure)
          );
          localStorage.setItem(
            "selectedEmissionItem",
            JSON.stringify(selectedEmission)
          );
        }

        await postApplication({
          div_id: structure.division.div_id,
          emission_id: selectedEmission?.emission_id,
        });

        // KEEP THIS - for immediate user interactions
        setTimeout(() => {
          scrollToSelectedItem("emission");
        }, 100);
      } else {
        // Emission is being closed - clear ALL child localStorage data
        const resetStructure = {
          ...structure,
          emission: {},
          application: {},
          model: {},
          fert: {},
          aggregate: {},
          assembly: {},
        };

        dispatch(setSelectedItem(null));
        dispatch(setSelectedLevel("division"));
        dispatch(setStructure(resetStructure));

        // Clear ALL child-level localStorage data
        clearChildStoredData();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Accordion
      type="single"
      collapsible
      value={openEmission}
      onValueChange={handleEmissionToggle}
    >
      {emissionData?.map((emission: any) => {
        const emissionVal = `emission-${emission.emission_id}`;
        const isOpen = openEmission === emissionVal;

        return (
          <AccordionItem
            key={emission.emission_id}
            value={emissionVal}
            className="border-none"
          >
            <AccordionTrigger
              value={emissionVal}
              onContextMenu={(e) => e.preventDefault()}
              className={`justify-start items-center gap-1.5 text-md no-underline hover:no-underline rounded-sm hover:bg-accent m-0 py-1.5 px-2 [&>svg:last-child]:hidden ${
                isAnyOperationActive
                  ? "opacity-85 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
            >
              {isOpen ? (
                <CircleMinus className="w-[21px] text-secondary" />
              ) : (
                <CirclePlus className="w-[21px] text-gray-800" />
              )}
              <p className={`text-md  ${isOpen ? "font-bold" : "font-normal"}`}>
                {emission.emission_type}
              </p>
            </AccordionTrigger>
            <AccordionContent className="p-0 m-0 ml-3">
              {isApplicationLoading ? (
                <h1 className="text-muted text sm italic ml-5 mb-2">
                  Loading...
                </h1>
              ) : isApplicationError ? (
                <h1 className="text-muted-foreground text sm italic ml-5 mb-2">
                  No application type available!
                </h1>
              ) : (
                <Application applicationData={applicationData || []} />
              )}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

export default Emission;
