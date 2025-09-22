import { useState } from "react";

//Icons (simple SVG components)
const CircleMinus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 12h8"/>
  </svg>
);

const CirclePlus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 8v8M8 12h8"/>
  </svg>
);

//Components
import Emission from "../emission";

interface DivisionData {
  div_id: number;
  div_name: string;
}

interface DivisionProps {
  onSelectionChange?: (selection: any) => void;
}

// Static division data - matching shop manual structure
const divisionData: DivisionData[] = [
  { div_id: 1, div_name: "Domestic" },
  { div_id: 2, div_name: "Export" },
  { div_id: 3, div_name: "Non Auto" },
];

const Division = ({ onSelectionChange }: DivisionProps) => {
  const [openDivision, setOpenDivision] = useState<string>("");

  const handleDivisionToggle = (val: string | undefined) => {
    setOpenDivision(val || "");
    
    if (val) {
      const id = Number(val.replace("division-", ""));
      const selectedDivision = divisionData.find((d) => d.div_id === id);
      if (selectedDivision && onSelectionChange) {
        onSelectionChange({
          division: selectedDivision,
          level: "division"
        });
      }
    } else {
      if (onSelectionChange) {
        onSelectionChange({
          division: null,
          level: "division"
        });
      }
    }
  };

  return (
    <div>
      {divisionData.map((division) => {
        const divisionVal = `division-${division.div_id}`;
        const isOpen = openDivision === divisionVal;

        return (
          <div key={division.div_id} className="border-none">
            {/* Division Button */}
            <button
              onClick={() => handleDivisionToggle(isOpen ? "" : divisionVal)}
              className="w-full justify-start items-center gap-2 no-underline hover:no-underline m-0 py-2 px-0 flex cursor-pointer hover:bg-gray-50"
              style={{ borderRadius: '4px' }}
            >
              {isOpen ? (
                <CircleMinus className="w-5 h-5 text-gray-500" />
              ) : (
                <CirclePlus className="w-5 h-5 text-gray-500" />
              )}
              <span className="text-sm font-medium" style={{ color: '#495057' }}>
                {division.div_name}
              </span>
            </button>

            {/* Division Content */}
            {isOpen && (
              <div className="p-0 m-0 ml-3">
                <Emission
                  div_id={division.div_id}
                  onSelectionChange={onSelectionChange}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Division;