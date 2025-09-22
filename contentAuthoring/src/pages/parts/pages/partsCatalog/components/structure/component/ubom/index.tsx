import { useState, useEffect } from "react";
import { CircleMinus, CirclePlus } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { useLazyGetUbomAggregatesQuery } from "@/redux/slice/api/parts/partsApiSlice";
import Aggregate from "./component/aggregate";

//Utils
import {
  scrollToDeepestUbomSelectionWhenReady,
  scrollToSelectedUbomItem,
} from "@/utils/scrollToSelectedUbom";
import { useDispatch } from "react-redux";
import {
  setUbomBomAttributesData,
  setUbomBomData,
  setIsUbomAssemblySelected,
  setSelectedUbomBom,
  setSelectedUbomBomAttribute,
  setSelectedUbomStructureAttribute,
  setUbomStructureAttributesData,
} from "@/redux/slice/state/parts/partsSlice";

const UBOM_ITEM_ID = "ubom-section";

const Ubom = () => {
  const dispatch = useDispatch();

  // UPDATED: Use lazy query instead of regular query
  const [
    getUbomAggregates,
    {
      data: ubomData,
      isLoading: isUbomDataLoading,
      isError: isUbomDataError,
      isFetching: isUbomDataFetching,
    },
  ] = useLazyGetUbomAggregatesQuery();

  // Initialize state from localStorage
  const [openSection, setOpenSection] = useState<string>(() => {
    return localStorage.getItem("openUbomSection") || "";
  });

  // State to track if data has been fetched
  const [hasDataBeenFetched, setHasDataBeenFetched] = useState(false);

  // Function to clear all child-level localStorage data
  const clearUbomChildLocalStorage = () => {
    // UBOM level
    localStorage.removeItem("openUbomSection");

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

    // Updated to use UBOM state actions
    dispatch(setUbomBomData(null));
    dispatch(setUbomStructureAttributesData(null));
    dispatch(setUbomBomAttributesData(null));
    dispatch(setSelectedUbomBom(null));
    dispatch(setSelectedUbomStructureAttribute(null));
    dispatch(setSelectedUbomBomAttribute(null));
    dispatch(setIsUbomAssemblySelected(false));
  };

  // UPDATED: Handle accordion section toggle with lazy loading
  const handleSectionToggle = async (sectionId: string) => {
    const newOpenSection = sectionId === openSection ? "" : sectionId;
    setOpenSection(newOpenSection);

    // Update localStorage
    localStorage.setItem("openUbomSection", newOpenSection);

    if (newOpenSection !== "") {
      // UBOM section is opening - trigger API call if data hasn't been fetched
      if (!hasDataBeenFetched) {
        try {
          await getUbomAggregates().unwrap();
          setHasDataBeenFetched(true);
        } catch (error) {
          console.error("❌ Error fetching UBOM data:", error);
        }
      }

      // Scroll to section for immediate user interaction
      setTimeout(() => {
        scrollToSelectedUbomItem("ubomSection");
      }, 100);
    } else {
      // Clear ALL child localStorage when UBOM section is closing
      clearUbomChildLocalStorage();
    }
  };

  // UPDATED: Restore state and fetch data if needed on component mount
  useEffect(() => {
    const restoreFromLocalStorage = async () => {
      const savedOpenSection = localStorage.getItem("openUbomSection");

      if (savedOpenSection && savedOpenSection === UBOM_ITEM_ID) {
        setOpenSection(savedOpenSection);

        // If accordion should be open on mount, fetch data
        if (!hasDataBeenFetched) {
          try {
            await getUbomAggregates().unwrap();
            setHasDataBeenFetched(true);

            // Trigger scroll after data is loaded
            setTimeout(() => {
              scrollToDeepestUbomSelectionWhenReady();
            }, 200);
          } catch (error) {
            console.error("Error fetching UBOM data on restore:", error);
          }
        }
      }
    };

    restoreFromLocalStorage();
  }, []); // Empty dependency array since we only want this to run on mount

  // UPDATED: Scroll effect that depends on data being available
  useEffect(() => {
    if (ubomData && ubomData.length > 0 && openSection === UBOM_ITEM_ID) {
      const savedOpenSection = localStorage.getItem("openUbomSection");

      if (savedOpenSection) {
        // Trigger scroll to deepest level after data is available
        setTimeout(() => {
          scrollToDeepestUbomSelectionWhenReady();
        }, 100);
      }
    }
  }, [ubomData, openSection]);

  const isOpen = openSection === UBOM_ITEM_ID;
  const isLoading = isUbomDataLoading || isUbomDataFetching;

  return (
    <Accordion
      type="single"
      collapsible
      value={openSection}
      onValueChange={handleSectionToggle}
    >
      <AccordionItem value={UBOM_ITEM_ID} className="border-none">
        <AccordionTrigger
          value={UBOM_ITEM_ID}
          onContextMenu={(e) => e.preventDefault()}
          className="justify-start items-center gap-1.5 text-md no-underline hover:no-underline rounded-sm hover:bg-accent m-0 py-1.5 px-2 [&>svg:last-child]:hidden"
        >
          {isOpen ? (
            <CircleMinus className="w-[21px] text-secondary" />
          ) : (
            <CirclePlus className="w-[21px] text-gray-800" />
          )}
          <p className={`text-md ${isOpen ? "font-bold" : "font-normal"}`}>
            UBOM
          </p>
        </AccordionTrigger>
        <AccordionContent className="p-0 m-0 ml-3">
          {isLoading ? (
            <div className="text-muted-foreground text-sm italic ml-5 mb-2">
              Loading UBOM data...
            </div>
          ) : isUbomDataError ? (
            <div className="text-muted-foreground text-sm italic ml-5 mb-2">
              Error loading UBOM data
            </div>
          ) : ubomData && ubomData.length > 0 ? (
            <Aggregate aggregateData={ubomData} />
          ) : hasDataBeenFetched && (!ubomData || ubomData.length === 0) ? (
            <div className="text-muted-foreground text-sm italic ml-5 mb-2">
              No UBOM data available
            </div>
          ) : null}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default Ubom;
