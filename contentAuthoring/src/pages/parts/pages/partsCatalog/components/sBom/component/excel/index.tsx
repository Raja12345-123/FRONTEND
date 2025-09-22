import { useState, useMemo } from "react";
import { ColumnDef } from "@tanstack/react-table";
import * as XLSX from "xlsx";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import GlobalTable from "@/components/core/table";

import { usePostGenerateUbomMutation } from "@/redux/slice/api/parts/partsApiSlice";
import ButtonLoader from "@/components/core/loader/buttonLoader";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setPartsReset } from "@/redux/slice/state/parts/partsSlice";

interface ExcelProps {
  allSheetsData: Record<string, any[][]>;
  handleDownload: () => void;
  originalExcelBlob: Blob | null;
  fert_no: string;
}

const Excel = ({
  allSheetsData,
  handleDownload,
  originalExcelBlob,
  fert_no,
}: ExcelProps) => {
  const dispatch = useDispatch();
  const [postGenerateUbom] = usePostGenerateUbomMutation();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedSheet, setSelectedSheet] = useState<string | null>(
    Object.keys(allSheetsData)[0] ?? null
  );

  // Combined loading state - either local or parent loading
  const isAnyLoading = isLoading;

  const currentSheetData = selectedSheet ? allSheetsData[selectedSheet] : [];

  // Transform the sheet data into a format suitable for the GlobalTable
  const { columns, data } = useMemo(() => {
    if (!currentSheetData || currentSheetData.length === 0) {
      return { columns: [], data: [] };
    }

    // First row contains headers
    const headers = currentSheetData[0] || [];

    // Create columns dynamically based on headers
    const tableColumns: ColumnDef<Record<string, any>, any>[] = headers.map(
      (header, index) => ({
        id: `col_${index}`,
        accessorKey: `col_${index}`,
        header: () => header || `Column ${index + 1}`,
        cell: ({ getValue }) => {
          const value = getValue();
          return value !== null && value !== undefined ? String(value) : "-";
        },
        meta: {
          disableDashFallback: false,
        },
      })
    );

    // Transform remaining rows into objects
    const tableData = currentSheetData.slice(1).map((row, rowIndex) => {
      const rowObject: Record<string, any> = {};
      headers.forEach((_, colIndex) => {
        rowObject[`col_${colIndex}`] = row[colIndex] || "";
      });
      rowObject.id = `row_${rowIndex}`;
      return rowObject;
    });

    return {
      columns: tableColumns,
      data: tableData,
    };
  }, [currentSheetData]);

  // Convert Blob to File for API submission
  const convertBlobToFile = (blob: Blob): File => {
    return new File([blob], "sbom_data.xlsx", {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      lastModified: Date.now(),
    });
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

  const handleGenerateUbom = async () => {
    if (!originalExcelBlob) {
      toast.error(
        "No Excel file available to send. Please fetch SBOM data first."
      );
      return;
    }

    setIsLoading(true);

    try {
      const excelFile = convertBlobToFile(originalExcelBlob);

      const response = await postGenerateUbom({
        fert_no,
        file: excelFile,
      }).unwrap();

      // CHECK FOR SUCCESS OR ERROR RESPONSE FIRST
      if (response && typeof response === "object") {
        let responseData;

        if (response instanceof Blob) {
          const responseText = await response.text();
          try {
            responseData = JSON.parse(responseText);
          } catch {
            // If parsing fails, continue with blob processing
            responseData = null;
          }
        } else {
          responseData = response;
        }

        // Check if it's a success response (no Excel file returned)
        if (responseData && responseData.status === "Success") {
          toast.success(
            responseData.message || "UBOM operation completed successfully!"
          );
          dispatch(setPartsReset());
          clearLocalStorage("access_token", "role", "structureTab");
          window.location.reload();
          return; // Exit early - no Excel file to process
        }

        // Check if it's an error response
        if (responseData && responseData.status === "Error") {
          toast.error(responseData.message);
          return;
        }
      }

      // If we reach here, it should be an Excel blob
      const blob = response as Blob;

      // Enhanced blob validation
      if (!(blob instanceof Blob)) {
        toast.error("Invalid response format received from server.");
        return;
      }

      if (
        !blob.type.includes("sheet") &&
        !blob.type.includes("excel") &&
        !blob.type.includes("officedocument")
      ) {
        toast.error("No valid Excel file received from the server.");
        return;
      }

      // Process the received blob to display in UI if needed
      const arrayBuffer = await blob.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });

      const sheetData: Record<string, any[][]> = {};

      workbook.SheetNames.forEach((sheetName) => {
        const worksheet = workbook.Sheets[sheetName];
        const rows = XLSX.utils.sheet_to_json<any[]>(worksheet, { header: 1 });
        sheetData[sheetName] = rows;
      });

      toast.success("UBOM generated successfully!");
      dispatch(setPartsReset());
      clearLocalStorage("access_token", "role", "structureTab");
      window.location.reload();
    } catch (err: any) {
      console.error("UBOM generation error:", err);

      // Enhanced error message extraction
      let errorMessage = "Failed to fetch or parse UBOM file.";

      // Check different possible error structures
      if (err?.data?.message) {
        errorMessage = err.data.message;
      } else if (err?.data?.error?.message) {
        errorMessage = err.data.error.message;
      } else if (err?.message) {
        errorMessage = err.message;
      } else if (typeof err?.data === "string") {
        try {
          const parsedError = JSON.parse(err.data);
          if (parsedError.message) {
            errorMessage = parsedError.message;
          }
        } catch {
          errorMessage = err.data;
        }
      }

      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-8 h-[70dvh] flex flex-col overflow-y-auto relative">
      <div className="mb-4 flex gap-3 justify-between flex-shrink-0">
        <div className="flex gap-2 items-center">
          <Label className={`text-base ${isAnyLoading ? "opacity-50" : ""}`}>
            Select Sheet:
          </Label>
          <Select
            value={selectedSheet ?? ""}
            onValueChange={(value) => setSelectedSheet(value)}
            disabled={isAnyLoading}
          >
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Select Sheet" />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(allSheetsData).map((sheet) => (
                <SelectItem key={sheet} value={sheet}>
                  {sheet}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleGenerateUbom}
            size="sm"
            disabled={!originalExcelBlob || isAnyLoading}
          >
            {isLoading ? <ButtonLoader /> : "Generate UBOM"}
          </Button>
          <Button onClick={handleDownload} size="sm" disabled={isAnyLoading}>
            Download SBOM
          </Button>
        </div>
      </div>

      {/* GlobalTable */}
      <div
        className={`h-full overflow-auto ${
          isAnyLoading ? "pointer-events-none opacity-50" : ""
        }`}
      >
        <GlobalTable data={data} columns={columns} />
      </div>
    </div>
  );
};

export default Excel;
