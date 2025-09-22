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
import Emission from "../emission";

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
import {
  useGetDivisionQuery,
  usePostEmissionMutation,
} from "@/redux/slice/api/global/globalApiSlice";

//Utils
import {
  scrollToDeepestSelectionWhenReady,
  scrollToSelectedItem,
} from "@/utils/scrollToSelected";

const Division = () => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel } = useSelector(
    (state: RootState) => state.parts
  );

  const {
    data: divisionData,
    isLoading: isDivisionLoading,
    isError: isDivisionError,
  } = useGetDivisionQuery();

  const [
    postEmission,
    {
      data: emissionData,
      isLoading: isEmissionLoading,
      isError: isEmissionError,
    },
  ] = usePostEmissionMutation();

  // Initialize state from localStorage
  const [openDivision, setOpenDivision] = useState<string>(() => {
    return localStorage.getItem("openDivision") || "";
  });

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true && opKey !== "isCopy" && opKey !== "isCut"
      )
  );

  // Function to clear all localStorage data from all levels
  const clearChildStoredData = () => {
    // Division level
    localStorage.removeItem("openDivision");
    localStorage.removeItem("divisionStructure");
    localStorage.removeItem("selectedDivisionItem");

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

  // In your Division component's useEffect
  useEffect(() => {
    const restoreFromLocalStorage = async () => {
      const savedOpenDivision = localStorage.getItem("openDivision");
      const savedStructure = localStorage.getItem("divisionStructure");
      const savedSelectedItem = localStorage.getItem("selectedDivisionItem");

      if (
        savedOpenDivision &&
        savedStructure &&
        savedSelectedItem &&
        divisionData
      ) {
        try {
          const parsedStructure = JSON.parse(savedStructure);
          const parsedSelectedItem = JSON.parse(savedSelectedItem);

          dispatch(setStructure(parsedStructure));
          dispatch(setSelectedItem(parsedSelectedItem));
          dispatch(setSelectedLevel("division"));

          if (savedOpenDivision) {
            const id = Number(savedOpenDivision.replace("division-", ""));
            await postEmission({ div_id: id }).unwrap();

            // Try the new approach
            scrollToDeepestSelectionWhenReady();
          }
        } catch (error) {
          clearChildStoredData();
        }
      }
    };

    if (divisionData && divisionData.length > 0) {
      restoreFromLocalStorage();
    }
  }, [divisionData, dispatch, postEmission]);

  const handleDivisionToggle = async (val: string | undefined) => {
    try {
      if (isAnyOperationActive) return;

      const newOpenDivision = val || "";
      setOpenDivision(newOpenDivision);

      // Update localStorage
      localStorage.setItem("openDivision", newOpenDivision);

      if (val) {
        const id = Number(val.replace("division-", ""));
        const selectedDivision = divisionData?.find((d) => d.div_id === id);

        if (selectedDivision) {
          const newStructure = {
            ...structure,
            division: { ...selectedDivision },
          };

          dispatch(setSelectedItem(selectedDivision));
          dispatch(setSelectedLevel("division"));
          dispatch(setStructure(newStructure));

          // Save to localStorage
          localStorage.setItem(
            "divisionStructure",
            JSON.stringify(newStructure)
          );
          localStorage.setItem(
            "selectedDivisionItem",
            JSON.stringify(selectedDivision)
          );
        }

        await postEmission({
          div_id: Number(selectedDivision?.div_id),
        }).unwrap();

        // Add scroll after opening accordion
        setTimeout(() => {
          scrollToSelectedItem("division");
        }, 100);
      } else {
        // Division is being closed - clear ALL localStorage data
        const resetStructure = {
          division: {},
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

        // Clear ALL localStorage data from all levels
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
      value={openDivision}
      onValueChange={handleDivisionToggle}
    >
      {divisionData?.map((division) => {
        const divisionVal = `division-${division.div_id}`;
        const isOpen = openDivision === divisionVal;

        return (
          <AccordionItem
            key={division.div_id}
            value={divisionVal}
            className="border-none"
          >
            {isDivisionLoading ? (
              <h1 className="text-muted text sm italic">Loading...</h1>
            ) : isDivisionError ? (
              <h1 className="text-muted-foreground text sm italic">
                Something went wrong!
              </h1>
            ) : (
              <AccordionTrigger
                value={divisionVal}
                onContextMenu={(e) => {
                  e.preventDefault();
                }}
                className={`justify-start items-center gap-1.5 text-md no-underline hover:no-underline rounded-sm hover:bg-accent m-0 py-1.5 px-2 [&>svg:last-child]:hidden ${
                  isAnyOperationActive
                    ? "opacity-85 cursor-not-allowed"
                    : "cursor-pointer"
                }`}
              >
                {isOpen ? (
                  <CircleMinus className="w-[22px] text-secondary" />
                ) : (
                  <CirclePlus className="w-[22px] text-gray-800" />
                )}
                <p
                  className={`text-md text-black  ${
                    isOpen ? "font-bold" : "font-semibold"
                  }`}
                >
                  {division.div_name}
                </p>
              </AccordionTrigger>
            )}
            <AccordionContent className="p-0 m-0 ml-3">
              {isEmissionLoading ? (
                <h1 className="text-muted text sm italic ml-5 mb-2">
                  Loading...
                </h1>
              ) : isEmissionError ? (
                <h1 className="text-muted-foreground text sm italic ml-5 mb-2">
                  No emission available!
                </h1>
              ) : (
                <Emission emissionData={emissionData || []} />
              )}
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

export default Division;
