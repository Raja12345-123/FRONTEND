import { useState, useCallback } from "react";
import { CircleMinus, CirclePlus } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import Emission from "../emission";
import { useDispatch, useSelector } from "react-redux";
import {
  setStructure,
  setSelectedItem,
  setSelectedLevel,
} from "@/redux/slice/state/training/trainingSlice";
import { RootState } from "@/redux/store/store";
import {
  useGetDivisionQuery,
  usePostEmissionMutation,
} from "@/redux/slice/api/global/globalApiSlice";

const Division = () => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel } = useSelector(
    (state: RootState) => state.training
  );
  const [openDivision, setOpenDivision] = useState<string>("");

  const { data: divisionData = [], isLoading: isDivLoading } =
    useGetDivisionQuery();
  const [getEmissions, { data: emissions = [], isLoading: isEmissionLoading }] =
    usePostEmissionMutation();

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([key, value]) => value && key !== "isCopy" && key !== "isCut"
      )
  );

  const handleDivisionToggle = useCallback(
    async (val: string | undefined) => {
      if (isAnyOperationActive) return;

      const newOpenId = val || "";
      setOpenDivision(newOpenId);

      if (!val) {
        // Collapse all
        dispatch(setSelectedItem(null));
        dispatch(setSelectedLevel("division"));
        dispatch(
          setStructure({
            division: {},
            emission: {},
            application: {},
            model: {},
            topic: {},
          })
        );
        return;
      }

      const divId = Number(val.replace("division-", ""));
      const selectedDivision = divisionData.find((d) => d.div_id === divId);
      if (!selectedDivision) return;

      try {
        await getEmissions({ div_id: divId });

        dispatch(setSelectedItem(selectedDivision));
        dispatch(setSelectedLevel("division"));
        dispatch(
          setStructure({
            ...structure,
            division: selectedDivision,
          })
        );
      } catch (error) {
        console.error("Failed to fetch emissions:", error);
      }
    },
    [divisionData, getEmissions, isAnyOperationActive, structure, dispatch]
  );

  if (isDivLoading) {
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italic">Loading...</p>
      </div>
    );
  }

  if (!divisionData.length) {
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italic">No Division Found!</p>
      </div>
    );
  }

  return (
    <Accordion
      type="single"
      collapsible
      value={openDivision}
      onValueChange={handleDivisionToggle}
    >
      {divisionData.map((division) => {
        const divisionVal = `division-${division.div_id}`;
        const isOpen = openDivision === divisionVal;

        return (
          <AccordionItem
            key={division.div_id}
            value={divisionVal}
            className="border-none"
          >
            <AccordionTrigger
              onContextMenu={(e) => e.preventDefault()}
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
                className={`text-md text-black ${
                  isOpen ? "font-bold" : "font-semibold"
                }`}
              >
                {division.div_name}
              </p>
            </AccordionTrigger>

            {isOpen && (
              <AccordionContent className="p-0 m-0 ml-3">
                <Emission
                  emissionData={emissions}
                  div_id={division.div_id}
                  isLoading={isEmissionLoading}
                />
              </AccordionContent>
            )}
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

export default Division;
