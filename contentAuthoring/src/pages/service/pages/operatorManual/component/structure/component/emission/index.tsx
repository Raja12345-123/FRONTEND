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

//Redux
import { useDispatch, useSelector } from "react-redux";
import {
  setStructure,
  setSelectedItem,
  setSelectedLevel,
} from "@/redux/slice/state/service/serviceSlice";
import { RootState } from "@/redux/store/store";
import Application from "../application";
// import { usePostEmissionMutation } from "@/redux/slice/api/global/globalApiSlice";

// Static emission data
const emissionData = [
  {
    emission_id: 1,
    emission_type: "BS1",
  },
  {
    emission_id: 2,
    emission_type: "BS3",
  },
  {
    emission_id: 3,
    emission_type: "BS4",
  },
  {
    emission_id: 4,
    emission_type: "BS6",
  },
];

const Emission = () => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel } = useSelector(
    (state: RootState) => state.service
  );

  const [openEmission, setOpenEmission] = useState<string>("");

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true && opKey !== "isCopy" && opKey !== "isCut"
      )
  );
  const handleEmissionToggle = (val: string | undefined) => {
    if (isAnyOperationActive) return;

    setOpenEmission(val || "");

    if (val) {
      const id = Number(val.replace("emission-", ""));
      const selectedEmission = emissionData.find((e) => e.emission_id === id);
      if (selectedEmission) {
        dispatch(setSelectedItem(selectedEmission));
        dispatch(setSelectedLevel("emission"));
        dispatch(
          setStructure({
            ...structure,
            emission: { ...selectedEmission },
          })
        );
      }
    } else {
      dispatch(setSelectedItem(null));
      dispatch(setSelectedLevel("division"));
      dispatch(
        setStructure({
          ...structure,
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
      value={openEmission}
      onValueChange={handleEmissionToggle}
    >
      {emissionData.map((emission) => {
        const emissionVal = `emission-${emission.emission_id}`;
        const isOpen = openEmission === emissionVal;

        return (
          <AccordionItem
            key={emission.emission_id}
            value={emissionVal}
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
                <CircleMinus className="w-[21px] text-secondary" />
              ) : (
                <CirclePlus className="w-[21px] text-gray-800" />
              )}
              <p className={`text-md  ${isOpen ? "font-bold" : "font-normal"}`}>
                {emission.emission_type}
              </p>
            </AccordionTrigger>
            <AccordionContent className="p-0 m-0 ml-3">
              <Application />
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

export default Emission;
