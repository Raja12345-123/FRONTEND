import { ColumnDef } from "@tanstack/react-table";

export interface BomTableProps<T> {
  data: T[];
  columns: ColumnDef<T, any>[];
  enableRowSelection?: boolean;
}

export interface HotspotData {
  calloutNumber: string;
  partDescription: string;
  remarks: string;
}

export interface PartsListResponse {
  id: string;
  part_no: string;
  part_description: string;
  qty: number;
  remark: string;
  image?: string | null;
  tag?: {
    name: string;
    color: string;
  };
  callout?: string;
}
