import { useState } from "react";

//Icons
import { BookText, FileVideo, Settings, TriangleAlert } from "lucide-react";

//UI Components
import { Button } from "@/components/ui/button";

const FilterButtons = () => {
  const [selectedButton, setSelectedButton] = useState<string | null>(null); // Tracks selected filter

  // Button config with label, icon, and empty onClick handlers for now
  const buttons = [
    { label: "Parts", icon: <Settings />, onClick: () => {} },
    { label: "Manuals", icon: <BookText />, onClick: () => {} },
    { label: "Diagnostics", icon: <TriangleAlert />, onClick: () => {} },
    { label: "Competency Development", icon: <FileVideo />, onClick: () => {} },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {buttons.map((button) => (
        <Button
          key={button.label}
          size={"sm"}
          variant={selectedButton === button.label ? "default" : "outline"} // Highlight selected button
          className="rounded-full text-sm sm:text-xs"
          onClick={() => setSelectedButton(button.label)} // Updates selection
        >
          {button.icon}
          {button.label}
        </Button>
      ))}
    </div>
  );
};

export default FilterButtons;
