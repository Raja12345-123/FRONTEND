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

interface ApplicationData {
  application_id: number;
  application_name: string;
}

interface ApplicationProps {
  div_id: number;
  emission_id: number;
  onSelectionChange?: (selection: any) => void;
}

// Static application data based on emission - specifically for BS6
const getApplicationData = (divId: number, emissionId: number): ApplicationData[] => {
  if (divId === 1 && emissionId === 4) { // Domestic + BS6
    return [
      { application_id: 1, application_name: "Pro 6000" },
      { application_id: 2, application_name: "Pro 6001" },
      { application_id: 3, application_name: "Pro 6002" },
      { application_id: 4, application_name: "Pro 6003" },
    ];
  }
  return [];
};

const Application = ({ div_id, emission_id, onSelectionChange }: ApplicationProps) => {
  const [openApplication, setOpenApplication] = useState<string>("");
  const applicationData = getApplicationData(div_id, emission_id);

  const handleApplicationToggle = (val: string | undefined) => {
    setOpenApplication(val || "");

    if (val) {
      const id = Number(val.replace("application-", ""));
      const selectedApplication = applicationData.find((a) => a.application_id === id);
      if (selectedApplication && onSelectionChange) {
        onSelectionChange({
          division: { div_id, div_name: "Domestic" },
          emission: { emission_id, emission_type: "BS6" },
          application: selectedApplication,
          level: "application"
        });
      }
    } else {
      if (onSelectionChange) {
        onSelectionChange({
          division: { div_id, div_name: "Domestic" },
          emission: { emission_id, emission_type: "BS6" },
          application: null,
          level: "emission"
        });
      }
    }
  };

  // No data
  if (!applicationData.length) {
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">No Applications Found!</p>
      </div>
    );
  }

  return (
    <div>
      {applicationData.map((application) => {
        const applicationVal = `application-${application.application_id}`;
        const isOpen = openApplication === applicationVal;
        const hasChildren = application.application_id === 2; // Pro 3000 has children

        return (
          <div key={application.application_id} className="border-none">
            {/* Application Button */}
            <button
              onClick={() => handleApplicationToggle(hasChildren ? (isOpen ? "" : applicationVal) : "")}
              className="w-full justify-start items-center gap-2 no-underline hover:no-underline m-0 py-2 pl-12 flex cursor-pointer hover:bg-gray-50"
              style={{ borderRadius: '4px' }}
            >
              {hasChildren ? (
                isOpen ? (
                  <CircleMinus className="w-4 h-4 text-gray-500" />
                ) : (
                  <CirclePlus className="w-4 h-4 text-gray-500" />
                )
              ) : (
                <div className="w-4 h-4" />
              )}
              <span className="text-sm" style={{ color: '#495057' }}>
                {application.application_name}
              </span>
            </button>

            {/* Application Content - Only Pro 3000 has sub-items */}
            {hasChildren && isOpen && (
              <div className="p-0 m-0 ml-3">
                <div className="border-none">
                  <button className="w-full justify-start items-center gap-2 no-underline hover:no-underline m-0 py-2 pl-18 flex cursor-pointer hover:bg-gray-50" style={{ borderRadius: '4px' }}>
                    <div className="w-4 h-4" />
                    <span className="text-sm" style={{ color: '#495057' }}>Pro 3019</span>
                  </button>
                  <button className="w-full justify-start items-center gap-2 no-underline hover:no-underline m-0 py-2 pl-18 flex cursor-pointer hover:bg-gray-50" style={{ borderRadius: '4px' }}>
                    <div className="w-4 h-4" />
                    <span className="text-sm" style={{ color: '#495057' }}>Pro 605050</span>
                  </button>
                  <button className="w-full justify-start items-center gap-2 no-underline hover:no-underline m-0 py-2 pl-18 flex cursor-pointer hover:bg-gray-50" style={{ borderRadius: '4px' }}>
                    <div className="w-4 h-4" />
                    <span className="text-sm" style={{ color: '#495057' }}>Copy of Pro 6048</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Application;