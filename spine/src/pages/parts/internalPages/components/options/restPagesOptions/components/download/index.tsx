//Ui components
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

//Assets
import { ArrowDownToLine, RotateCcw, Printer } from "lucide-react";
import useExcelDownload from "@/hooks/useExcelDownload";
import { usePrint } from "@/hooks/usePrint";
import { useLocation } from "react-router-dom";

// Redux
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store"; // Update with your store path

const Download = () => {
  const location = useLocation();
  const path = location.pathname.split("/").pop();
  const { print } = usePrint();
  const { downloadExcel, isDownloading } = useExcelDownload();

  // Get API data from Redux store
  const { downloadAndPrintData, isDownloadAndPrintLoading } = useSelector(
    (state: RootState) => state.parts
  );

  const handlePrintJsonTable = () => {
    if (!downloadAndPrintData || downloadAndPrintData.length === 0) {
      alert("No data available to print!");
      return;
    }

    // Get all unique keys from the API data, excluding signed_url
    const allKeys = new Set<string>();
    downloadAndPrintData.forEach((item: any) => {
      Object.keys(item).forEach((key) => {
        if (key !== "signed_url") {
          allKeys.add(key);
        }
      });
    });
    const headers = Array.from(allKeys);

    // Generate table HTML
    const tableHTML = `
      <div class="p-6">
        <h1 class="text-2xl font-bold mb-6 text-center">
          ${path === "aggregate" ? "Aggregates" : "Assemblies"} Data Report
        </h1>
        <div class="overflow-x-auto">
          <table class="min-w-full border-collapse border border-gray-300">
            <thead>
              <tr class="bg-gray-100">
                ${headers
                  .map(
                    (header) =>
                      `<th class="border border-gray-300 px-3 py-2 text-left font-semibold text-sm">
                    ${header.replace(/_/g, " ").toUpperCase()}
                  </th>`
                  )
                  .join("")}
              </tr>
            </thead>
            <tbody>
              ${downloadAndPrintData
                .map(
                  (item: any, index: number) => `
                <tr class="${index % 2 === 0 ? "bg-white" : "bg-gray-50"}">
                  ${headers
                    .map((header) => {
                      let cellValue = item[header];

                      // Handle different data types
                      if (cellValue === null || cellValue === undefined) {
                        cellValue = "-";
                      } else if (typeof cellValue === "object") {
                        cellValue = JSON.stringify(cellValue);
                      } else if (typeof cellValue === "boolean") {
                        cellValue = cellValue ? "Yes" : "No";
                      } else {
                        cellValue = String(cellValue);
                      }

                      return `<td class="border border-gray-300 px-3 py-2 text-sm break-words max-w-xs">
                      ${cellValue}
                    </td>`;
                    })
                    .join("")}
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="mt-4 text-sm text-gray-600 text-center">
          Generated on: ${new Date().toLocaleString()}
        </div>
      </div>
    `;

    print([tableHTML], {
      title: `${path === "aggregate" ? "Aggregates" : "Assemblies"} Data Table`,
      customStyles: `
        @page {
          size: A4 landscape;
          margin: 0.5in;
        }
        
        body {
          font-family: Arial, sans-serif;
          font-size: 12px;
          line-height: 1.4;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20px;
        }
        
        th, td {
          border: 1px solid #ccc;
          padding: 8px;
          text-align: left;
          vertical-align: top;
          word-wrap: break-word;
        }
        
        th {
          background-color: #f5f5f5;
          font-weight: bold;
          font-size: 11px;
        }
        
        td {
          font-size: 10px;
          max-width: 150px;
        }
        
        .print-page {
          padding: 0 !important;
          height: auto !important;
          page-break-after: auto !important;
        }
        
        h1 {
          margin-bottom: 20px;
          color: #333;
        }
        
        @media print {
          .print-page {
            width: 100% !important;
            height: auto !important;
            display: block !important;
          }
        }
      `,
      closeAfterPrint: false,
    });
  };

  // Handle Excel download (excluding signed_url)
  const handleExcelDownload = async () => {
    if (!downloadAndPrintData || downloadAndPrintData.length === 0) {
      alert("No data available to download!");
      return;
    }

    const currentDate = new Date().toISOString().split("T")[0];
    const filename = `${
      path === "aggregate" ? "aggregates" : "assemblies"
    }_data_${currentDate}`;

    await downloadExcel(downloadAndPrintData, {
      filename,
      format: "excel",
      includeSerialNumber: true,
      excludeColumns: ["signed_url"], // Exclude signed_url from Excel export
      toast: {
        loading: "Preparing Excel file...",
        success: "Excel file downloaded successfully!",
        error: "Failed to download Excel file",
      },
    });
  };

  // Don't render buttons if no data or still loading
  if (
    isDownloadAndPrintLoading ||
    !downloadAndPrintData ||
    downloadAndPrintData.length === 0
  ) {
    return (
      <div className="flex gap-5 md:justify-center md:w-full">
        {/* Disabled/placeholder buttons when no data */}
        <div className="border-1 w-12 h-12 md:w-10 md:h-10 rounded-md flex justify-center items-center opacity-50 cursor-not-allowed">
          <Tooltip>
            <TooltipTrigger>
              <ArrowDownToLine className="text-gray-400 w-10 md:w-5" />
            </TooltipTrigger>
            <TooltipContent>
              <p>No data to download</p>
            </TooltipContent>
          </Tooltip>
        </div>

        <div className="border-1 w-12 h-12 md:w-10 md:h-10 rounded-md cursor-pointer flex justify-center items-center">
          <Tooltip>
            <TooltipTrigger>
              <RotateCcw className="text-primary w-10 md:w-5" />
            </TooltipTrigger>
            <TooltipContent>
              <p>Change History</p>
            </TooltipContent>
          </Tooltip>
        </div>

        <div className="border-1 w-12 h-12 md:w-10 md:h-10 rounded-md flex justify-center items-center opacity-50 cursor-not-allowed">
          <Tooltip>
            <TooltipTrigger>
              <Printer className="text-gray-400 w-10 md:w-5" />
            </TooltipTrigger>
            <TooltipContent>
              <p>No data to print</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-5 md:justify-center md:w-full">
      {/* Download button */}
      <div
        className={`border-1 w-12 h-12 md:w-10 md:h-10 rounded-md cursor-pointer flex justify-center items-center ${
          isDownloading ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-50"
        }`}
        onClick={!isDownloading ? handleExcelDownload : undefined}
      >
        <Tooltip>
          <TooltipTrigger>
            {isDownloading ? (
              <div className="animate-spin w-5 h-5 border-2 border-primary border-t-transparent rounded-full" />
            ) : (
              <ArrowDownToLine className="text-primary w-10 md:w-5" />
            )}
          </TooltipTrigger>
          <TooltipContent>
            <p>{isDownloading ? "Downloading..." : "Export Excel"}</p>
          </TooltipContent>
        </Tooltip>
      </div>

      {/* Change History button */}
      <div className="border-1 w-12 h-12 md:w-10 md:h-10 rounded-md cursor-pointer flex justify-center items-center hover:bg-gray-50">
        <Tooltip>
          <TooltipTrigger>
            <RotateCcw className="text-primary w-10 md:w-5" />
          </TooltipTrigger>
          <TooltipContent>
            <p>Change History</p>
          </TooltipContent>
        </Tooltip>
      </div>

      {/* Print button */}
      <div
        className="border-1 w-12 h-12 md:w-10 md:h-10 rounded-md cursor-pointer flex justify-center items-center hover:bg-gray-50"
        onClick={handlePrintJsonTable}
      >
        <Tooltip>
          <TooltipTrigger>
            <Printer className="text-primary w-10 md:w-5" />
          </TooltipTrigger>
          <TooltipContent>
            <p>Print Table</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
};

export default Download;
