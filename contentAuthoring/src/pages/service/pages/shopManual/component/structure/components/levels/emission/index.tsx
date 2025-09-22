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
import Application from "../application";

//Redux
import { useDispatch, useSelector } from "react-redux";
import {
  setStructure,
  setSelectedItem,
  setSelectedLevel,
} from "@/redux/slice/state/service/serviceSlice";
import { RootState } from "@/redux/store/store";
import { useGetApplicationsMutation } from "@/redux/slice/api/service/serviceApiSlice";
// import { usePostEmissionMutation } from "@/redux/slice/api/global/globalApiSlice";

interface EmissionProps {
  emissionData: any[];
  div_id: number;
  isLoading: boolean;
}

// Static emission data
// const emissionData = [
//   {
//     emission_id: 1,
//     emission_type: "BS1",
//   },
//   {
//     emission_id: 2,
//     emission_type: "BS3",
//   },
//   {
//     emission_id: 3,
//     emission_type: "BS4",
//   },
//   {
//     emission_id: 4,
//     emission_type: "BS6",
//   },
// ];

const Emission = ({ emissionData, div_id, isLoading }: EmissionProps) => {
  const dispatch = useDispatch();
  const { structure, operationsByLevel } = useSelector(
    (state: RootState) => state.service
  );

  const [openEmission, setOpenEmission] = useState<string>("");

  const [
    getApplication,
    { data: applications = [], isLoading: isApplicationsLoading },
  ] = useGetApplicationsMutation();

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true && opKey !== "isCopy" && opKey !== "isCut"
      )
  );
  const handleEmissionToggle = async (val: string | undefined) => {
    if (isAnyOperationActive) return;

    setOpenEmission(val || "");

    if (val) {
      const id = Number(val.replace("emission-", ""));

      if (id) {
        await getApplication({ div_id: div_id, emission_id: id }); // Fetch if not cached
      }

      const selectedEmission = emissionData.find(
        (e: { emission_id: number }) => e.emission_id === id
      );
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

  // Loading
  if (isLoading)
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">Loading...</p>{" "}
      </div>
    );
  // No data
  if (!emissionData.length)
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">No Emission Found!</p>{" "}
      </div>
    );

  return (
    <Accordion
      type="single"
      collapsible
      value={openEmission}
      onValueChange={handleEmissionToggle}
    >
      {emissionData.map((emission: any) => {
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
