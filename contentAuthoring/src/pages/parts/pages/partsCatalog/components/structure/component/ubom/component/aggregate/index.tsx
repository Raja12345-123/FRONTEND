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

//Component
import Assembly from "../assembly";

// Redux - Updated to use UBOM state actions
import {
  setUbomBomAttributesData,
  setUbomBomData,
  setIsUbomAssemblySelected,
  setSelectedUbomBom,
  setSelectedUbomBomAttribute,
  setSelectedItem,
  setSelectedLevel,
  setSelectedUbomStructureAttribute,
  setStructure,
  setUbomStructureAttributesData,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import { usePostUbomAssembliesMutation } from "@/redux/slice/api/parts/partsApiSlice";

//Utils
import { scrollToSelectedUbomItem } from "@/utils/scrollToSelectedUbom";

const Aggregate = ({ aggregateData }: { aggregateData: any }) => {
  const dispatch = useDispatch();
  const { selectedItem, structure } = useSelector(
    (state: RootState) => state.parts
  );

  const [
    postUbomAssemblies,
    {
      data: assemblyData,
      isLoading: isAssemblyLoading,
      isError: isAssemblyError,
    },
  ] = usePostUbomAssembliesMutation();

  // Initialize state from localStorage
  const [openAggregate, setOpenAggregate] = useState<string>(() => {
    return localStorage.getItem("openUbomAggregate") || "";
  });

  // Function to clear all child-level localStorage data (only when aggregate doesn't exist)
  const clearChildStoredData = () => {
    // UbomAggregate level
    localStorage.removeItem("openUbomAggregate");
    localStorage.removeItem("selectedUbomAggregateItem");
    localStorage.removeItem("ubomAggregateStructure");

    // UbomAssembly level (child) - only clear when aggregate doesn't exist
    localStorage.removeItem("selectedUbomAssemblyId");
    localStorage.removeItem("ubomAssemblyStructure");
    localStorage.removeItem("selectedUbomAssemblyItem");
    localStorage.removeItem("ubomAssemblyPartsData");
    localStorage.removeItem("ubomStructureAttributesData");
    localStorage.removeItem("selectedBomData");
    localStorage.removeItem("bomAttributesData");
    localStorage.removeItem("ubomStructureAttributesData");

    localStorage.removeItem("selectedUbomStructureAttributeData");
    localStorage.removeItem("ubomBomAttributesData");
    localStorage.removeItem("selectedUbomBomData");
    localStorage.removeItem("selectedUbomBomAttributeData");

    // Updated to use UBOM state actions
    dispatch(setUbomBomData(null));
    dispatch(setUbomStructureAttributesData(null));
    dispatch(setUbomBomAttributesData(null));
    dispatch(setSelectedUbomBom(null));
    dispatch(setSelectedUbomStructureAttribute(null));
    dispatch(setSelectedUbomBomAttribute(null));
    dispatch(setIsUbomAssemblySelected(false));
  };

  // Restore state on component mount
  useEffect(() => {
    const restoreFromLocalStorage = async () => {
      const savedOpenAggregate = localStorage.getItem("openUbomAggregate");
      const savedSelectedAggregate = localStorage.getItem(
        "selectedUbomAggregateItem"
      );
      const savedAggregateStructure = localStorage.getItem(
        "ubomAggregateStructure"
      );

      if (
        savedOpenAggregate &&
        savedSelectedAggregate &&
        aggregateData?.length > 0
      ) {
        try {
          const parsedSelectedItem = JSON.parse(savedSelectedAggregate);
          const parsedStructure = savedAggregateStructure
            ? JSON.parse(savedAggregateStructure)
            : null;
          const id = Number(savedOpenAggregate.replace("aggregate-", ""));
          const existingAggregate = aggregateData.find(
            (a: any) => a.agg_code === id
          );

          if (existingAggregate) {
            // Always restore the aggregate state first
            setOpenAggregate(savedOpenAggregate);
            dispatch(setSelectedItem(parsedSelectedItem));
            dispatch(setSelectedLevel("aggregate"));

            // Restore structure if available
            if (parsedStructure) {
              dispatch(setStructure(parsedStructure));
            }

            try {
              await postUbomAssemblies({
                agg_code: id,
              }).unwrap();
            } catch (apiError) {
              console.log("Error fetching assembly data:", apiError);
            }
          } else {
            clearChildStoredData();
            setOpenAggregate("");
          }
        } catch (error) {
          console.log(
            "Error restoring UBOM aggregate from localStorage:",
            error
          );
          // Clear all child localStorage on parsing error
          clearChildStoredData();
          setOpenAggregate("");
        }
      }
    };

    if (aggregateData && aggregateData.length > 0) {
      restoreFromLocalStorage();
    }
  }, [aggregateData, dispatch, postUbomAssemblies]);

  const handleAccordionToggle = async (val?: string) => {
    try {
      setOpenAggregate(val || "");

      // Update localStorage
      localStorage.setItem("openUbomAggregate", val || "");

      if (val) {
        const id = Number(val.replace("aggregate-", ""));
        const selectedAggregate = aggregateData.find(
          (a: any) => a.agg_code === id
        );

        if (selectedAggregate) {
          const newStructure = {
            ...structure,
            ubomAggregate: { ...selectedAggregate },
          };

          dispatch(setSelectedItem(selectedAggregate));
          dispatch(setSelectedLevel("aggregate"));
          dispatch(setStructure(newStructure));

          // Save to localStorage
          localStorage.setItem(
            "selectedUbomAggregateItem",
            JSON.stringify(selectedAggregate)
          );
          localStorage.setItem(
            "ubomAggregateStructure",
            JSON.stringify(newStructure)
          );
        }

        try {
          await postUbomAssemblies({
            agg_code: Number(selectedAggregate?.agg_code),
          }).unwrap();
          setTimeout(() => {
            scrollToSelectedUbomItem("ubomAggregate");
          }, 100);
        } catch (apiError) {
          console.log("Error fetching assembly data:", apiError);
        }
      } else {
        // Accordion is being closed - PROPERLY reset structure
        const resetStructure = {
          ...structure,
          ubomAggregate: {},
          assembly: {}, // Reset assembly data when aggregate closes
        };

        dispatch(setSelectedItem(null));
        dispatch(setSelectedLevel("fert")); // Reset to parent level
        dispatch(setStructure(resetStructure));

        // Clear ALL child-level localStorage data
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
        onValueChange={handleAccordionToggle}
        value={openAggregate}
      >
        {aggregateData?.map((aggregate: any) => {
          const val = `aggregate-${aggregate.agg_code}`;
          const isOpen = openAggregate === val;
          const isSel = selectedItem?.agg_code === aggregate.agg_code;
          return (
            <AccordionItem
              key={aggregate.agg_code}
              value={val}
              className="border-none"
            >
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
                  className={`text-md ${isOpen ? "font-bold" : "font-normal"}`}
                >
                  {aggregate.aggregate_name?.toUpperCase()}
                </p>
              </AccordionTrigger>

              <AccordionContent
                className={`p-0 m-0  ${isSel ? "text-border" : ""}`}
              >
                {isAssemblyLoading ? (
                  <h1 className="text-muted text sm italic ml-5 mb-2">
                    Loading...
                  </h1>
                ) : isAssemblyError || assemblyData?.data?.length === 0 ? (
                  <h1 className="text-muted-foreground text sm italic ml-5 mb-2">
                    No assembly available!
                  </h1>
                ) : (
                  <Assembly
                    assemblyData={(assemblyData && assemblyData) || []}
                  />
                )}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
};

export default Aggregate;
