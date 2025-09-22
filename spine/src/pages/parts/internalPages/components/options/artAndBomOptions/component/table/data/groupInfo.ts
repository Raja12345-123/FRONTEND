//Tanstack Table
import { ColumnDef } from "@tanstack/react-table";

//Types
import { PartsAssemblyGroupInfoResponse } from "@/redux/slice/api/parts/types";

export const groupInfoColumns: ColumnDef<PartsAssemblyGroupInfoResponse>[] = [
  {
    id: "s_no",
    header: "S. No.",
    cell: (info) => info.getValue(),
    filterFn: "includesString",
  },
  {
    accessorKey: "chassis_no",
    header: "Chassis No.",
    cell: (info) => info.getValue(),
    filterFn: "includesString",
  },
  {
    accessorKey: "fert_no",
    header: "Fert No.",
    cell: (info) => info.getValue(),
    filterFn: "includesString",
  },
  {
    accessorKey: "model_name",
    header: "Model",
    cell: (info) => info.getValue(),
    filterFn: "includesString",
  },
  {
    accessorKey: "aggregate_name",
    header: "Aggregate",
    cell: (info) => info.getValue(),
    filterFn: "includesString",
  },
  {
    accessorKey: "eff_till",
    header: "Eff. Till",
    cell: (info) => info.getValue(),
    filterFn: "includesString",
  },
];
