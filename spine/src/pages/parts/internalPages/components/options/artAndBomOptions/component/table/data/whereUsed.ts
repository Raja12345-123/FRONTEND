//Tanstack Table
import { ColumnDef } from "@tanstack/react-table";

//Types
import { PartsAssemblyWhereUsedResponse } from "@/redux/slice/api/parts/types";

export const whereUsedColumns: ColumnDef<PartsAssemblyWhereUsedResponse>[] = [
  {
    id: "fert_desc",
    header: "S. No.",
    cell: (info) => info.row.index + 1,
  },
  {
    accessorKey: "fert_no",
    header: "FERT NO.",
    cell: (info) => info.getValue(),
    filterFn: "includesString",
  },
  {
    accessorKey: "fert_desc",
    header: "FERT DESC.",
    cell: (info) => info.getValue(),
    filterFn: "includesString",
  },
];
