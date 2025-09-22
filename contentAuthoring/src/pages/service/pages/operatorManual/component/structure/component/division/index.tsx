import { useState } from "react";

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
} from "@/redux/slice/state/service/serviceSlice";
import { RootState } from "@/redux/store/store";
// import { useGetDivisionQuery } from "@/redux/slice/api/global/globalApiSlice";

// Static division data
const divisionData = [
  { div_id: 1, div_name: "Domestic" },
  { div_id: 2, div_name: "International" },
];

const Division = () => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel } = useSelector(
    (state: RootState) => state.service
  );

  const [openDivision, setOpenDivision] = useState<string>("");

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true && opKey !== "isCopy" && opKey !== "isCut"
      )
  );

  const handleDivisionToggle = (val: string | undefined) => {
    if (isAnyOperationActive) return;

    setOpenDivision(val || "");
    if (val) {
      const id = Number(val.replace("division-", ""));
      const selectedDivision = divisionData.find((d) => d.div_id === id);
      if (selectedDivision) {
        dispatch(setSelectedItem(selectedDivision));
        dispatch(setSelectedLevel("division"));
        dispatch(
          setStructure({
            ...structure,
            division: { ...selectedDivision },
          })
        );
      }
    } else {
      dispatch(setSelectedItem(null));
      dispatch(setSelectedLevel("division"));
      dispatch(
        setStructure({
          division: {},
          emission: {},
          application: {},
          model: {},
          aggregate: {},
          child: {},
          subChild: {},
        })
      );
    }
  };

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
            <AccordionContent className="p-0 m-0 ml-3">
              <Emission />
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

export default Division;
