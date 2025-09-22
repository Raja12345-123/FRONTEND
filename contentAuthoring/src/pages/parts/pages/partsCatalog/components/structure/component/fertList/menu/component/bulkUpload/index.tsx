import { useState } from "react";
import toast from "react-hot-toast";

// UI Components
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Redux
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { setOperationByLevel } from "@/redux/slice/state/parts/partsSlice";

// Types
interface BulkUploadProps {
  title?: string;
  level: "model" | "fert" | "aggregate" | "assembly";
  fertNo?: string; // Add FERT number for the API
}

const BulkUpload = ({
  title = "Upload Excel File",
  level,
  fertNo,
}: BulkUploadProps) => {
  const token = localStorage.getItem("access_token");
  const dispatch = useDispatch();
  const { structure } = useSelector((state: RootState) => state.parts);
  const isBulkUpload = useSelector(
    (state: RootState) => state.parts.operationsByLevel[level]?.isBulkUpload
  );

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFile = (file: File) => {
    // Validate file type
    if (!/\.(xls|xlsx)$/.test(file.name)) {
      toast.error("Please upload a valid Excel file (.xls or .xlsx)");
      return;
    }

    // Validate file size (e.g., max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      toast.error("File size should not exceed 10MB");
      return;
    }

    setUploadedFile(file);
    toast.success("File selected successfully");
  };

  const handleUpload = async () => {
    if (!uploadedFile) {
      toast.error("Please select a file first");
      return;
    }

    const currentFertNo = fertNo || structure.fert?.fert_no;

    if (!currentFertNo) {
      toast.error("No FERT number available for upload");
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", uploadedFile);

      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/parts/bulk_upload`,
        {
          method: "POST",
          body: formData,
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        }
      );

      const responseData = await response.json();

      if (!response.ok) {
        if (
          responseData.validation_errors &&
          responseData.validation_errors.length > 0
        ) {
          toast.error("FERT number already exists");
          handleClose(false); // Close the dialog
          return;
        }

        // Handle other types of errors
        const errorMessage =
          responseData.message ||
          responseData.detail ||
          `HTTP error! status: ${response.status}`;

        throw new Error(errorMessage);
      }

      // Success case
      toast.success("File uploaded successfully!");

      handleClose(false);

      window.dispatchEvent(
        new CustomEvent("bulkUploadComplete", {
          detail: {
            level,
            fertNo: currentFertNo,
            result: responseData,
          },
        })
      );
    } catch (error: any) {
      toast.error("FERT number already exists");
    } finally {
      setIsUploading(false);
    }
  };

  const handleClose = (isOpen: boolean) => {
    if (isUploading) return; // Prevent closing during upload

    dispatch(
      setOperationByLevel({
        level,
        operation: "isBulkUpload",
        value: isOpen,
      })
    );

    if (!isOpen) {
      setUploadedFile(null);
    }
  };

  return (
    <Dialog open={isBulkUpload} onOpenChange={handleClose}>
      <DialogContent className="!w-[50vw] md:!w-[80vw] sm:!w-[90vw]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <input
          id={`excel-upload-${level}`}
          type="file"
          accept=".xls,.xlsx"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
          disabled={isUploading}
        />

        <div
          onClick={() => {
            if (!isUploading) {
              document.getElementById(`excel-upload-${level}`)?.click();
            }
          }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (!isUploading) {
              const file = e.dataTransfer.files[0];
              if (file) handleFile(file);
            }
          }}
          className={`border-2 border-dashed border-gray-400 rounded-lg p-8 w-full text-center transition-colors ${
            isUploading
              ? "cursor-not-allowed opacity-50"
              : "cursor-pointer hover:border-primary"
          }`}
        >
          {!uploadedFile ? (
            <>
              <p className="text-gray-600">
                {isUploading
                  ? "Uploading..."
                  : "Click or drag and drop your Excel file here"}
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Only .xls and .xlsx files are allowed (Max 10MB)
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="text-4xl">📄</div>
              <p className="text-sm font-medium">{uploadedFile.name}</p>
              <p className="text-xs text-gray-500">
                {isUploading ? "Uploading..." : "Click to change file"}
              </p>
            </div>
          )}
        </div>

        {uploadedFile && (
          <div className="mt-4 flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => handleClose(false)}
              disabled={isUploading}
            >
              Cancel
            </Button>
            <Button onClick={handleUpload} disabled={isUploading}>
              {isUploading ? "Uploading..." : "Upload"}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BulkUpload;
