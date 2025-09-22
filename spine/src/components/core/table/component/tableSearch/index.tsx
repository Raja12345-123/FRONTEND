//Types
import { TableSearchProps } from "../../types";

const TableSearch = ({ value, onChange }: TableSearchProps) => {
  return (
    // Global search input
    <input
      placeholder="Search..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full border rounded px-4 py-2"
    />
  );
};

export default TableSearch;
