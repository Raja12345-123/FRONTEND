import { useState, useEffect, useMemo } from "react";

// Icons
import { CircleMinus, CirclePlus } from "lucide-react";

// UI Components
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

// Components
import Application from "../application";

// Redux
import { useDispatch, useSelector } from "react-redux";
import {
  setStructure,
  setSelectedItem,
  setSelectedLevel,
} from "@/redux/slice/state/training/trainingSlice";
import { RootState } from "@/redux/store/store";
import { usePostApplicationMutation } from "@/redux/slice/api/global/globalApiSlice";

// Types
interface EmissionProps {
  emissionData: any[];
  div_id: number;
  isLoading: boolean;
}

const Emission = ({ emissionData, div_id, isLoading }: EmissionProps) => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel } = useSelector(
    (state: RootState) => state.training
  );

  const [openEmission, setOpenEmission] = useState<string>("");

  const [
    getApplication,
    { data: applications = [], isLoading: isApplicationsLoading },
  ] = usePostApplicationMutation();

  const isAnyOperationActive = useMemo(() => {
    return Object.values(operationsByLevel).some((levelOps) =>
      Object.entries(levelOps).some(
        ([key, val]) => val === true && key !== "isCopy" && key !== "isCut"
      )
    );
  }, [operationsByLevel]);

  const handleEmissionToggle = (val: string | undefined) => {
    if (isAnyOperationActive) return;
    setOpenEmission(val || "");
  };

  useEffect(() => {
    if (!openEmission) {
      dispatch(setSelectedItem(null));
      dispatch(setSelectedLevel("division"));
      dispatch(
        setStructure({
          ...structure,
          emission: {},
          application: {},
          model: {},
          topic: {},
        })
      );
      return;
    }

    const id = Number(openEmission.replace("emission-", ""));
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

      getApplication({ div_id, emission_id: id });
    }
  }, [openEmission]);

  if (isLoading) {
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italic">Loading...</p>
      </div>
    );
  }

  if (!emissionData.length) {
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italic">No Emission Found!</p>
      </div>
    );
  }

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
              <p className={`text-md ${isOpen ? "font-bold" : "font-normal"}`}>
                {emission.emission_type}
              </p>
            </AccordionTrigger>
            <AccordionContent className="p-0 m-0 ml-3">
              <Application
                applicationData={applications}
                div_id={div_id}
                emission_id={emission.emission_id}
                isLoading={isApplicationsLoading}
              />
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

export default Emission;
