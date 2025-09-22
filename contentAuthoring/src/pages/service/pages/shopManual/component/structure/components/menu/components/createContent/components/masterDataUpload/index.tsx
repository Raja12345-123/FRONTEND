"use client";

import type React from "react";

import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";

const MasterDataUpload = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [noteContent, setNoteContent] = useState(
    "Paste changes / commit notes from Tech writer"
  );
  //   const [uploadMasterData, { isLoading }] = useUploadMasterDataMutation();

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    const excelFile = files.find(
      (file) => file.name.endsWith(".xlsx") || file.name.endsWith(".xls")
    );

    if (excelFile) {
      const formData = new FormData();
      formData.append("file", excelFile);

      // try {
      //   await uploadMasterData(formData).unwrap();
      //   toast({
      //     title: "Success",
      //     description: "Master data uploaded successfully",
      //   });
      // } catch (error) {
      //   toast({
      //     title: "Error",
      //     description: "Failed to upload master data",
      //     variant: "destructive",
      //   });
      // }
    }
  }, []);

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const formData = new FormData();
        formData.append("file", file);

        // try {
        //   await uploadMasterData(formData).unwrap();
        //   toast({
        //     title: "Success",
        //     description: "Master data uploaded successfully",
        //   });
        // } catch (error) {
        //   toast({
        //     title: "Error",
        //     description: "Failed to upload master data",
        //     variant: "destructive",
        //   });
        // }
      }
    },
    []
  );

  //   const handleApplyChanges = async () => {
  //     if (noteContent.trim()) {
  //       await addChangeNote({ id, content: noteContent });
  //       setNoteContent("");
  //     }
  //   };

  const handleClear = () => {
    setNoteContent("");
  };
  return (
    <Card className=" h-[80%] p-2 space-y-0">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Master Data Upload
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          <div
            className={`border-2 border-dashed rounded-lg p-4 text-center transition-colors ${
              isDragOver
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/25"
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <p className="text-sm text-muted-foreground">
              Drag & drop Excel (.xlsx) or click to upload
            </p>
            <input
              type="file"
              accept=".xlsx,.xls"
              onChange={handleFileSelect}
              className="hidden"
              id="file-upload"
            />
            <Button variant="outline" asChild disabled={false}>
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-4 h-4 mr-2" />
                Choose file
              </label>
            </Button>
          </div>
          <div className="space-y-4">
            <Textarea
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              className="min-h-[120px] text-sm"
              placeholder="Paste changes / commit notes from Tech writer"
            />
            <div className="flex gap-2">
              <Button>Apply changes</Button>
              <Button variant="outline" onClick={handleClear}>
                Clear
              </Button>
            </div>
            <div className="flex gap-2">
              <Button>Generate</Button>
              <Button variant="outline">Download XML</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MasterDataUpload;
