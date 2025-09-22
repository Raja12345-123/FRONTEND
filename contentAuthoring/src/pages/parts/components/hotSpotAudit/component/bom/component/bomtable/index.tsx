import { useEffect, useRef, useState, useCallback, useMemo } from "react";

//TanStack Table
import {
  useReactTable,
  getCoreRowModel,
  ColumnDef,
  flexRender,
  RowSelectionState,
} from "@tanstack/react-table";

//UI Components
import { Checkbox } from "@/components/ui/checkbox";

//Types
import { BomTableProps } from "../../../../types";

// Redux
import { setHighlightParts } from "@/redux/slice/state/parts/partsSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

const BomTable = <T,>({
  data,
  columns,
  enableRowSelection,
}: BomTableProps<T>) => {
  const dispatch = useDispatch();
  const { highlightParts } = useSelector((state: RootState) => state.parts);

  // State for row selection
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  // Use ref to track the source of selection changes
  const isUpdatingFromReduxRef = useRef(false);
  const lastHighlightPartsRef = useRef<number[]>([]);
  const lastRowSelectionRef = useRef<RowSelectionState>({});

  // Debounced update function to prevent rapid state changes
  const debouncedUpdateRef = useRef<NodeJS.Timeout | null>(null);

  // Memoize callout mapping to prevent unnecessary recalculations
  const calloutToIndexMap = useMemo(() => {
    const map = new Map<number, number[]>();
    data.forEach((row, index) => {
      const callout = (row as any).callout;
      if (callout !== undefined) {
        const key = Number(callout);
        if (!map.has(key)) {
          map.set(key, []);
        }
        map.get(key)?.push(index);
      }
    });
    return map;
  }, [data]);

  // Memoize index to callout mapping
  const indexToCalloutMap = useMemo(() => {
    const map = new Map<number, number>();
    data.forEach((row, index) => {
      const rowData = row as any;
      if (rowData && rowData.callout) {
        map.set(index, Number(rowData.callout));
      }
    });
    return map;
  }, [data]);

  // Optimized function to check if arrays are equal
  const arraysEqual = useCallback((a: number[], b: number[]) => {
    if (a.length !== b.length) return false;
    const sortedA = [...a].sort((x, y) => x - y);
    const sortedB = [...b].sort((x, y) => x - y);
    return sortedA.every((val, i) => val === sortedB[i]);
  }, []);

  // Optimized function to check if row selections are equal
  const rowSelectionsEqual = useCallback(
    (a: RowSelectionState, b: RowSelectionState) => {
      const keysA = Object.keys(a).filter((key) => a[key]);
      const keysB = Object.keys(b).filter((key) => b[key]);
      if (keysA.length !== keysB.length) return false;
      return keysA.every((key) => b[key] === true);
    },
    []
  );

  // Sync highlightParts from Redux to table selection (optimized)
  useEffect(() => {
    if (!enableRowSelection) return;

    // Check if highlightParts actually changed
    if (arraysEqual(highlightParts, lastHighlightPartsRef.current)) {
      return;
    }

    // Clear any pending debounced updates
    if (debouncedUpdateRef.current) {
      clearTimeout(debouncedUpdateRef.current);
    }

    isUpdatingFromReduxRef.current = true;
    lastHighlightPartsRef.current = [...highlightParts];

    const newRowSelection: RowSelectionState = {};

    // Use the memoized mapping for better performance
    highlightParts.forEach((calloutNumber) => {
      const indices = calloutToIndexMap.get(calloutNumber);
      if (indices && indices.length) {
        indices.forEach((i) => {
          newRowSelection[i.toString()] = true;
        });
      }
    });

    // Only update if the selection actually changed
    if (!rowSelectionsEqual(newRowSelection, rowSelection)) {
      setRowSelection(newRowSelection);
      lastRowSelectionRef.current = { ...newRowSelection };
    }

    // Use a longer timeout to ensure all state updates complete
    debouncedUpdateRef.current = setTimeout(() => {
      isUpdatingFromReduxRef.current = false;
    }, 50);
  }, [
    highlightParts,
    enableRowSelection,
    calloutToIndexMap,
    rowSelection,
    arraysEqual,
    rowSelectionsEqual,
  ]);

  // Handle row selection changes and update highlightParts (optimized)
  useEffect(() => {
    if (!enableRowSelection || isUpdatingFromReduxRef.current) return;

    // Check if rowSelection actually changed
    if (rowSelectionsEqual(rowSelection, lastRowSelectionRef.current)) {
      return;
    }

    // Clear any pending debounced updates
    if (debouncedUpdateRef.current) {
      clearTimeout(debouncedUpdateRef.current);
    }

    lastRowSelectionRef.current = { ...rowSelection };

    const selectedCalloutNumbersSet = new Set<number>();

    Object.keys(rowSelection).forEach((rowIndex) => {
      if (rowSelection[rowIndex]) {
        const callout = indexToCalloutMap.get(parseInt(rowIndex));
        if (callout !== undefined) {
          selectedCalloutNumbersSet.add(callout);
        }
      }
    });

    const selectedCalloutNumbers = Array.from(selectedCalloutNumbersSet);
    // Only dispatch if the selection actually changed
    if (!arraysEqual(highlightParts, selectedCalloutNumbers)) {
      // Use debounced update to prevent rapid Redux updates
      debouncedUpdateRef.current = setTimeout(() => {
        dispatch(setHighlightParts(selectedCalloutNumbers));
      }, 10);
    }
  }, [
    rowSelection,
    enableRowSelection,
    indexToCalloutMap,
    highlightParts,
    dispatch,
    arraysEqual,
    rowSelectionsEqual,
  ]);

  // Cleanup debounced updates on unmount
  useEffect(() => {
    return () => {
      if (debouncedUpdateRef.current) {
        clearTimeout(debouncedUpdateRef.current);
      }
    };
  }, []);

  // Memoize columns to prevent unnecessary re-renders
  const modifiedColumns: ColumnDef<T, any>[] = useMemo(() => {
    return columns.map((column, index) => {
      if (index === 0 && enableRowSelection) {
        const anyColumn = column as any;

        const newColumn: ColumnDef<T, any> = {
          ...anyColumn,
          id: column.id || `checkbox-${index}`,
          header: (context) => (
            <div className="flex items-center gap-2">
              <Checkbox
                checked={context.table.getIsAllPageRowsSelected()}
                onCheckedChange={(checked) => {
                  const allIndices = Array.from(
                    calloutToIndexMap.values()
                  ).flat();

                  setRowSelection(() => {
                    const updated: RowSelectionState = {};
                    if (checked) {
                      allIndices.forEach((index) => {
                        updated[index.toString()] = true;
                      });
                    }
                    return updated;
                  });
                }}
                className="size-4 shadow-xs cursor-pointer border-[#D4D0D0] border-2 rounded-xs data-[state=checked]:border-[#133B80] data-[state=checked]:bg-white data-[state=checked]:text-secondary data-[state=checked]:border-2 data-[state=checked]:font-bold"
                id="selectAll"
              />
              {flexRender(column.header, context)}
            </div>
          ),
          cell: (context) => (
            <div className="flex items-center gap-2">
              <Checkbox
                checked={context.row.getIsSelected()}
                onCheckedChange={(checked) => {
                  const callout = (context.row.original as any).callout;
                  const indices = calloutToIndexMap.get(Number(callout)) || [];

                  setRowSelection((prev) => {
                    const updated = { ...prev };
                    indices.forEach((i) => {
                      updated[i.toString()] = !!checked;
                    });
                    return updated;
                  });
                }}
                className="size-4 shadow-xs cursor-pointer border-[#D4D0D0] border-2 rounded-xs data-[state=checked]:border-[#133B80] data-[state=checked]:bg-white data-[state=checked]:text-[#133B80] data-[state=checked]:border-2 data-[state=checked]:font-bold"
              />
              {flexRender(column.cell, context)}
            </div>
          ),
        };
        return newColumn;
      }
      return column;
    });
  }, [columns, enableRowSelection, calloutToIndexMap]);

  // Table instance with memoized configuration
  const table = useReactTable<T>({
    data,
    columns: modifiedColumns,
    state: {
      rowSelection,
    },
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    enableRowSelection: enableRowSelection || false,
  });

  return (
    <div className="w-full h-full space-y-4 flex flex-col" data-table-container>
      <div className="overflow-auto">
        <table className="table-auto w-full max-w-full border-collapse text-sm">
          <thead className="sticky top-0 z-7 bg-accent">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="whitespace-nowrap border-b px-4 py-3 text-left"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="whitespace-nowrap px-4 py-3">
                    {(() => {
                      const rawValue = cell.getValue();

                      if (
                        rawValue === null ||
                        rawValue === undefined ||
                        rawValue === ""
                      ) {
                        return "-";
                      }

                      return flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      );
                    })()}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BomTable;
