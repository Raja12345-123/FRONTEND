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

type ModuleType = "Parts" | "Service" | "Training" | "Operator" | "Diagnostics";

const FileUploader = ({ isOpen, setShowUploader }: any) => {
  const [module, setModule] = useState<ModuleType>("Parts");
  const [files, setFiles] = useState<FileList | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(e.target.files);
  };

  const handleUpload = async () => {
    if (!files || files.length === 0) return;
    setLoading(true);

    console.log(files);

    try {
      for (const file of Array.from(files)) {
        const fileType = file.name.split(".").pop()?.toLowerCase();
        const isImageOr3D = [
          "svg",
          "png",
          "jpg",
          "jpeg",
          "glb",
          "gltf",
        ].includes(fileType || "");
        const isXML = fileType === "xml";
        const isVideoOrPpt = ["mp4", "ppt", "pptx"].includes(fileType || "");

        if (
          (module === "Parts" && isImageOr3D) ||
          (module === "Training" && isVideoOrPpt) ||
          (module === "Diagnostics" && (isImageOr3D || isVideoOrPpt))
        ) {
          const formData = new FormData();
          formData.append("file", file);
          formData.append("module", module);
          await fetch("/api/upload-gcs", {
            method: "POST",
            body: formData,
          });

          await fetch("/api/save-file-ref", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fileName: file.name,
              module,
            }),
          });
        }

        if (
          (module === "Service" && isXML) ||
          (module === "Operator" && isXML)
        ) {
          const formData = new FormData();
          formData.append("file", file);
          formData.append("module", module);
          await fetch("/api/parse-xml", {
            method: "POST",
            body: formData,
          });
        }
      }

      alert("Files processed successfully!");
    } catch (err) {
      console.error(err);
      alert("Error uploading files.");
    } finally {
      setLoading(false);
    }

    setShowUploader();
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
              value={module}
              onValueChange={(value) => setModule(value as ModuleType)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Module" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Parts">Parts</SelectItem>
                <SelectItem value="Service">Service</SelectItem>
                <SelectItem value="Training">Training</SelectItem>
                <SelectItem value="Operator">Operator</SelectItem>
                <SelectItem value="Diagnostics">Diagnostics</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="block mb-2 font-medium">Choose Files:</Label>
            <Input type="file" multiple onChange={handleFileChange} />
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
