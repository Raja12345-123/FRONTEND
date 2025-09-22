import { useState } from "react";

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
  onSubmit: (file: File) => void;
  level: "model" | "fert" | "aggregate" | "assembly";
}

const BulkUpload = ({
  title = "Upload Excel File",
  onSubmit,
  level,
}: BulkUploadProps) => {
  const dispatch = useDispatch();
  const isBulkUpload = useSelector(
    (state: RootState) => state.parts.operationsByLevel[level]?.isBulkUpload
  );
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleFile = (file: File) => {
    if (/\.(xls|xlsx)$/.test(file.name)) {
      setUploadedFile(file);
    } else {
      alert("Please upload a valid Excel file (.xls or .xlsx)");
    }
  };

  const handleClose = (isOpen: boolean) => {
    dispatch(
      setOperationByLevel({
        level,
        operation: "isBulkUpload",
        value: isOpen,
      })
    );
    if (!isOpen) setUploadedFile(null);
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
        />

        <div
          onClick={() =>
            document.getElementById(`excel-upload-${level}`)?.click()
          }
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file) handleFile(file);
          }}
          className="border-2 border-dashed border-gray-400 rounded-lg p-8 w-full text-center cursor-pointer hover:border-primary transition-colors"
        >
          {!uploadedFile ? (
            <>
              <p className="text-gray-600">
                Click or drag and drop your Excel file here
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Only .xls and .xlsx files are allowed
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="text-4xl">📄</div>
              <p className="text-sm font-medium">{uploadedFile.name}</p>
              <p className="text-xs text-gray-500">Click to change file</p>
            </div>
          )}
        </div>

        {uploadedFile && (
          <div className="mt-4 flex justify-end">
            <Button
              onClick={() => {
                onSubmit(uploadedFile);
                handleClose(false);
              }}
            >
              Submit
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BulkUpload;
