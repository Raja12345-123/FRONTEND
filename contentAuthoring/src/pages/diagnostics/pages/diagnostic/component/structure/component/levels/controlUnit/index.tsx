import { useState } from "react";

//Icons
import { CircleMinus, CirclePlus } from "lucide-react";

//UI Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

//Global Components
import Menu from "@/components/core/structure/component/menu";

//Components
import DataSet from "../dataSet";

//Redux
import { setSelectedLevel } from "@/redux/slice/state/diagnostic/diagnosticSlice";
import { useDispatch } from "react-redux";

const controlUnitData = [
  { id: 1, control_unit_name: "Control Unit 1" },
  { id: 2, control_unit_name: "Control Unit 2" },
  { id: 3, control_unit_name: "Control Unit 3" },
];

const ControlUnit = () => {
  const dispatch = useDispatch();

  const [openControlUnit, setOpenControlUnit] = useState<string>("");

  const handleControlUnitToggle = async (val: string | undefined) => {
    setOpenControlUnit(val || "");
  };
  return (
    <Accordion
      type="single"
      collapsible
      onValueChange={handleControlUnitToggle}
    >
      {controlUnitData.map((controlUnit) => {
        const controlUnitVal = `controlUnit-${controlUnit.id}`;
        const isOpen = openControlUnit === controlUnitVal;

        return (
          <AccordionItem
            key={controlUnit.id}
            value={controlUnitVal}
            className="border-none"
          >
            <Menu>
              <div
                onContextMenu={() => {
                  dispatch(setSelectedLevel("controlUnit"));
                }}
              >
                <AccordionTrigger className="justify-start items-center gap-2 text-md no-underline hover:no-underline cursor-pointer [&>svg:last-child]:hidden m-0 py-1.5">
                  {isOpen ? (
                    <CircleMinus className="w-4 text-secondary" />
                  ) : (
                    <CirclePlus className="w-4 text-secondary" />
                  )}
                  {controlUnit.control_unit_name}
                </AccordionTrigger>
              </div>
            </Menu>

            <AccordionContent className="p-0 m-0 ml-3">
              <DataSet />
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

export default ControlUnit;
