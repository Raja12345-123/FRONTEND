// // SBomModal.tsx
// import { useState } from "react";
// import * as XLSX from "xlsx";

// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// import ButtonLoader from "@/components/core/loader/buttonLoader";
// import { usePostGenerateSbomMutation } from "@/redux/slice/api/parts/partsApiSlice";
// import Excel from "../excel";

// interface SBomModalProps {
//   isOpen: boolean;
//   onOpenChange: (open: boolean) => void;
// }

// const SBomModal = ({ isOpen, onOpenChange }: SBomModalProps) => {
//   const [postGenerateSbom, { isLoading }] = usePostGenerateSbomMutation();

//   const [excelOpen, setExcelOpen] = useState(false);
//   const [selectedOption] = useState("mbom-detail");
//   const [formData, setFormData] = useState({
//     fertInputBox: "92804343",
//     plantDropdown: "",
//   });

//   const [allSheetsData, setAllSheetsData] = useState<Record<string, any[][]>>(
//     {}
//   );
//   const [originalBlob, setOriginalBlob] = useState<Blob | null>(null); // Store the original blob

//   const handleInputChange = (field: string, value: string) => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   const handleFetch = async () => {
//     try {
//       const response = await postGenerateSbom({
//         fert_no: formData.fertInputBox,
//       }).unwrap();

//       const blob = response as Blob;

//       if (
//         !blob ||
//         typeof blob.type !== "string" ||
//         !blob.type.includes("sheet")
//       ) {
//         alert("No valid Excel file received from the server.");
//         return;
//       }

//       // Store the original blob for download
//       setOriginalBlob(blob);

//       const arrayBuffer = await blob.arrayBuffer();
//       const workbook = XLSX.read(arrayBuffer, { type: "array" });

//       const sheetData: Record<string, any[][]> = {};

//       workbook.SheetNames.forEach((sheetName) => {
//         const worksheet = workbook.Sheets[sheetName];
//         const rows = XLSX.utils.sheet_to_json<any[]>(worksheet, { header: 1 });
//         sheetData[sheetName] = rows;
//       });

//       setAllSheetsData(sheetData);
//       setExcelOpen(true);
//     } catch (err) {
//       console.error("Failed to fetch or parse SBOM:", err);
//       alert("Failed to fetch or parse SBOM file.");
//     }
//   };

//   const handleDownload = () => {
//     if (!originalBlob) {
//       alert("No file available for download.");
//       return;
//     }

//     try {
//       // Create a download link
//       const url = URL.createObjectURL(originalBlob);
//       const link = document.createElement("a");
//       link.href = url;
//       link.download = `SBOM_${formData.fertInputBox}_${
//         new Date().toISOString().split("T")[0]
//       }.xlsx`;

//       // Append to body, click, and remove
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       // Clean up the URL object
//       URL.revokeObjectURL(url);
//     } catch (error) {
//       console.error("Download failed:", error);
//       alert("Failed to download the file.");
//     }
//   };

//   return (
//     <>
//       {/* Main SBOM dialog */}
//       <Dialog open={isOpen} onOpenChange={onOpenChange}>
//         <DialogContent className="max-w-4xl">
//           <DialogHeader className="mb-5">
//             <DialogTitle>SBOM Creation</DialogTitle>
//           </DialogHeader>

//           <div className="space-y-6">
//             <RadioGroup value={selectedOption}>
//               <div className="flex items-center gap-2">
//                 <RadioGroupItem
//                   value="mbom-detail"
//                   id="mbom-detail"
//                   checked
//                   className="scale-150"
//                 />
//                 <Label htmlFor="mbom-detail" className="text-lg">
//                   For MBOM detail for e catalogue
//                 </Label>
//               </div>
//             </RadioGroup>

//             <div className="flex gap-4">
//               <Input
//                 placeholder="FERT Input Box"
//                 value={formData.fertInputBox}
//                 onChange={(e) =>
//                   handleInputChange("fertInputBox", e.target.value)
//                 }
//                 className="w-1/2 px-5 py-6 border-gray-400"
//               />
//               <Select
//                 value={formData.plantDropdown}
//                 onValueChange={(value) =>
//                   handleInputChange("plantDropdown", value)
//                 }
//               >
//                 <SelectTrigger className="w-1/2 px-5 py-6 border-gray-400">
//                   <SelectValue placeholder="Plant Dropdown" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="1">Chassis Plant</SelectItem>
//                   <SelectItem value="2">Application Plant</SelectItem>
//                   <SelectItem value="3">Cargo Body Plant</SelectItem>
//                   <SelectItem value="4">Bus Body Plant</SelectItem>
//                   <SelectItem value="6">Bhopal Plant</SelectItem>
//                   <SelectItem value="8">Bus Body Plant 2</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>

//             <div className="flex justify-center">
//               <Button onClick={handleFetch} size="lg" className="px-6 py-5">
//                 {isLoading ? <ButtonLoader /> : "FETCH"}
//               </Button>
//             </div>
//           </div>
//         </DialogContent>
//       </Dialog>

//       {/* Separate Excel dialog */}
//       <Dialog open={excelOpen} onOpenChange={setExcelOpen}>
//         <DialogContent className="!w-[85vw] max-h-[90vh] ">
//           <DialogHeader className="flex flex-row items-center justify-between">
//             <DialogTitle>SBOM Excel Data</DialogTitle>
//           </DialogHeader>
//           <Excel
//             allSheetsData={allSheetsData}
//             handleDownload={handleDownload}
//           />
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// };

// export default SBomModal;

import { useState } from "react";
import * as XLSX from "xlsx";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
import { RadioGroup } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import ButtonLoader from "@/components/core/loader/buttonLoader";
import { usePostGenerateSbomMutation } from "@/redux/slice/api/parts/partsApiSlice";
import Excel from "../excel";
import toast from "react-hot-toast";

interface SBomModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const SBomModal = ({ isOpen, onOpenChange }: SBomModalProps) => {
  const [postGenerateSbom, { isLoading }] = usePostGenerateSbomMutation();

  const [excelOpen, setExcelOpen] = useState(false);
  const [selectedOption] = useState("mbom-detail");
  const [formData, setFormData] = useState({
    fertInputBox: "",
    plantDropdown: "",
  });

  const [allSheetsData, setAllSheetsData] = useState<Record<string, any[][]>>(
    {}
  );
  const [originalBlob, setOriginalBlob] = useState<Blob | null>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Custom onOpenChange handler that respects loading state
  const handleModalOpenChange = (open: boolean) => {
    // Prevent closing the modal when loading
    if (isLoading && !open) {
      return;
    }
    onOpenChange(open);
  };

  // Custom handler for Excel modal
  const handleExcelModalOpenChange = (open: boolean) => {
    // Prevent closing the excel modal when loading
    if (isLoading && !open) {
      return;
    }
    setExcelOpen(open);
  };

  const handleFetch = async () => {
    try {
      const response = await postGenerateSbom({
        fert_no: formData.fertInputBox,
      }).unwrap();

      const blob = response as Blob;

      if (
        !blob ||
        typeof blob.type !== "string" ||
        !blob.type.includes("sheet")
      ) {
        toast.error("No valid Excel file received from the server.");
        return;
      }

      // Store the original blob for download and passing to Excel component
      setOriginalBlob(blob);

      const arrayBuffer = await blob.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: "array" });

      const sheetData: Record<string, any[][]> = {};

      workbook.SheetNames.forEach((sheetName) => {
        const worksheet = workbook.Sheets[sheetName];
        const rows = XLSX.utils.sheet_to_json<any[]>(worksheet, { header: 1 });
        sheetData[sheetName] = rows;
      });

      setAllSheetsData(sheetData);
      setExcelOpen(true);
    } catch (err) {
      console.error("Failed to fetch or parse SBOM:", err);
      toast.error("Failed to fetch or parse SBOM file.");
    }
  };

  const handleDownload = () => {
    if (!originalBlob) {
      toast.error("No file available for download.");
      return;
    }

    try {
      const url = URL.createObjectURL(originalBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `SBOM_${formData.fertInputBox}_${
        new Date().toISOString().split("T")[0]
      }.xlsx`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      toast.error("Failed to download the file.");
    }
  };

  return (
    <>
      {/* Main SBOM dialog */}
      <Dialog
        open={isOpen}
        onOpenChange={handleModalOpenChange}
        // Prevent closing on outside click or escape when loading
        modal={true}
      >
        <DialogContent
          className="max-w-4xl"
          onEscapeKeyDown={(e) => {
            if (isLoading) {
              e.preventDefault();
            }
          }}
          // Prevent closing on outside click when loading
          onInteractOutside={(e) => {
            if (isLoading) {
              e.preventDefault();
            }
          }}
        >
          <DialogHeader className="mb-2">
            <DialogTitle>SBOM Creation</DialogTitle>
          </DialogHeader>

          <div className="space-y-3">
            <RadioGroup value={selectedOption}>
              {/* <div className="flex items-center gap-2">
                <RadioGroupItem
                  value="mbom-detail"
                  id="mbom-detail"
                  checked
                  className="scale-150"
                  disabled={isLoading} // Disable when loading
                />
                <Label
                  htmlFor="mbom-detail"
                  className={`text-lg ${
                    isLoading ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  For MBOM detail for e catalogue
                </Label>
              </div> */}
            </RadioGroup>

            <div className="flex gap-4">
              <Input
                placeholder="FERT Input Box"
                value={formData.fertInputBox}
                onChange={(e) =>
                  handleInputChange("fertInputBox", e.target.value)
                }
                className="w-1/2 px-5 py-6 border-gray-400"
                disabled={isLoading} // Disable when loading
              />
              <Select
                value={formData.plantDropdown}
                onValueChange={(value) =>
                  handleInputChange("plantDropdown", value)
                }
                disabled={isLoading} // Disable when loading
              >
                <SelectTrigger className="w-1/2 px-5 py-6 border-gray-400">
                  <SelectValue placeholder="Plant Dropdown" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Chassis Plant</SelectItem>
                  <SelectItem value="2">Application Plant</SelectItem>
                  <SelectItem value="3">Cargo Body Plant</SelectItem>
                  <SelectItem value="4">Bus Body Plant</SelectItem>
                  <SelectItem value="6">Bhopal Plant</SelectItem>
                  <SelectItem value="8">Bus Body Plant 2</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-center">
              <Button
                onClick={handleFetch}
                size="lg"
                className="px-6 py-5"
                disabled={isLoading} // Disable when loading
              >
                {isLoading ? <ButtonLoader /> : "FETCH"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Separate Excel dialog */}
      <Dialog
        open={excelOpen}
        onOpenChange={handleExcelModalOpenChange}
        modal={true}
      >
        <DialogContent
          className="!w-[85vw] max-h-[90vh]"
          // Prevent closing on escape key when loading
          onEscapeKeyDown={(e) => {
            if (isLoading) {
              e.preventDefault();
            }
          }}
          // Prevent closing on outside click when loading
          onInteractOutside={(e) => {
            if (isLoading) {
              e.preventDefault();
            }
          }}
        >
          <DialogHeader className="flex flex-row items-center justify-between">
            <DialogTitle>SBOM Excel Data</DialogTitle>
          </DialogHeader>

          <Excel
            allSheetsData={allSheetsData}
            handleDownload={handleDownload}
            originalExcelBlob={originalBlob}
            fert_no={formData.fertInputBox}
          />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default SBomModal;
