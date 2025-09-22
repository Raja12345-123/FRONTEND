// import { useEffect, useRef, useState, useCallback, useMemo } from "react";

// //TanStack Table
// import {
//   useReactTable,
//   getCoreRowModel,
//   getSortedRowModel,
//   getFilteredRowModel,
//   ColumnDef,
//   flexRender,
//   SortingState,
//   RowSelectionState,
//   VisibilityState,
//   ColumnFiltersState,
//   HeaderContext,
//   CellContext,
// } from "@tanstack/react-table";

// //Components
// import TableSearch from "./component/tableSearch";
// import TableColumnToggle from "./component/tableColumnToggle";
// import TableExport from "./component/tableExport";
// import TableEmpty from "./component/tableEmpty";
// import TableActionsColumn from "./component/tableActions";

// //UI Components
// import { Checkbox } from "@/components/ui/checkbox";

// //Types
// import { GlobalTableProps } from "./types";

// // Redux
// import { setHighlightParts } from "@/redux/slice/state/parts/partsSlice";
// import { useDispatch, useSelector } from "react-redux";
// import { RootState } from "@/redux/store/store";

// // Check if column is first and sticky
// const isFirstVisibleColumn = (
//   index: number,
//   stickyEnabled: boolean,
//   scrollActive: boolean,
//   isHeader: boolean = false
// ) =>
//   stickyEnabled && index === 0
//     ? `sticky left-0 ${isHeader ? "z-8 bg-accent" : "z-6 bg-white"} ${
//         scrollActive ? "shadow-[inset_-5px_0_4px_-3px_rgba(0,0,0,0.1)]" : ""
//       }`
//     : "";

// const GlobalTable = <T,>({
//   data,
//   columns,
//   enableSearch,
//   enableSort,
//   enableStickyFirstColumn,
//   enableColumnToggle,
//   enableExport,
//   enableRowSelection,
//   enableRowActions,
//   enableColumnFilters,
//   loading,
//   error,
//   onEdit,
//   onDelete,
//   onCellClick,
//   clickableColumns,
// }: GlobalTableProps<T>) => {
//   const dispatch = useDispatch();
//   const { highlightParts } = useSelector((state: RootState) => state.parts);

//   // UI and state handlers
//   const [globalFilter, setGlobalFilter] = useState("");
//   const [sorting, setSorting] = useState<SortingState>([]);
//   const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
//   const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
//   const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

//   const scrollRef = useRef<HTMLDivElement>(null);
//   const [hasHorizontalScroll, setHasHorizontalScroll] = useState(false);

//   // Use ref to track the source of selection changes
//   const isUpdatingFromReduxRef = useRef(false);
//   const lastHighlightPartsRef = useRef<number[]>([]);
//   const lastRowSelectionRef = useRef<RowSelectionState>({});

//   // Debounced update function to prevent rapid state changes
//   const debouncedUpdateRef = useRef<NodeJS.Timeout | null>(null);

//   // Memoize callout mapping to prevent unnecessary recalculations
//   //   const calloutToIndexMap = useMemo(() => {
//   //     const map = new Map<number, number>();
//   //     data.forEach((row, index) => {
//   //       const rowData = row as any;
//   //       if (rowData && rowData.callout) {
//   //         map.set(Number(rowData.callout), index);
//   //       }
//   //     });
//   //     return map;
//   //   }, [data]);
//   const calloutToIndexMap = useMemo(() => {
//     const map = new Map<number, number[]>();
//     data.forEach((row, index) => {
//       const callout = (row as any).callout;
//       if (callout !== undefined) {
//         const key = Number(callout);
//         if (!map.has(key)) {
//           map.set(key, []);
//         }
//         map.get(key)?.push(index);
//       }
//     });
//     return map;
//   }, [data]);

//   // Memoize index to callout mapping
//   const indexToCalloutMap = useMemo(() => {
//     const map = new Map<number, number>();
//     data.forEach((row, index) => {
//       const rowData = row as any;
//       if (rowData && rowData.callout) {
//         map.set(index, Number(rowData.callout));
//       }
//     });
//     return map;
//   }, [data]);

//   // Detect horizontal scroll
//   useEffect(() => {
//     const el = scrollRef.current;
//     if (!el) return;
//     const observer = new ResizeObserver(() => {
//       setHasHorizontalScroll(el.scrollWidth > el.clientWidth);
//     });
//     observer.observe(el);
//     return () => observer.disconnect();
//   }, []);

//   // Optimized function to check if arrays are equal
//   const arraysEqual = useCallback((a: number[], b: number[]) => {
//     if (a.length !== b.length) return false;
//     const sortedA = [...a].sort((x, y) => x - y);
//     const sortedB = [...b].sort((x, y) => x - y);
//     return sortedA.every((val, i) => val === sortedB[i]);
//   }, []);

//   // Optimized function to check if row selections are equal
//   const rowSelectionsEqual = useCallback(
//     (a: RowSelectionState, b: RowSelectionState) => {
//       const keysA = Object.keys(a).filter((key) => a[key]);
//       const keysB = Object.keys(b).filter((key) => b[key]);
//       if (keysA.length !== keysB.length) return false;
//       return keysA.every((key) => b[key] === true);
//     },
//     []
//   );

//   // Sync highlightParts from Redux to table selection (optimized)
//   useEffect(() => {
//     if (!enableRowSelection) return;

//     // Check if highlightParts actually changed
//     if (arraysEqual(highlightParts, lastHighlightPartsRef.current)) {
//       return;
//     }

//     // Clear any pending debounced updates
//     if (debouncedUpdateRef.current) {
//       clearTimeout(debouncedUpdateRef.current);
//     }

//     isUpdatingFromReduxRef.current = true;
//     lastHighlightPartsRef.current = [...highlightParts];

//     const newRowSelection: RowSelectionState = {};

//     // Use the memoized mapping for better performance
//     highlightParts.forEach((calloutNumber) => {
//       const indices = calloutToIndexMap.get(calloutNumber);
//       if (indices && indices.length) {
//         indices.forEach((i) => {
//           newRowSelection[i.toString()] = true;
//         });
//       }
//     });

//     // Only update if the selection actually changed
//     if (!rowSelectionsEqual(newRowSelection, rowSelection)) {
//       setRowSelection(newRowSelection);
//       lastRowSelectionRef.current = { ...newRowSelection };
//     }

//     // Use a longer timeout to ensure all state updates complete
//     debouncedUpdateRef.current = setTimeout(() => {
//       isUpdatingFromReduxRef.current = false;
//     }, 50);
//   }, [
//     highlightParts,
//     enableRowSelection,
//     calloutToIndexMap,
//     rowSelection,
//     arraysEqual,
//     rowSelectionsEqual,
//   ]);

//   // Handle row selection changes and update highlightParts (optimized)
//   useEffect(() => {
//     if (!enableRowSelection || isUpdatingFromReduxRef.current) return;

//     // Check if rowSelection actually changed
//     if (rowSelectionsEqual(rowSelection, lastRowSelectionRef.current)) {
//       return;
//     }

//     // Clear any pending debounced updates
//     if (debouncedUpdateRef.current) {
//       clearTimeout(debouncedUpdateRef.current);
//     }

//     lastRowSelectionRef.current = { ...rowSelection };

//     // const selectedCalloutNumbers: number[] = [];

//     // Object.keys(rowSelection).forEach((rowIndex) => {
//     //   if (rowSelection[rowIndex]) {
//     //     const callout = indexToCalloutMap.get(parseInt(rowIndex));
//     //     if (callout !== undefined) {
//     //       selectedCalloutNumbers.push(callout);
//     //     }
//     //   }
//     // });
//     const selectedCalloutNumbersSet = new Set<number>();

//     Object.keys(rowSelection).forEach((rowIndex) => {
//       if (rowSelection[rowIndex]) {
//         const callout = indexToCalloutMap.get(parseInt(rowIndex));
//         if (callout !== undefined) {
//           // selectedCalloutNumbers.push(callout);
//           selectedCalloutNumbersSet.add(callout);
//         }
//       }
//     });

//     const selectedCalloutNumbers = Array.from(selectedCalloutNumbersSet);
//     // Only dispatch if the selection actually changed
//     if (!arraysEqual(highlightParts, selectedCalloutNumbers)) {
//       // Use debounced update to prevent rapid Redux updates
//       debouncedUpdateRef.current = setTimeout(() => {
//         dispatch(setHighlightParts(selectedCalloutNumbers));
//       }, 10);
//     }
//   }, [
//     rowSelection,
//     enableRowSelection,
//     indexToCalloutMap,
//     highlightParts,
//     dispatch,
//     arraysEqual,
//     rowSelectionsEqual,
//   ]);

//   // Cleanup debounced updates on unmount
//   useEffect(() => {
//     return () => {
//       if (debouncedUpdateRef.current) {
//         clearTimeout(debouncedUpdateRef.current);
//       }
//     };
//   }, []);

//   // Memoize columns to prevent unnecessary re-renders
//   const modifiedColumns: ColumnDef<T, any>[] = useMemo(() => {
//     return columns.map((column, index) => {
//       if (index === 0 && enableRowSelection) {
//         const anyColumn = column as any;

//         const newColumn: ColumnDef<T, any> = {
//           ...anyColumn,
//           id: column.id || `checkbox-${index}`,
//           header: (context: HeaderContext<T, any>) => (
//             <div className="flex items-center gap-2">
//               <Checkbox
//                 checked={context.table.getIsAllPageRowsSelected()}
//                 // onCheckedChange={(checked) => {
//                 //   context.table.toggleAllPageRowsSelected(!!checked);
//                 // }}
//                 onCheckedChange={(checked) => {
//                   const allIndices = Array.from(
//                     calloutToIndexMap.values()
//                   ).flat();

//                   setRowSelection(() => {
//                     const updated: RowSelectionState = {};
//                     if (checked) {
//                       allIndices.forEach((index) => {
//                         updated[index.toString()] = true;
//                       });
//                     }
//                     return updated;
//                   });
//                 }}
//                 className="size-4 shadow-xs cursor-pointer border-[#D4D0D0] border-2 rounded-xs data-[state=checked]:border-[#133B80] data-[state=checked]:bg-white data-[state=checked]:text-secondary data-[state=checked]:border-2 data-[state=checked]:font-bold"
//                 id="selectAll"
//               />
//               {flexRender(column.header, context)}
//             </div>
//           ),
//           cell: (context: CellContext<T, any>) => (
//             <div className="flex items-center gap-2">
//               <Checkbox
//                 checked={context.row.getIsSelected()}
//                 // onCheckedChange={(checked) => {
//                 //   context.row.toggleSelected(!!checked);
//                 // }}
//                 onCheckedChange={(checked) => {
//                   const callout = (context.row.original as any).callout;
//                   const indices = calloutToIndexMap.get(Number(callout)) || [];

//                   setRowSelection((prev) => {
//                     const updated = { ...prev };
//                     indices.forEach((i) => {
//                       updated[i.toString()] = !!checked;
//                     });
//                     return updated;
//                   });
//                 }}
//                 className="size-4 shadow-xs cursor-pointer border-[#D4D0D0] border-2 rounded-xs data-[state=checked]:border-[#133B80] data-[state=checked]:bg-white data-[state=checked]:text-[#133B80] data-[state=checked]:border-2 data-[state=checked]:font-bold"
//               />
//               {flexRender(column.cell, context)}
//             </div>
//           ),
//           meta: {
//             ...(anyColumn.meta || {}),
//             disableClick: true,
//           },
//         };
//         return newColumn;
//       }
//       return column;
//     });
//   }, [columns, enableRowSelection]);

//   // Memoize final columns
//   const finalColumns: ColumnDef<T, any>[] = useMemo(() => {
//     let cols = [...modifiedColumns];

//     if (enableRowActions) {
//       const actionsColumn = TableActionsColumn({ onEdit, onDelete });
//       cols.push({
//         ...actionsColumn,
//         meta: {
//           disableClick: true,
//         },
//       } as ColumnDef<T, any>);
//     }

//     return cols;
//   }, [modifiedColumns, enableRowActions, onEdit, onDelete]);

//   // Table instance with memoized configuration
//   const table = useReactTable<T>({
//     data,
//     columns: finalColumns,
//     state: {
//       globalFilter,
//       sorting,
//       rowSelection,
//       columnVisibility,
//       columnFilters,
//     },
//     onGlobalFilterChange: setGlobalFilter,
//     onSortingChange: setSorting,
//     onRowSelectionChange: setRowSelection,
//     onColumnVisibilityChange: setColumnVisibility,
//     onColumnFiltersChange: setColumnFilters,
//     getCoreRowModel: getCoreRowModel(),
//     getFilteredRowModel: enableSearch ? getFilteredRowModel() : undefined,
//     getSortedRowModel: enableSort ? getSortedRowModel() : undefined,
//     enableRowSelection: enableRowSelection || false,
//   });

//   // Memoize cell clickability check
//   const isCellClickable = useCallback(
//     (cell: any, columnIndex: number) => {
//       if (!onCellClick) return false;
//       if (enableRowSelection && columnIndex === 0) return false;
//       if (cell.column.columnDef.meta?.disableClick) return false;

//       if (clickableColumns && clickableColumns.length > 0) {
//         return clickableColumns.includes(cell.column.id);
//       }

//       return true;
//     },
//     [onCellClick, enableRowSelection, clickableColumns]
//   );

//   // Memoize cell click handler
//   const handleCellClick = useCallback(
//     (cell: any, rowData: T) => {
//       if (!isCellClickable(cell, cell.column.getIndex())) return;
//       onCellClick?.(rowData, cell.column.id, cell.getValue());
//     },
//     [isCellClickable, onCellClick]
//   );

//   return (
//     <div className="w-full h-full space-y-4 flex flex-col">
//       {/* Search bar */}
//       {enableSearch && (
//         <TableSearch value={globalFilter} onChange={setGlobalFilter} />
//       )}

//       {/* Toggle columns */}
//       {enableColumnToggle && <TableColumnToggle table={table} />}

//       {/* Export button */}
//       {enableExport && <TableExport table={table} />}

//       {/* Scrollable table wrapper */}
//       <div ref={scrollRef} className="overflow-auto rounded-xl">
//         <table className="table-auto w-full max-w-full border-collapse text-sm">
//           <thead className="sticky top-0 z-7 bg-accent">
//             {table.getHeaderGroups().map((headerGroup) => (
//               <tr key={headerGroup.id}>
//                 {headerGroup.headers.map((header, i) => (
//                   <th
//                     key={header.id}
//                     onClick={
//                       enableSort
//                         ? header.column.getToggleSortingHandler()
//                         : undefined
//                     }
//                     className={`whitespace-nowrap border-b px-4 py-3 text-left ${isFirstVisibleColumn(
//                       i,
//                       !!enableStickyFirstColumn,
//                       hasHorizontalScroll,
//                       true
//                     )} ${enableSort ? "cursor-pointer" : ""}`}
//                   >
//                     {flexRender(
//                       header.column.columnDef.header,
//                       header.getContext()
//                     )}
//                     {enableSort && header.column.getIsSorted() && (
//                       <span>
//                         {header.column.getIsSorted() === "asc" ? " 🔼" : " 🔽"}
//                       </span>
//                     )}
//                     {enableColumnFilters && header.column.getCanFilter() && (
//                       <input
//                         type="text"
//                         onChange={(e) =>
//                           header.column.setFilterValue(e.target.value)
//                         }
//                         value={(header.column.getFilterValue() ?? "") as string}
//                         placeholder={`Filter ${header.column.id}`}
//                         className="mt-1 block w-full rounded border px-2 py-1 text-sm"
//                       />
//                     )}
//                   </th>
//                 ))}
//               </tr>
//             ))}
//           </thead>

//           <tbody>
//             {table.getRowModel().rows.map((row) => (
//               <tr key={row.id} className="border-b">
//                 {row.getVisibleCells().map((cell, i) => (
//                   <td
//                     key={cell.id}
//                     className={`whitespace-nowrap px-4 py-3 ${isFirstVisibleColumn(
//                       i,
//                       !!enableStickyFirstColumn,
//                       hasHorizontalScroll,
//                       false
//                     )} ${
//                       isCellClickable(cell, i)
//                         ? "cursor-pointer hover:bg-gray-50 transition-colors duration-150 font-bold text-blue-900"
//                         : ""
//                     }`}
//                     onClick={() => handleCellClick(cell, row.original)}
//                   >
//                     {(() => {
//                       const rawValue = cell.getValue();
//                       const disableFallback =
//                         cell.column.columnDef.meta?.disableDashFallback ===
//                         true;

//                       if (
//                         !disableFallback &&
//                         (rawValue === null ||
//                           rawValue === undefined ||
//                           rawValue === "")
//                       ) {
//                         return "-";
//                       }

//                       return flexRender(
//                         cell.column.columnDef.cell,
//                         cell.getContext()
//                       );
//                     })()}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {data.length === 0 && !loading && !error && <TableEmpty />}
//       </div>
//     </div>
//   );
// };

// export default GlobalTable;

import { useEffect, useRef, useState, useCallback, useMemo } from "react";

//TanStack Table
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  ColumnDef,
  flexRender,
  SortingState,
  RowSelectionState,
  VisibilityState,
  ColumnFiltersState,
  HeaderContext,
  CellContext,
} from "@tanstack/react-table";

//Components
import TableSearch from "./component/tableSearch";
import TableColumnToggle from "./component/tableColumnToggle";
import TableExport from "./component/tableExport";
import TableEmpty from "./component/tableEmpty";
import TableActionsColumn from "./component/tableActions";

//UI Components
import { Checkbox } from "@/components/ui/checkbox";

//Types
import { GlobalTableProps } from "./types";

// Redux
import { setHighlightParts } from "@/redux/slice/state/parts/partsSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

// Check if column is first and sticky
const isFirstVisibleColumn = (
  index: number,
  stickyEnabled: boolean,
  scrollActive: boolean,
  isHeader: boolean = false
) =>
  stickyEnabled && index === 0
    ? `sticky left-0 ${isHeader ? "z-8 bg-accent" : "z-6 bg-white"} ${
        scrollActive ? "shadow-[inset_-5px_0_4px_-3px_rgba(0,0,0,0.1)]" : ""
      }`
    : "";

const GlobalTable = <T,>({
  data,
  columns,
  enableSearch,
  enableSort,
  enableStickyFirstColumn,
  enableColumnToggle,
  enableExport,
  enableRowSelection,
  enableRowActions,
  enableColumnFilters,
  loading,
  error,
  onEdit,
  onDelete,
  onCellClick,
  clickableColumns,
  getRowCanSelect, // Add this parameter
}: GlobalTableProps<T> & { getRowCanSelect?: (row: T) => boolean }) => {
  const dispatch = useDispatch();
  const { highlightParts } = useSelector((state: RootState) => state.parts);

  // UI and state handlers
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [hasHorizontalScroll, setHasHorizontalScroll] = useState(false);

  // Use ref to track the source of selection changes
  const isUpdatingFromReduxRef = useRef(false);
  const lastHighlightPartsRef = useRef<number[]>([]);
  const lastRowSelectionRef = useRef<RowSelectionState>({});

  // Debounced update function to prevent rapid state changes
  const debouncedUpdateRef = useRef<NodeJS.Timeout | null>(null);

  // Add helper function to check if row can be selected - now only checks is_nls
  const canRowBeSelected = useCallback(
    (row: T) => {
      return getRowCanSelect ? getRowCanSelect(row) : true;
    },
    [getRowCanSelect]
  );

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

  // Detect horizontal scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      setHasHorizontalScroll(el.scrollWidth > el.clientWidth);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
          const rowData = data[i];
          // Only select if the row can be selected (only is_nls = true disables)
          if (rowData && canRowBeSelected(rowData)) {
            newRowSelection[i.toString()] = true;
          }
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
    canRowBeSelected,
    data,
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
          header: (context: HeaderContext<T, any>) => {
            // Calculate if all selectable rows are selected - only considering is_nls for selectability
            const selectableRows = data.filter((row) => canRowBeSelected(row));
            const selectedSelectableRows = selectableRows.filter((row) => {
              const callout = Number((row as any).callout);
              const indices = calloutToIndexMap.get(callout) || [];
              return indices.some((index) => rowSelection[index.toString()]);
            });

            const isAllSelectableRowsSelected =
              selectableRows.length > 0 &&
              selectedSelectableRows.length === selectableRows.length;

            return (
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={isAllSelectableRowsSelected}
                  onCheckedChange={(checked) => {
                    // Only select rows that can be selected (where is_nls is not true)
                    const selectableIndices: number[] = [];

                    data.forEach((row, index) => {
                      if (canRowBeSelected(row)) {
                        const indices = calloutToIndexMap.get(
                          Number((row as any).callout)
                        ) || [index];
                        selectableIndices.push(...indices);
                      }
                    });

                    setRowSelection(() => {
                      const updated: RowSelectionState = {};
                      if (checked) {
                        selectableIndices.forEach((index) => {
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
            );
          },

          cell: (context: CellContext<T, any>) => {
            const rowData = context.row.original;
            const isSelectable = canRowBeSelected(rowData); // Only disabled if is_nls is true

            return (
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={context.row.getIsSelected()}
                  disabled={!isSelectable} // Disable checkbox only if is_nls is true
                  onCheckedChange={(checked) => {
                    if (!isSelectable) return; // Prevent selection if not allowed

                    const callout = (context.row.original as any).callout;
                    const indices =
                      calloutToIndexMap.get(Number(callout)) || [];

                    setRowSelection((prev) => {
                      const updated = { ...prev };
                      indices.forEach((i) => {
                        updated[i.toString()] = !!checked;
                      });
                      return updated;
                    });
                  }}
                  className={`size-4 shadow-xs border-gray-800 border-2 rounded-xs ${
                    isSelectable
                      ? "cursor-pointer data-[state=checked]:border-[#133B80] data-[state=checked]:bg-white data-[state=checked]:text-[#133B80] data-[state=checked]:border-2 data-[state=checked]:font-bold"
                      : "cursor-not-allowed opacity-20 border-gray-400"
                  }`}
                />
                {flexRender(column.cell, context)}
              </div>
            );
          },

          meta: {
            ...(anyColumn.meta || {}),
            disableClick: true,
          },
        };
        return newColumn;
      }
      return column;
    });
  }, [columns, enableRowSelection, canRowBeSelected, calloutToIndexMap, data]);

  // Memoize final columns
  const finalColumns: ColumnDef<T, any>[] = useMemo(() => {
    let cols = [...modifiedColumns];

    if (enableRowActions) {
      const actionsColumn = TableActionsColumn({ onEdit, onDelete });
      cols.push({
        ...actionsColumn,
        meta: {
          disableClick: true,
        },
      } as ColumnDef<T, any>);
    }

    return cols;
  }, [modifiedColumns, enableRowActions, onEdit, onDelete]);

  // Table instance with memoized configuration
  const table = useReactTable<T>({
    data,
    columns: finalColumns,
    state: {
      globalFilter,
      sorting,
      rowSelection,
      columnVisibility,
      columnFilters,
    },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: enableSearch ? getFilteredRowModel() : undefined,
    getSortedRowModel: enableSort ? getSortedRowModel() : undefined,
    enableRowSelection: enableRowSelection || false,
  });

  // Memoize cell clickability check
  const isCellClickable = useCallback(
    (cell: any, columnIndex: number) => {
      if (!onCellClick) return false;
      if (enableRowSelection && columnIndex === 0) return false;
      if (cell.column.columnDef.meta?.disableClick) return false;

      if (clickableColumns && clickableColumns.length > 0) {
        return clickableColumns.includes(cell.column.id);
      }

      return true;
    },
    [onCellClick, enableRowSelection, clickableColumns]
  );

  // Memoize cell click handler
  const handleCellClick = useCallback(
    (cell: any, rowData: T) => {
      if (!isCellClickable(cell, cell.column.getIndex())) return;
      onCellClick?.(rowData, cell.column.id, cell.getValue());
    },
    [isCellClickable, onCellClick]
  );

  return (
    <div className="w-full h-full space-y-4 flex flex-col">
      {/* Search bar */}
      {enableSearch && (
        <TableSearch value={globalFilter} onChange={setGlobalFilter} />
      )}

      {/* Toggle columns */}
      {enableColumnToggle && <TableColumnToggle table={table} />}

      {/* Export button */}
      {enableExport && <TableExport table={table} />}

      {/* Scrollable table wrapper */}
      <div ref={scrollRef} className="overflow-auto rounded-xl">
        <table className="table-auto w-full max-w-full border-collapse text-sm">
          <thead className="sticky top-0 z-7 bg-accent">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header, i) => (
                  <th
                    key={header.id}
                    onClick={
                      enableSort
                        ? header.column.getToggleSortingHandler()
                        : undefined
                    }
                    className={`whitespace-nowrap border-b px-4 py-3 text-left ${isFirstVisibleColumn(
                      i,
                      !!enableStickyFirstColumn,
                      hasHorizontalScroll,
                      true
                    )} ${enableSort ? "cursor-pointer" : ""}`}
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {enableSort && header.column.getIsSorted() && (
                      <span>
                        {header.column.getIsSorted() === "asc" ? " 🔼" : " 🔽"}
                      </span>
                    )}
                    {enableColumnFilters && header.column.getCanFilter() && (
                      <input
                        type="text"
                        onChange={(e) =>
                          header.column.setFilterValue(e.target.value)
                        }
                        value={(header.column.getFilterValue() ?? "") as string}
                        placeholder={`Filter ${header.column.id}`}
                        className="mt-1 block w-full rounded border px-2 py-1 text-sm"
                      />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b">
                {row.getVisibleCells().map((cell, i) => (
                  <td
                    key={cell.id}
                    className={`whitespace-nowrap px-4 py-3 ${isFirstVisibleColumn(
                      i,
                      !!enableStickyFirstColumn,
                      hasHorizontalScroll,
                      false
                    )} ${
                      isCellClickable(cell, i)
                        ? "cursor-pointer hover:bg-gray-50 transition-colors duration-150 font-bold text-blue-900"
                        : ""
                    }`}
                    onClick={() => handleCellClick(cell, row.original)}
                  >
                    {(() => {
                      const rawValue = cell.getValue();
                      const disableFallback =
                        cell.column.columnDef.meta?.disableDashFallback ===
                        true;

                      if (
                        !disableFallback &&
                        (rawValue === null ||
                          rawValue === undefined ||
                          rawValue === "")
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

        {data.length === 0 && !loading && !error && <TableEmpty />}
      </div>
    </div>
  );
};

export default GlobalTable;
