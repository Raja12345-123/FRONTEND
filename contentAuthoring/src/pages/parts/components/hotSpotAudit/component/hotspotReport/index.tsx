import { useState, useEffect } from "react";

// Global Components
import GlobalTable from "@/components/core/table";

// Table
import { ColumnDef } from "@tanstack/react-table";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

interface MissingCallout {
  callout: number;
  remark: string;
}

const HotspotReport = () => {
  const { bomCallouts, artCallouts } = useSelector(
    (state: RootState) => state.parts
  );

  // State for missing callouts
  const [missingCallouts, setMissingCallouts] = useState<MissingCallout[]>([]);

  // Function to calculate missing callouts
  const calculateMissingCallouts = (
    bomList: number[],
    artList: number[]
  ): MissingCallout[] => {
    const missing: MissingCallout[] = [];
    const bomSet = new Set(bomList);
    const artSet = new Set(artList);

    // Find callouts in BOM but not in ART
    bomList.forEach((callout) => {
      if (!artSet.has(callout)) {
        missing.push({
          callout,
          remark: "not present in ART",
        });
      }
    });

    // Find callouts in ART but not in BOM
    artList.forEach((callout) => {
      if (!bomSet.has(callout)) {
        missing.push({
          callout,
          remark: "not present in BOM",
        });
      }
    });

    // Sort by callout number for better readability
    return missing.sort((a, b) => a.callout - b.callout);
  };

  // Calculate missing callouts only when BOTH arrays are populated
  useEffect(() => {
    // Only calculate when both arrays have data
    if (bomCallouts.length > 0 && artCallouts.length > 0) {
      const missing = calculateMissingCallouts(bomCallouts, artCallouts);
      setMissingCallouts(missing);
    } else {
      setMissingCallouts([]);
    }
  }, [bomCallouts, artCallouts]);

  // Columns for the missing callouts table
  const columns: ColumnDef<MissingCallout>[] = [
    {
      accessorKey: "callout",
      header: "Callout No.",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "remark",
      header: "Remarks",
      cell: (info) => info.getValue(),
    },
  ];

  // Show loading state when either array is empty
  const isLoading = bomCallouts.length === 0 || artCallouts.length === 0;

  return (
    <div className="h-full flex flex-col border-b">
      <div className="sticky top-0 z-8 h-12 border-b flex items-center p-5">
        <h2 className="font-bold">Hotspot Report</h2>
        <span className="ml-4 text-sm text-gray-500">
          {isLoading
            ? "Loading callouts..."
            : `(${missingCallouts.length} missing callouts)`}
        </span>
      </div>

      <div className="h-[85%] overflow-y-auto">
        <div className="w-full h-full">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-500 text-xs">
                <div>Waiting for BOM and ART callouts to load...</div>
              </div>
            </div>
          ) : (
            <GlobalTable<MissingCallout>
              data={missingCallouts}
              columns={columns}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default HotspotReport;
