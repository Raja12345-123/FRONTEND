import { useState } from "react";

//Icons
import { CircleMinus, CirclePlus } from "lucide-react";

//UI Components
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

//Components
import ControlUnit from "../controlUnit";

const applicationData = [
  { id: 1, application_name: "Application 1" },
  { id: 2, application_name: "Application 2" },
  { id: 3, application_name: "Application 3" },
];

const Application = () => {
  const [openApplication, setOpenApplication] = useState<string>("");

  const handleApplicationToggle = async (val: string | undefined) => {
    setOpenApplication(val || "");
  };
  return (
    <Accordion
      type="single"
      collapsible
      onValueChange={handleApplicationToggle}
    >
      {applicationData.map((application) => {
        const applicationVal = `application-${application.id}`;
        const isOpen = openApplication === applicationVal;

        return (
          <AccordionItem
            key={application.id}
            value={applicationVal}
            className="border-none"
          >
            <AccordionTrigger
              onContextMenu={(e) => {
                e.preventDefault();
              }}
              className="justify-start items-center gap-2 text-md no-underline hover:no-underline cursor-pointer [&>svg:last-child]:hidden m-0 py-2"
            >
              {isOpen ? (
                <CircleMinus className="w-4.5 text-secondary" />
              ) : (
                <CirclePlus className="w-4.5 text-secondary" />
              )}
              {application.application_name}
            </AccordionTrigger>
            <AccordionContent className="p-0 m-0 ml-3">
              <ControlUnit />
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};

export default Application;
