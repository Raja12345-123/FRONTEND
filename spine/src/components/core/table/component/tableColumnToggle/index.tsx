const TableColumnToggle = ({ table }: { table: any }) => {
  return (
    <div className="flex gap-4 flex-wrap mb-4">
      {/* Loop through all leaf columns */}
      {table.getAllLeafColumns().map((column: any) => (
        <label key={column.id} className="flex items-center gap-2 text-sm">
          {/* Toggle column visibility */}
          <input
            type="checkbox"
            checked={column.getIsVisible()}
            onChange={column.getToggleVisibilityHandler()}
          />
          {column.columnDef.header as string}
        </label>
      ))}
    </div>
  );
};

export default TableColumnToggle;
