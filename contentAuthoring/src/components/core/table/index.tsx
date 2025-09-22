import { useEffect, useRef, useState, useCallback, useMemo } from "react";

//TanStack Table
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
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
import TablePagination from "./component/tablePagination";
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
  enablePagination,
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
  onRowClick,
  selectedRowId, // Add this prop
  rowClassName, // Add this prop
}: GlobalTableProps<T>) => {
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

  // Add state to track clicked row if not provided via props
  const [internalSelectedRowId, setInternalSelectedRowId] = useState<
    string | null
  >(null);

  // Use external selectedRowId if provided, otherwise use internal state
  const currentSelectedRowId = selectedRowId ?? internalSelectedRowId;

  // Use ref to track the source of selection changes
  const isUpdatingFromReduxRef = useRef(false);
  const lastHighlightPartsRef = useRef<number[]>([]);
  const lastRowSelectionRef = useRef<RowSelectionState>({});

  // Debounced update function to prevent rapid state changes
  const debouncedUpdateRef = useRef<NodeJS.Timeout | null>(null);

  // Helper function to get row ID
  const getRowId = useCallback((rowData: T): string => {
    const row = rowData as any;
    // Try common ID fields, fallback to stringified object
    return row.part_no || row.id || row.callout || JSON.stringify(row);
  }, []);

  // Enhanced row click handler
  const handleRowClick = useCallback(
    (rowData: T) => {
      const rowId = getRowId(rowData);

      // Update internal state if no external selectedRowId is provided
      if (selectedRowId === undefined) {
        setInternalSelectedRowId(rowId);
      }

      // Call the original onRowClick handler
      onRowClick?.(rowData);
    },
    [onRowClick, selectedRowId, getRowId]
  );

  // Memoize callout mapping to prevent unnecessary recalculations
  const calloutToIndexMap = useMemo(() => {
    const map = new Map<number, number>();
    data.forEach((row, index) => {
      const rowData = row as any;
      if (rowData && rowData.callout) {
        map.set(Number(rowData.callout), index);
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
      const index = calloutToIndexMap.get(calloutNumber);
      if (index !== undefined) {
        newRowSelection[index.toString()] = true;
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

    const selectedCalloutNumbers: number[] = [];

    Object.keys(rowSelection).forEach((rowIndex) => {
      if (rowSelection[rowIndex]) {
        const callout = indexToCalloutMap.get(parseInt(rowIndex));
        if (callout !== undefined) {
          selectedCalloutNumbers.push(callout);
        }
      }
    });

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
  const modifiedColumns = useMemo(() => {
    return columns.map((column, index) => {
      if (index === 0 && enableRowSelection) {
        return {
          ...column,
          header: (context: HeaderContext<T, any>) => (
            <div className="flex items-center gap-2">
              <Checkbox
                checked={context.table.getIsAllPageRowsSelected()}
                onCheckedChange={(checked) =>
                  context.table.toggleAllPageRowsSelected(!!checked)
                }
                className="size-4 shadow-xs cursor-pointer border-[#D4D0D0] border-2 rounded-xs data-[state=checked]:border-[#133B80] data-[state=checked]:bg-white data-[state=checked]:text-secondary data-[state=checked]:border-2 data-[state=checked]:font-bold"
                id="selectAll"
              />
              {flexRender(column.header, context)}
            </div>
          ),
          cell: (context: CellContext<T, any>) => (
            <div className="flex items-center gap-2">
              <Checkbox
                checked={context.row.getIsSelected()}
                onCheckedChange={(checked) =>
                  context.row.toggleSelected(!!checked)
                }
                className="size-4 shadow-xs cursor-pointer border-[#D4D0D0] border-2 rounded-xs data-[state=checked]:border-[#133B80] data-[state=checked]:bg-white data-[state=checked]:text-[#133B80] data-[state=checked]:border-2 data-[state=checked]:font-bold"
              />
              {flexRender(column.cell, context)}
            </div>
          ),
        } as ColumnDef<T, any>;
      }
      return column;
    });
  }, [columns, enableRowSelection]);

  // Memoize final columns
  const finalColumns: ColumnDef<T, any>[] = useMemo(() => {
    return [
      ...modifiedColumns,
      ...(enableRowActions ? [TableActionsColumn({ onEdit, onDelete })] : []),
    ];
  }, [modifiedColumns, enableRowActions, onEdit, onDelete]);

  // Table instance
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
    getPaginationRowModel: enablePagination
      ? getPaginationRowModel()
      : undefined,
    enableRowSelection: enableRowSelection || false,
  });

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
      <div ref={scrollRef} className="overflow-auto">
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
                    {/* Header cell */}
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    {/* Sort icon */}
                    {enableSort && header.column.getIsSorted() && (
                      <span>
                        {header.column.getIsSorted() === "asc" ? " 🔼" : " 🔽"}
                      </span>
                    )}
                    {/* Filter input */}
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
            {table.getRowModel().rows.map((row) => {
              const rowId = getRowId(row.original);
              const isSelected = currentSelectedRowId === rowId;
              const isRowSelectionSelected = row.getIsSelected();

              // Determine row styling
              const getRowClassName = () => {
                if (rowClassName) {
                  return rowClassName(row.original);
                }

                // Default styling logic
                let classes = "border-b transition-colors duration-150";

                if (onRowClick) {
                  classes += " cursor-pointer";
                }

                // Priority: row selection (checkbox) > clicked selection > hover
                if (isRowSelectionSelected) {
                  classes +=
                    " bg-blue-50 hover:bg-blue-100 border-l-4 border-blue-500";
                } else if (isSelected) {
                  classes += " bg-gray-100 hover:bg-gray-150";
                } else if (onRowClick) {
                  classes += " hover:bg-gray-50";
                }

                return classes;
              };

              return (
                <tr
                  key={row.id}
                  className={getRowClassName()}
                  onClick={() => handleRowClick(row.original)}
                >
                  {row.getVisibleCells().map((cell, i) => (
                    <td
                      key={cell.id}
                      className={`whitespace-nowrap px-4 py-3 ${isFirstVisibleColumn(
                        i,
                        !!enableStickyFirstColumn,
                        hasHorizontalScroll,
                        false
                      )}`}
                    >
                      {/* Dash fallback */}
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
              );
            })}
          </tbody>
        </table>

        {/* Empty state */}
        {data.length === 0 && !loading && !error && <TableEmpty />}
      </div>

      {/* Pagination */}
      {enablePagination && data.length >= 1 && (
        <TablePagination table={table} />
      )}
    </div>
  );
};

export default GlobalTable;
