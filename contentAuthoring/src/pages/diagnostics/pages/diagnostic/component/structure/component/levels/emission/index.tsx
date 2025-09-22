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

// Static emission data
const emissionData = [
  { id: 1, emission_name: "Emission 1" },
  { id: 2, emission_name: "Emission 2" },
  { id: 3, emission_name: "Emission 3" },
];

const Emission = () => {
  const [openEmission, setOpenEmission] = useState<string>("");

  const handleEmissionToggle = (val: string | undefined) => {
    setOpenEmission(val || "");
  };

  return (
    <Accordion type="single" collapsible onValueChange={handleEmissionToggle}>
      {emissionData.map((emission) => {
        const emissionVal = `emission-${emission.id}`;
        const isOpen = openEmission === emissionVal;

        return (
          <AccordionItem
            key={emission.id}
            value={emissionVal}
            className="border-none"
          >
            <AccordionTrigger
              onContextMenu={(e) => {
                e.preventDefault();
              }}
              className="justify-start items-center gap-1.5  text-md no-underline hover:no-underline cursor-pointer [&>svg:last-child]:hidden m-0 py-2"
            >
              {isOpen ? (
                <CircleMinus className="w-5 text-secondary" />
              ) : (
                <CirclePlus className="w-5 text-secondary" />
              )}
              {emission.emission_name}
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
