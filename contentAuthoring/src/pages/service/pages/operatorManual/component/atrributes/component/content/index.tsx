import { useCallback, useMemo, useState } from "react";

//Table
import { ColumnDef } from "@tanstack/react-table";

//Global Components
import GlobalTable from "@/components/core/table";

//UI Components
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//Redux
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

//Types
interface Option {
  value: string;
  desc1: string;
  desc2: string;
}
interface RowData {
  content: string;
  selectedOption: string;
  description1: string;
  description2: string;
  options: Option[];
}
type OptionChangeHandler = (content: string, value: string) => void;
type DescChangeHandler = (
  content: string,
  key: "description1" | "description2",
  value: string
) => void;

// Define table columns with cell renderers
const getColumns = (
  editAssembly: boolean,
  handleOptionChange: OptionChangeHandler,
  handleDescChange: DescChangeHandler
): ColumnDef<RowData>[] => [
  {
    accessorKey: "content",
    header: "Short Note",
    cell: ({ row }) => {
      const { content, selectedOption, options } = row.original;
      return (
        <Select
          value={selectedOption}
          onValueChange={(value) => handleOptionChange(content, value)}
        >
          <SelectTrigger className="w-full text-base border-none shadow-none outline-none ring-0 focus:outline-none focus:ring-0 focus:border-none focus:shadow-none focus-visible:outline-none focus-visible:ring-0 p-0">
            <SelectValue placeholder="Select option" />
          </SelectTrigger>
          <SelectContent className="text-base max-h-60 overflow-y-auto">
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.value} {/* Option label */}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    },
  },
  {
    accessorKey: "description1",
    header: "Description 1",
    cell: ({ row }) => {
      const { content, description1 } = row.original;
      return (
        <Input
          value={description1}
          readOnly={!editAssembly} // Disable input if not editable
          onChange={(e) =>
            handleDescChange(content, "description1", e.target.value)
          }
          className="w-full text-base border-none shadow-none outline-none ring-0 focus:outline-none focus:ring-0 focus:border-none focus:shadow-none focus-visible:outline-none focus-visible:ring-0 p-0"
        />
      );
    },
  },
  {
    accessorKey: "description2",
    header: "Description 2",
    cell: ({ row }) => {
      const { content, description2 } = row.original;
      return (
        <Input
          value={description2}
          readOnly={!editAssembly} // Disable input if not editable
          onChange={(e) =>
            handleDescChange(content, "description2", e.target.value)
          }
          className="w-full text-base border-none shadow-none outline-none ring-0 focus:outline-none focus:ring-0 focus:border-none focus:shadow-none focus-visible:outline-none focus-visible:ring-0 p-0"
        />
      );
    },
  },
];

const Content = () => {
  // Redux state to check if editing is allowed
  const editAssembly = useSelector(
    (state: RootState) => state.service.editAssembly
  );

  // Table data state
  const [tableData, setTableData] = useState<RowData[]>([
    // Initial rows with options and descriptions
    {
      content: "ITEM-001",
      selectedOption: "Option1.1",
      description1: "Description1 X1-A",
      description2: "Description2-001-A",
      options: [
        {
          value: "Option1.1",
          desc1: "Description1 X1-A",
          desc2: "Description2-001-A",
        },
        {
          value: "Option1.2",
          desc1: "Description1 X1-B",
          desc2: "Description2-001-B",
        },
        {
          value: "Option1.3",
          desc1: "Description1 X1-C",
          desc2: "Description2-001-C",
        },
      ],
    },
    {
      content: "ITEM-002",
      selectedOption: "Option2.1",
      description1: "Description1 X2-A",
      description2: "Description2-002-A",
      options: [
        {
          value: "Option2.1",
          desc1: "Description1 X2-A",
          desc2: "Description2-002-A",
        },
        {
          value: "Option2.2",
          desc1: "Description1 X2-B",
          desc2: "Description2-002-B",
        },
        {
          value: "Option2.3",
          desc1: "Description1 X2-C",
          desc2: "Description2-002-C",
        },
      ],
    },
    {
      content: "ITEM-003",
      selectedOption: "Option3.1",
      description1: "Description1 X3-A",
      description2: "Description2-003-A",
      options: [
        {
          value: "Option3.1",
          desc1: "Description1 X3-A",
          desc2: "Description2-003-A",
        },
        {
          value: "Option3.2",
          desc1: "Description1 X3-B",
          desc2: "Description2-003-B",
        },
        {
          value: "Option3.3",
          desc1: "Description1 X3-C",
          desc2: "Description2-003-C",
        },
      ],
    },
    {
      content: "ITEM-004",
      selectedOption: "Option4.1",
      description1: "Description1 X4-A",
      description2: "Description2-004-A",
      options: [
        {
          value: "Option4.1",
          desc1: "Description1 X4-A",
          desc2: "Description2-004-A",
        },
        {
          value: "Option4.2",
          desc1: "Description1 X4-B",
          desc2: "Description2-004-B",
        },
        {
          value: "Option4.3",
          desc1: "Description1 X4-C",
          desc2: "Description2-004-C",
        },
      ],
    },
  ]);

  // Update selected option and descriptions when option changes
  const handleOptionChange: OptionChangeHandler = useCallback(
    (content, value) => {
      setTableData((prev) =>
        prev.map((row) =>
          row.content === content
            ? {
                ...row,
                selectedOption: value,
                description1:
                  row.options.find((o) => o.value === value)?.desc1 || "",
                description2:
                  row.options.find((o) => o.value === value)?.desc2 || "",
              }
            : row
        )
      );
    },
    []
  );

  // Update descriptions on input change
  const handleDescChange: DescChangeHandler = useCallback(
    (content, key, value) => {
      setTableData((prev) =>
        prev.map((row) =>
          row.content === content ? { ...row, [key]: value } : row
        )
      );
    },
    []
  );

  // Memoize columns for performance
  const columns = useMemo(
    () => getColumns(editAssembly, handleOptionChange, handleDescChange),
    [editAssembly, handleOptionChange, handleDescChange]
  );

  return (
    <div className="w-full h-full">
      {/* Render global table with data and columns */}
      <GlobalTable<RowData> data={tableData} columns={columns} />
    </div>
  );
};

export default Content;
