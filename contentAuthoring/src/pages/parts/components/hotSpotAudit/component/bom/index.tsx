import { useEffect, useRef, useCallback, useState } from "react";

//Table
import { ColumnDef, CellContext } from "@tanstack/react-table";

//Redux
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { setBomCallouts } from "@/redux/slice/state/parts/partsSlice";

//Components
import BomTable from "./component/bomtable";

//Types
import { PartsListResponse } from "../../types";

const Bom = () => {
  const dispatch = useDispatch();
  const { bomData, highlightParts } = useSelector(
    (state: RootState) => state.parts
  );

  // State for callouts
  const [callouts, setCallouts] = useState<string[]>([]);

  // Refs for auto-scroll functionality
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const prevHighlightPartsRef = useRef<number[]>([]);

  // Populate callouts when bomData is loaded
  useEffect(() => {
    if (bomData && bomData.length > 0) {
      const extractedCallouts = bomData.map((item: PartsListResponse) =>
        parseInt(item.callout || "0", 10)
      );
      setCallouts(extractedCallouts);
      dispatch(setBomCallouts(extractedCallouts));
    } else {
      setCallouts([]);
      dispatch(setBomCallouts([]));
    }
  }, [bomData]);

  // Helper function to check if a part is highlighted
  const isPartHighlighted = useCallback(
    (callout: string): boolean => {
      const calloutNumber = parseInt(callout);
      return highlightParts.includes(calloutNumber);
    },
    [highlightParts]
  );

  // Function to scroll to top of the table
  const scrollToTop = useCallback(() => {
    const tableContainer = tableContainerRef.current;
    if (!tableContainer) {
      console.log("No table container ref found");
      return;
    }

    const bomTableScrollContainer = tableContainer.querySelector(
      "[data-table-container] .overflow-auto"
    );
    if (!bomTableScrollContainer) {
      console.log("No BomTable scroll container found");
      return;
    }

    bomTableScrollContainer.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  // Function to scroll to specific row
  const scrollToRow = useCallback(
    (rowIndex: number) => {
      const tableContainer = tableContainerRef.current;

      if (!tableContainer) {
        console.log("No table container found");
        return;
      }

      const bomTableScrollContainer = tableContainer.querySelector(
        "[data-table-container] .overflow-auto"
      );

      if (!bomTableScrollContainer) {
        console.log("No BomTable scroll container found");
        return;
      }

      const tableElement = bomTableScrollContainer.querySelector("table");
      if (!tableElement) {
        console.log("No table element found");
        return;
      }

      const tbody = tableElement.querySelector("tbody");
      if (!tbody) {
        return;
      }

      const targetRow = tbody.children[rowIndex] as HTMLElement;
      if (!targetRow) {
        return;
      }

      // Calculate scroll position
      const containerHeight = bomTableScrollContainer.clientHeight;
      const rowHeight = targetRow.offsetHeight;
      const rowTop = targetRow.offsetTop;
      const scrollTop = rowTop - containerHeight / 2 + rowHeight / 2;

      bomTableScrollContainer.scrollTo({
        top: Math.max(0, scrollTop),
        behavior: "smooth",
      });

      // Visual feedback
      targetRow.style.transition = "background-color 0.3s ease";

      setTimeout(() => {
        targetRow.style.backgroundColor = "";
        targetRow.style.transition = "";
      }, 2000);
    },
    [bomData]
  );

  // Auto-scroll based on highlight state
  useEffect(() => {
    if (!bomData || bomData.length === 0) {
      console.log("No bomData available");
      return;
    }

    // Check if highlightParts has actually changed
    const hasChanged =
      JSON.stringify(prevHighlightPartsRef.current.sort()) !==
      JSON.stringify([...highlightParts].sort());

    if (!hasChanged) return;

    // Update the ref to track current state
    prevHighlightPartsRef.current = [...highlightParts];

    // Small delay to ensure table is fully rendered
    const timeoutId = setTimeout(() => {
      if (highlightParts.length > 0) {
        //Get the  LAST element
        const lastHighlightedCallout =
          highlightParts[highlightParts.length - 1];

        const lastHighlightedIndex = bomData.findIndex((item: any) => {
          const calloutNumber = parseInt(item.callout || "0");
          return calloutNumber === lastHighlightedCallout;
        });

        if (lastHighlightedIndex !== -1) {
          scrollToRow(lastHighlightedIndex);
        } else {
          console.log("Callout not found in bomData");
        }
      } else {
        scrollToTop();
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [highlightParts, bomData, scrollToRow, scrollToTop]);

  //Table COlumns
  const bomColumns: ColumnDef<PartsListResponse>[] = [
    {
      accessorKey: "callout",
      header: "Callout",
      cell: (context: CellContext<PartsListResponse, any>) => {
        const callout = context.getValue();
        const isHighlighted = isPartHighlighted(callout);

        return (
          <div
            className={`flex items-center ${
              isHighlighted
                ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
                : ""
            }`}
          >
            {callout}
          </div>
        );
      },
    },
    {
      accessorKey: "part_no",
      header: "Part No.",
      cell: (context: CellContext<PartsListResponse, any>) => {
        const row = context.row.original;
        const isHighlighted = isPartHighlighted(row.callout || "");

        return (
          <div
            className={`flex items-center gap-2 ${
              isHighlighted
                ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
                : ""
            }`}
          >
            <span>{row.part_no}</span>
          </div>
        );
      },
    },
    {
      accessorKey: "part_desc",
      header: "Part Description",
      cell: (context: CellContext<PartsListResponse, any>) => {
        const value = context.getValue();
        const row = context.row.original;
        const isHighlighted = isPartHighlighted(row.callout || "");

        return (
          <div
            className={`${
              isHighlighted
                ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
                : ""
            }`}
          >
            {value}
          </div>
        );
      },
    },
    {
      accessorKey: "qty",
      header: "Qty",
      cell: (context: CellContext<PartsListResponse, any>) => {
        const value = context.getValue();
        const row = context.row.original;
        const isHighlighted = isPartHighlighted(row.callout || "");

        return (
          <div
            className={`${
              isHighlighted
                ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
                : ""
            }`}
          >
            {value}
          </div>
        );
      },
    },
    {
      accessorKey: "remarks",
      header: "Remarks",
      cell: (context: CellContext<PartsListResponse, any>) => {
        const value = context.getValue();
        const row = context.row.original;
        const isHighlighted = isPartHighlighted(row.callout || "");

        return (
          <div
            className={`${
              isHighlighted
                ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
                : ""
            }`}
          >
            {value}
          </div>
        );
      },
    },
  ];

  return (
    <div className="h-full w-full flex flex-col border-b">
      <div className="sticky top-0 z-8 h-12 border-b flex items-center p-5">
        <h2 className="font-bold">BOM</h2>
        {/* Optional: Display callouts count for debugging */}
        <span className="ml-4 text-sm text-gray-500">
          ({callouts.length} callouts)
        </span>
      </div>
      <div className="h-[85%] overflow-y-auto" ref={tableContainerRef}>
        <div className="w-full h-full">
          <BomTable<PartsListResponse>
            data={bomData ?? []}
            columns={bomColumns}
            enableRowSelection
          />
        </div>
      </div>
    </div>
  );
};

export default Bom;
