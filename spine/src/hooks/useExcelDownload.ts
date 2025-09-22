import { useState, useCallback } from "react";
import toast from "react-hot-toast";

// Types for the hook
interface ExcelData {
  [key: string]: any;
}

interface DownloadOptions {
  filename?: string;
  format?: "excel" | "csv";
  toast?: {
    success?: string;
    error?: string;
    loading?: string;
  };
  customHeaders?: string[];
  excludeColumns?: string[];
  includeSerialNumber?: boolean;
}

interface UseExcelDownloadReturn {
  downloadExcel: (
    data: ExcelData[],
    options?: DownloadOptions
  ) => Promise<void>;
  isDownloading: boolean;
}

const useExcelDownload = (): UseExcelDownloadReturn => {
  const [isDownloading, setIsDownloading] = useState(false);

  // Helper function to sanitize data for CSV
  const sanitizeForCSV = (value: any): string => {
    if (value === null || value === undefined) return "";
    const stringValue = String(value);
    // Escape quotes and wrap in quotes if contains comma, quote, or newline
    if (
      stringValue.includes(",") ||
      stringValue.includes('"') ||
      stringValue.includes("\n")
    ) {
      return `"${stringValue.replace(/"/g, '""')}"`;
    }
    return stringValue;
  };

  // Helper function to convert camelCase/snake_case to Title Case
  const formatHeader = (key: string): string => {
    return key
      .replace(/_/g, " ")
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  // Helper function to get default headers from data
  const getHeaders = (
    data: ExcelData[],
    customHeaders?: string[],
    excludeColumns?: string[]
  ): string[] => {
    if (!data || data.length === 0) return [];

    let headers = customHeaders || Object.keys(data[0]);

    // Exclude specified columns
    if (excludeColumns && excludeColumns.length > 0) {
      headers = headers.filter((header) => !excludeColumns.includes(header));
    }

    return headers;
  };

  // CSV download function
  const downloadAsCSV = useCallback(
    (
      data: ExcelData[],
      filename: string,
      headers: string[],
      includeSerialNumber: boolean
    ) => {
      const displayHeaders = includeSerialNumber
        ? ["S.No", ...headers.map(formatHeader)]
        : headers.map(formatHeader);

      const csvContent = [
        displayHeaders.join(","),
        ...data.map((item, index) => {
          const row = headers.map((header) => sanitizeForCSV(item[header]));
          return includeSerialNumber
            ? [index + 1, ...row].join(",")
            : row.join(",");
        }),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");

      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", filename);
        link.style.visibility = "hidden";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }
    },
    []
  );

  // Excel download function
  const downloadAsExcel = useCallback(
    (
      data: ExcelData[],
      filename: string,
      headers: string[],
      includeSerialNumber: boolean
    ) => {
      const displayHeaders = includeSerialNumber
        ? ["S.No", ...headers.map(formatHeader)]
        : headers.map(formatHeader);

      const excelData = data.map((item, index) => {
        const row: any = {};
        headers.forEach((header) => {
          row[formatHeader(header)] = item[header] || "";
        });

        if (includeSerialNumber) {
          return { "S.No": index + 1, ...row };
        }
        return row;
      });

      let htmlContent = `
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            table { 
              border-collapse: collapse; 
              width: 100%; 
              font-family: Arial, sans-serif;
            }
            th, td { 
              border: 1px solid #ddd; 
              padding: 8px; 
              text-align: left; 
              vertical-align: top;
            }
            th { 
              background-color: #f2f2f2; 
              font-weight: bold; 
              white-space: nowrap;
            }
            td {
              word-wrap: break-word;
              max-width: 200px;
            }
          </style>
        </head>
        <body>
          <table>
            <thead>
              <tr>${displayHeaders
                .map((header) => `<th>${header}</th>`)
                .join("")}</tr>
            </thead>
            <tbody>
              ${excelData
                .map(
                  (row) =>
                    `<tr>${displayHeaders
                      .map((header) => `<td>${row[header] || ""}</td>`)
                      .join("")}</tr>`
                )
                .join("")}
            </tbody>
          </table>
        </body>
      </html>
    `;

      const blob = new Blob([htmlContent], {
        type: "application/vnd.ms-excel;charset=utf-8;",
      });

      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", filename);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },
    []
  );

  // Main download function
  const downloadExcel = useCallback(
    async (data: ExcelData[], options: DownloadOptions = {}) => {
      try {
        setIsDownloading(true);

        // Show loading toast if specified
        if (options.toast?.loading) {
          toast.loading(options.toast.loading);
        }

        // Validate data
        if (!data || data.length === 0) {
          const errorMessage =
            options.toast?.error || "No data available to download";
          toast.error(errorMessage);
          return;
        }

        // Set default options
        const {
          filename = `export_${new Date().toISOString().split("T")[0]}`,
          format = "excel",
          customHeaders,
          excludeColumns = [],
          includeSerialNumber = true,
        } = options;

        // Get headers
        const headers = getHeaders(data, customHeaders, excludeColumns);

        if (headers.length === 0) {
          toast.error("No columns to export");
          return;
        }

        // Generate filename with extension
        const fileExtension = format === "csv" ? ".csv" : ".xls";
        const fullFilename = filename.includes(".")
          ? filename
          : `${filename}${fileExtension}`;

        // Download based on format
        if (format === "csv") {
          downloadAsCSV(data, fullFilename, headers, includeSerialNumber);
        } else {
          downloadAsExcel(data, fullFilename, headers, includeSerialNumber);
        }

        // Show success toast
        const successMessage =
          options.toast?.success || "File downloaded successfully!";
        toast.dismiss(); // Dismiss loading toast
        toast.success(successMessage);
      } catch (error) {
        const errorMessage = options.toast?.error || "Failed to download file";
        toast.dismiss(); // Dismiss loading toast
        toast.error(errorMessage);
      } finally {
        setIsDownloading(false);
      }
    },
    [downloadAsCSV, downloadAsExcel]
  );

  return {
    downloadExcel,
    isDownloading,
  };
};

export default useExcelDownload;
