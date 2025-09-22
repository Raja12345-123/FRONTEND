// TanStack Table
import { ColumnDef, Table as TanStackTable } from "@tanstack/react-table";

export interface GlobalTableProps<T> {
  data: T[];
  columns: ColumnDef<T, any>[];
  enableSearch?: boolean;
  enableSort?: boolean;
  enableStickyFirstColumn?: boolean;
  enableColumnToggle?: boolean;
  enableExport?: boolean;
  enableRowSelection?: boolean;
  enableRowActions?: boolean;
  enableColumnFilters?: boolean;
  loading?: boolean;
  error?: boolean;
  onRowSelectionChange?: any;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  onCellClick?: (rowData: T, columnId: string, cellValue: any) => void;
  clickableColumns?: string[];
}

export interface TableActionsProps<T> {
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
}

export interface TablePaginationProps<T> {
  table: TanStackTable<T>;
}

export interface TableSearchProps {
  value: string;
  onChange: (val: string) => void;
}
