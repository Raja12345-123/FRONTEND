import { useState } from "react";

//Icons (simple SVG components)
const CircleMinus = ({
  className,
  style,
}: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 12h8"/>
  </svg>
);

const CirclePlus = ({
  className,
  style,
}: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 8v8M8 12h8"/>
  </svg>
);

//Components
import Application from "../application";

interface EmissionData {
  emission_id: number;
  emission_type: string;
}

interface EmissionProps {
  div_id: number;
  onSelectionChange?: (selection: any) => void;
}

// Static emission data based on division
const getEmissionData = (divId: number): EmissionData[] => {
  switch (divId) {
    case 1: // Domestic
      return [
        { emission_id: 1, emission_type: "BS1" },
        { emission_id: 2, emission_type: "BS3" },
        { emission_id: 3, emission_type: "BS4" },
        { emission_id: 4, emission_type: "BS6" },
      ];
    default:
      return [];
  }
};

const Emission = ({ div_id, onSelectionChange }: EmissionProps) => {
  const [openEmission, setOpenEmission] = useState<string>("");
  const emissionData = getEmissionData(div_id);

  const handleEmissionToggle = (val: string | undefined) => {
    setOpenEmission(val || "");

    if (val) {
      const id = Number(val.replace("emission-", ""));
      const selectedEmission = emissionData.find((e) => e.emission_id === id);
      if (selectedEmission && onSelectionChange) {
        onSelectionChange({
          division: { div_id, div_name: div_id === 1 ? "Domestic" : div_id === 2 ? "Export" : "Non Auto" },
          emission: selectedEmission,
          level: "emission"
        });
      }
    } else {
      if (onSelectionChange) {
        onSelectionChange({
          division: { div_id, div_name: div_id === 1 ? "Domestic" : div_id === 2 ? "Export" : "Non Auto" },
          emission: null,
          level: "division"
        });
      }
    }
  };

  // No data
  if (!emissionData.length) {
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">No Emission Found!</p>
      </div>
    );
  }

  return (
    <div>
      {emissionData.map((emission) => {
        const emissionVal = `emission-${emission.emission_id}`;
        const isOpen = openEmission === emissionVal;

        return (
          <div key={emission.emission_id} className="border-none">
            {/* Emission Button */}
            <button
              onClick={() => handleEmissionToggle(isOpen ? "" : emissionVal)}
              className="w-full justify-start items-center gap-2 no-underline hover:no-underline m-0 py-2 pl-6 flex cursor-pointer hover:bg-gray-50"
              style={{ borderRadius: '4px' }}
            >
              {isOpen ? (
                <CircleMinus className="w-4 h-4" style={{ color: '#6c757d' }} />
              ) : (
                <CirclePlus className="w-4 h-4" style={{ color: '#6c757d' }} />
              )}
              <span className="text-sm" style={{ color: '#495057' }}>
                {emission.emission_type}
              </span>
            </button>

            {/* Emission Content */}
            {isOpen && (
              <div className="p-0 m-0 ml-3">
                <Application
                  div_id={div_id}
                  emission_id={emission.emission_id}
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

export default Emission;