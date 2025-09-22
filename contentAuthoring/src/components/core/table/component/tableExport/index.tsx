const TableExport = ({ table }: { table: any }) => {
  console.log(table);
  return (
    <button className="px-4 py-2 border rounded bg-gray-100">
      Export CSV {/* Export button */}
    </button>
  );
};

export default TableExport;
