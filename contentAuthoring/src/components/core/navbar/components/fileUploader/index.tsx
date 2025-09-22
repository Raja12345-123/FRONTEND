import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useGetAllModulesQuery,
  useUploadPartsFileMutation,
} from "@/redux/slice/api/global/globalApiSlice";

type ModuleType = {
  module_id: number;
  module_name: string;
};

const FileUploader = ({ isOpen, setShowUploader }: any) => {
  const [module, setModule] = useState<ModuleType | null>(null);
  const [files, setFiles] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  // Api Calls
  const { data, isLoading } = useGetAllModulesQuery();

  const [uploadPartsFile] = useUploadPartsFileMutation();

  //handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(e.target.files);
  };

  // const handleUpload = async () => {
  //   if (!files || files.length === 0) {
  //     alert("No file selected. Please choose at least one file.");
  //     return;
  //   }
  //   setLoading(true);

  //   try {
  //     for (const file of Array.from(files)) {
  //       const fileType = file.name.split(".").pop()?.toLowerCase();
  //       const isImageOr3D = [
  //         "svg",
  //         "png",
  //         "jpg",
  //         "jpeg",
  //         "glb",
  //         "gltf",
  //       ].includes(fileType || "");
  //       // const isXML = fileType === "xml";
  //       // const isVideoOrPpt = ["mp4", "ppt", "pptx"].includes(fileType || "");

  //       if (module?.module_name === "Parts module" && !isImageOr3D) {
  //         alert("File is not supporting in part module");
  //         return;
  //       }

  //       if (
  //         module?.module_name === "Parts module" &&
  //         isImageOr3D
  //         // (module?.module_name === "Training module" && isVideoOrPpt) ||
  //         // (module?.module_name === "Diagnostics module" &&
  //         //   (isImageOr3D || isVideoOrPpt))
  //       ) {
  //         // const formData = new FormData();
  //         // formData.append("file", file);
  //         // formData.append("module", module);
  //         // await fetch("/api/upload-gcs", {
  //         //   method: "POST",
  //         //   body: formData,
  //         // });

  //         try {
  //           const response = await uploadPartsFile({
  //             module_id: Number(module.module_id),
  //             module_name: module.module_name,
  //             file,
  //           }).unwrap();

  //           console.log("Upload successful:", response);
  //           alert("File uploaded successfully!");

  //           // ✅ Clear state and input field
  //           setFiles(null);
  //           if (fileInputRef.current) {
  //             fileInputRef.current.value = "";
  //           }

  //           setShowUploader();
  //         } catch (error) {
  //           console.error("Upload failed:", error);
  //           alert("Upload failed, please try again.");
  //           // ✅ Clear state and input field
  //           setFiles(null);
  //           if (fileInputRef.current) {
  //             fileInputRef.current.value = "";
  //           }

  //           setShowUploader();
  //         }

  //         // await fetch("/api/save-file-ref", {
  //         //   method: "POST",
  //         //   headers: { "Content-Type": "application/json" },
  //         //   body: JSON.stringify({
  //         //     fileName: file.name,
  //         //     module,
  //         //   }),
  //         // });
  //       } else {
  //         alert("This module does not support file uploader");
  //       }

  //       // if (
  //       //   (module?.module_name === "Service Module" && isXML) ||
  //       //   (module?.module_name === "Operator Module" && isXML)
  //       // ) {
  //       //   const formData = new FormData();
  //       //   formData.append("file", file);
  //       //   formData.append("module", module.module_name);
  //       //   await fetch("/api/parse-xml", {
  //       //     method: "POST",
  //       //     body: formData,
  //       //   });
  //       // }
  //     }
  //   } catch (err) {
  //     console.error(err);
  //     alert("Error uploading files.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleUpload = async () => {
    if (!files || files.length === 0) {
      alert("No file selected. Please choose at least one file.");
      return;
    }
    setLoading(true);

    try {
      for (const file of Array.from(files)) {
        const fileType = file.name.split(".").pop()?.toLowerCase();
        console.log(file);
        const isImageOr3D = [
          "svg",
          "png",
          "jpg",
          "jpeg",
          "glb",
          "gltf",
        ].includes(fileType || "");

        // ✅ Normalize module name for API
        let normalizedModuleName = module?.module_name;
        if (normalizedModuleName?.toLowerCase() === "parts module") {
          normalizedModuleName = "Parts Module"; // backend expects capital M
        }
        if (normalizedModuleName?.toLowerCase() === "training module") {
          normalizedModuleName = "Training Module";
        }
        if (normalizedModuleName?.toLowerCase() === "diagnostics module") {
          normalizedModuleName = "Diagnostics Module";
        }
        // add more if backend enforces strict casing

        if (module?.module_name === "Parts module" && !isImageOr3D) {
          alert("File is not supporting in part module");
          return;
        }

        if (module?.module_name === "Parts module" && isImageOr3D) {
          try {
            const response = await uploadPartsFile({
              module_id: Number(module?.module_id),
              module_name: normalizedModuleName || module?.module_name, // ✅ send corrected name
              file,
            }).unwrap();

            console.log("Upload successful:", response);
            alert("File uploaded successfully!");

            // ✅ Clear state and input field
            setFiles(null);
            if (fileInputRef.current) {
              fileInputRef.current.value = "";
            }
            setShowUploader();
          } catch (error) {
            console.error("Upload failed:", error);
            alert("Upload failed, please try again.");
            setFiles(null);
            if (fileInputRef.current) {
              fileInputRef.current.value = "";
            }
            setShowUploader();
          }
        } else {
          alert("This module does not support file uploader");
        }
      }
    } catch (err) {
      console.error(err);
      alert("Error uploading files.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={() => setShowUploader()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl text-center">
            Upload Files
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label className="mb-2 block">Select Module:</Label>
            <Select
              onValueChange={(value) =>
                setModule(
                  data?.data.find((m) => m.module_id.toString() === value) ||
                    null
                )
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Module" />
              </SelectTrigger>
              <SelectContent>
                {isLoading && (
                  <SelectItem value="loading" disabled>
                    Loading modules...
                  </SelectItem>
                )}
                {data?.data?.map((mod) => (
                  <SelectItem
                    key={mod.module_id}
                    value={mod.module_id.toString()}
                  >
                    {mod.module_name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="block mb-2 font-medium">Choose Files:</Label>
            <Input type="file" onChange={handleFileChange} />
          </div>

          {files && (
            <div className="bg-gray-100 p-2 rounded">
              {Array.from(files).map((file, i) => (
                <div key={i} className="text-sm py-1">
                  {file.name}
                </div>
              ))}
            </div>
          )}

          <Button onClick={handleUpload} disabled={loading} className="w-full">
            {loading ? "Uploading..." : "Submit"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FileUploader;
