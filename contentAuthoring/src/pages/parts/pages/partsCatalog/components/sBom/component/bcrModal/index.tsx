import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useLazyGetApplicationByBcrQuery,
  usePostExecuteByBcrMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import { setPartsReset } from "@/redux/slice/state/parts/partsSlice";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

interface SBomModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const bcrData = [
  {
    slNo: 1,
    bcrDate: "08-08-2025",
    bcrDocumentNumber: "BCR-25-00045607-001",
    date: "08-08-2025",
    bcrInputExcel: "Download",
    applicable: "Download",
    execute: "Start",
    status: "Completed",
  },
];

const excelFile = "/content/BCR-25-00045607-001.xlsx";

const BcrModal = ({ isOpen, onOpenChange }: SBomModalProps) => {
  const dispatch = useDispatch();

  const [getApplicationByBcr, { isLoading: isApplicableLoading }] =
    useLazyGetApplicationByBcrQuery();
  const [postExecuteByBcr, { isLoading: isExecuteLoading }] =
    usePostExecuteByBcrMutation();

  const handleModalOpenChange = (open: boolean) => {
    onOpenChange(open);
  };

  const handleExcelDownload = () => {
    try {
      const link = document.createElement("a");
      link.href = excelFile;
      link.download = "BCR-Input-Excel.xlsx";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      console.log("Excel file downloaded");
    } catch (error) {
      console.error("Excel download failed:", error);
      window.open(excelFile, "_blank");
    }
  };

  // API when clicking Applicable
  const handleApplicableDownload = async () => {
    try {
      await getApplicationByBcr().unwrap();
      toast.success("Success!");
    } catch (error) {
      console.error("API error:", error);
      toast.error("Failed to fetch application data.");
    }
  };

  const clearLocalStorage = (...fieldsToKeep: any) => {
    // Get all current localStorage data
    const currentData = { ...localStorage };

    // Clear everything
    localStorage.clear();

    // Restore only the specified fields
    fieldsToKeep.forEach((field: any) => {
      if (currentData[field] !== undefined) {
        localStorage.setItem(field, currentData[field]);
      }
    });
  };

  // New: Execute API call
  const handleExecute = async () => {
    try {
      await postExecuteByBcr({
        bcr_no: "BCR-25-00045607-001",
      }).unwrap();

      toast.success("Execution completed successfully!");
      dispatch(setPartsReset());
      clearLocalStorage("access_token", "role", "structureTab");
    } catch (error) {
      toast.error("Failed to execute. Please try again.");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleModalOpenChange} modal={true}>
      <DialogContent className="!w-[70dvw] lg:!w-[80dvw] overflow-hidden">
        <DialogHeader className="mb-2">
          <DialogTitle>BCR</DialogTitle>
        </DialogHeader>

        <div className="overflow-auto max-h-[60vh]">
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">
                  SL NO
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">
                  BCR Date
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">
                  BCR Document Number
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">
                  Date
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">
                  BCR Input Excel
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">
                  Applicable (Where Used)
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">
                  Execute
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium text-gray-900">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {bcrData.map((row, index) => (
                <tr
                  key={row.slNo}
                  className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">
                    {row.slNo}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">
                    {row.bcrDate}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900 ">
                    {row.bcrDocumentNumber}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">
                    {row.date}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">
                    <button
                      className="text-blue-600 hover:text-blue-800 hover:underline"
                      onClick={handleExcelDownload}
                    >
                      {row.bcrInputExcel}
                    </button>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">
                    <button
                      className="text-blue-600 hover:text-blue-800 hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={() => handleApplicableDownload()}
                      disabled={isApplicableLoading}
                    >
                      {isApplicableLoading ? "Fetching..." : row.applicable}
                    </button>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm">
                    <button
                      className="text-blue-600 hover:text-blue-800 hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={() => handleExecute()}
                      disabled={isExecuteLoading}
                    >
                      {isExecuteLoading ? "Executing..." : row.execute}
                    </button>
                  </td>
                  <td className="border border-gray-300 px-4 py-2 text-sm text-gray-900">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        row.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BcrModal;
