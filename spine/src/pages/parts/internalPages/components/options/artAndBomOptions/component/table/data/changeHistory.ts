//Tanstack Table
import { ColumnDef } from "@tanstack/react-table";

//Types
import { PartsAssemblyChangeHistoryResponse } from "@/redux/slice/api/parts/types";

export const changeHistoryColumns: ColumnDef<PartsAssemblyChangeHistoryResponse>[] =
  [
    {
      id: "serialNo",
      header: "S. No.",
      cell: (info) => info.row.index + 1,
    },
    {
      accessorKey: "old_part_id",
      header: "OLD PART NO.",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "old_part_description",
      header: "DESCRIPTION",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "new_part_id",
      header: "NEW PART NO.",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "new_part_description",
      header: "DESCRIPTION",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "part_type",
      header: "TYPE",
      cell: (info) => info.getValue(),
    },
    // {
    //   accessorKey: "newEffFrom",
    //   header: "NEW PART NO. EFF. FROM",
    //   cell: (info) => info.getValue(),
    // },
    // {
    //   accessorKey: "oldBom",
    //   header: "OLD BOM",
    //   cell: (info) => info.getValue(),
    // },
  ];
