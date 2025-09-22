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
import {
  useGetDivisionsQuery,
  useGetEmissionsMutation,
} from "@/redux/slice/api/service/serviceApiSlice";

// Static division data
// const divisionData = [
//   { div_id: 1, div_name: "Domestic" },
//   { div_id: 2, div_name: "International" },
// ];

const Division = () => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel } = useSelector(
    (state: RootState) => state.service
  );
  const [openDivision, setOpenDivision] = useState<string>("");

  const { data: divisionData = [], isLoading: isDivLoading } =
    useGetDivisionsQuery();
  const [getEmissions, { data: emissions = [], isLoading: isEmissionLoading }] =
    useGetEmissionsMutation();

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true && opKey !== "isCopy" && opKey !== "isCut"
      )
  );

  const handleDivisionToggle = async (val: string | undefined) => {
    if (isAnyOperationActive) return;

    setOpenDivision(val || "");

    if (val) {
      const id = Number(val.replace("division-", ""));
      if (id) {
        await getEmissions({ div_id: id }); // Fetch if not cached
      }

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

  // Loading
  if (isDivLoading)
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">Loading...</p>{" "}
      </div>
    );
  // No data
  if (!divisionData.length)
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">No Dividion Found!</p>{" "}
      </div>
    );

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
              <Emission
                emissionData={emissions}
                div_id={division.div_id}
                isLoading={isEmissionLoading}
              />
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

export default Division;
