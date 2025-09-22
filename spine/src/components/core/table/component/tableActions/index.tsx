//Types
import { TableActionsProps } from "../../types";

const TableActionsColumn = <T,>({ onEdit, onDelete }: TableActionsProps<T>) => {
  return {
    id: "actions", // Column ID
    header: "Actions", // Column label
    cell: ({ row }: any) => (
      <div className="flex gap-2">
        {/* Edit button */}
        {onEdit && (
          <button
            onClick={() => onEdit(row.original)}
            className="text-blue-600"
          >
            Edit
          </button>
        )}
        {/* Delete button */}
        {onDelete && (
          <button
            onClick={() => onDelete(row.original)}
            className="text-red-600"
          >
            Delete
          </button>
        )}
      </div>
    ),
    enableSorting: false, // Disable sorting
    enableHiding: false, // Always visible
  };
};

export default TableActionsColumn;
