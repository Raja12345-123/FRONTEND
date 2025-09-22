//Icons
import {
  FileIcon,
  FileTextIcon,
  FileImageIcon,
  FileVideoIcon,
  FileSpreadsheetIcon,
  FileTypeIcon,
} from "lucide-react";

//UI Components
import { Typography } from "@/components/ui/typography";

//Libs
import { cn } from "@/lib/utils";

interface FileParserProps {
  name: string;
  type: string;
  size: number;
  url: string;
  className?: string;
}

const FileParser = ({ name, type, size, url, className }: FileParserProps) => {
  const getFileType = (type: string) => {
    return type.split("/")[0]; // Extracts MIME category (e.g., image, video)
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith("image/"))
      return <FileImageIcon className="size-8 text-primary" />;
    if (type === "application/pdf")
      return <FileTypeIcon className="size-8 text-red-500" />;
    if (
      type === "application/msword" ||
      type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    )
      return <FileTextIcon className="size-8 text-blue-500" />;
    if (
      type === "application/vnd.ms-excel" ||
      type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    )
      return <FileSpreadsheetIcon className="size-8 text-green-500" />;
    if (type.startsWith("video/"))
      return <FileVideoIcon className="size-8 text-purple-500" />;
    return <FileIcon className="size-8 text-gray-500" />; // Fallback icon
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]; // Converts bytes to human-readable format
  };

  const renderPreview = () => {
    const fileType = getFileType(type);

    switch (fileType) {
      case "image":
        return (
          <div className="relative w-full h-full rounded-lg overflow-hidden">
            <img src={url} alt={name} className="w-full h-full object-cover" />
          </div>
        );

      case "video":
        return (
          <div className="relative w-full h-full rounded-lg overflow-hidden">
            <video
              src={url}
              controls
              className="w-full h-full object-contain"
            />
          </div>
        );

      default:
        return (
          <div className="flex flex-col items-center justify-center  p-4 bg-background-light rounded-lg">
            {getFileIcon(type)}
            <Typography variant="caption" className="mt-2 text-center ">
              {name}
            </Typography>
            <Typography variant="caption" className="text-muted-foreground">
              {formatFileSize(size)}
            </Typography>
          </div>
        );
    }
  };

  return (
    <div
      className={cn(
        "rounded flex items-center gap-10 h-20 min-w-[100px] border",
        className
      )}
    >
      {renderPreview()} {/* Renders file preview based on type */}
    </div>
  );
};

export default FileParser;
