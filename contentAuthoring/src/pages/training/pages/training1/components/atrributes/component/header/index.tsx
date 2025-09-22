import { useState } from "react";
import { Upload } from "lucide-react";
import FileUploader from "../fileUploader"; // Adjust path if needed

const Header = () => {
  const [showUploader, setShowUploader] = useState(false);

  const toggleUploader = () => setShowUploader((prev) => !prev);

  return (
    <div className="p-5 w-full flex justify-between items-center">
      <h1 className="text-lg font-bold">Attributes</h1>
      <div
        className="flex gap-2 items-center cursor-pointer"
        onClick={toggleUploader}
      >
        <Upload />
      </div>

      {showUploader && (
        <div className="absolute z-50">
          <FileUploader
            isOpen={showUploader}
            setShowUploader={toggleUploader}
          />
        </div>
      )}
    </div>
  );
};

export default Header;
