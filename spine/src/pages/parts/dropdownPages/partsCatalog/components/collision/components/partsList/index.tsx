import { useState } from "react";

//Global Components
import GlobalTable from "@/components/core/table";

//UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

//Table
import { CellContext, ColumnDef } from "@tanstack/react-table";

const PartsList = () => {
  const [bomDataState, setBomDataState] = useState<any[]>([]); // Local state for table data with editable quantity

  const handleUpdateOrderQuantity = (rowIndex: number, change: number) => {
    // Update quantity (+/-) based on button click
    setBomDataState((prevData) =>
      prevData.map((item, index) => {
        if (index === rowIndex) {
          const currentQty = Number(item.orderQuantity) || 0;
          const newQty = Math.max(0, currentQty + change); // Prevent negative quantity
          return { ...item, orderQuantity: newQty };
        }
        return item;
      })
    );
  };

  const handleInputChange = (rowIndex: number, value: string) => {
    // Allow only numeric input for quantity field
    if (/^\d*$/.test(value)) {
      setBomDataState((prevData) =>
        prevData.map((item, index) =>
          index === rowIndex
            ? {
                ...item,
                orderQuantity: value === "" ? 0 : parseInt(value),
              }
            : item
        )
      );
    }
  };

  const bomColumns: ColumnDef<any>[] = [
    {
      accessorKey: "part_no",
      header: "Part No.",
      cell: (context: CellContext<any, any>) => {
        const row = context.row.original;
        const partType = row.part_type;
        const hasPartType = partType && partType.trim() !== "";

        return (
          <div className="flex items-center gap-2">
            <span>{row.part_no}</span>
            {hasPartType && (
              <span
                className="text-white text-[9px] font-semibold w-7 h-7 rounded-sm flex justify-center items-center"
                style={{ backgroundColor: "#3b82f6" }}
              >
                {/* hardcoded 'OP' replaces actual partType */}
                OP
              </span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "name",
      header: "Part Description",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "qty",
      header: "Qty",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "remark",
      header: "Remarks",
      cell: (info) => info.getValue(),
    },
    {
      accessorKey: "orderQuantity",
      header: "Order Quantity",
      cell: (context: CellContext<any, any>) => {
        const rowIndex = context.row.index;
        const value = context.getValue<number>();
        const isSelected = context.row.getIsSelected(); // Only editable when row is selected

        return (
          <div className="flex">
            <Button
              className="w-6 h-6 bg-gray-600 hover:bg-gray-700 rounded-sm rounded-tr-none rounded-br-none"
              size="sm"
              onClick={() => handleUpdateOrderQuantity(rowIndex, -1)}
              disabled={!isSelected || value <= 0}
            >
              -
            </Button>
            <Input
              type="text"
              value={typeof value === "number" ? value.toString() : "0"}
              onChange={(e) => handleInputChange(rowIndex, e.target.value)}
              disabled={!isSelected}
              className="bg-gray-200 w-9 h-6 px-1 text-sm text-center rounded-none border-0 outline-none ring-0"
            />
            <Button
              className="w-6 h-6 bg-gray-600 hover:bg-gray-700 rounded-sm rounded-tl-none rounded-bl-none"
              size="sm"
              onClick={() => handleUpdateOrderQuantity(rowIndex, 1)}
              disabled={!isSelected}
            >
              +
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="w-full h-[75vh] ">
      <GlobalTable<any>
        data={bomDataState} // Data passed to table
        columns={bomColumns} // Column config with quantity controls
        enableStickyFirstColumn
        enableRowSelection // Enables manual row selection
        loading={false}
        error={false}
      />
    </div>
  );
};

export default PartsList;
