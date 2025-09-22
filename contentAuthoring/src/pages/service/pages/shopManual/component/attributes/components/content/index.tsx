//Global Components
import GlobalTable from "@/components/core/table";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { Manual } from "@/redux/slice/api/service/types";

// Define table columns with cell renderers
const columns: any = [
  {
    accessorKey: "shop_id",
    header: "ID",
  },
  {
    accessorKey: "agg_name",
    header: "Aggregate Name",
  },
  {
    accessorKey: "pdf_file_name",
    header: "Pdf File Name",
  },
];

const Content = ({ onPdfSelect }: any) => {
  const { servicePdf } = useSelector((state: RootState) => state.service);

  return (
    <div className="w-full h-full">
      {/* Render global table with data and columns */}
      <GlobalTable<Manual>
        data={[servicePdf]}
        columns={columns}
        onRowClick={(pdf) => onPdfSelect(pdf)}
      />
    </div>
  );
};

export default Content;
