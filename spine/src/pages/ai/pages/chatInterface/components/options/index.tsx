import { useState } from "react";

//Icons
import {
  ClipboardList,
  PlayCircle,
  Wrench,
  BookOpen,
  Cog,
  FileSearch2,
} from "lucide-react";

//UI Components
import { Button } from "@/components/ui/button";

const options = [
  { label: "Parts", icon: <Cog /> },
  { label: "Service", icon: <BookOpen /> },
  { label: "Warranty", icon: <ClipboardList /> },
  { label: "Training", icon: <PlayCircle /> },
  { label: "Technical Support", icon: <Wrench /> },
  { label: "Diagnostic", icon: <FileSearch2 /> },
];

const Options = () => {
  const [selected, setSelected] = useState<string | null>(null); // selected option

  const handleSelect = (label: string) => {
    setSelected((prev) => (prev === label ? null : label)); // toggle selection
  };
  return (
    <div className="grid grid-cols-3 md:grid-cols-2 gap-4 md:gap-3 sm:gap-2">
      {options.map((item, index) => (
        <Button
          variant="outline"
          key={index}
          onClick={() => handleSelect(item.label)}
          className={`flex flex-col items-start md:gap-0 py-15 md:py-12 sm:py-10 sm:px-2 border rounded text-left cursor-pointer transition-all hover:shadow
              ${selected === item.label ? "bg-accent" : "hover:shadow"}`}
        >
          {/* icon */}
          <div className="text-gray-700 mb-2">{item.icon}</div>
          {/* label */}
          <span className="font-medium text-gray-900">{item.label}</span>
        </Button>
      ))}
    </div>
  );
};

export default Options;
