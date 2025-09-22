import { useEffect, useState } from "react";

const AssemblyName = () => {
  const [selectedAssembly, setSelectedAssembly] = useState<any>(null);

  useEffect(() => {
    const loadFromStorage = () => {
      const stored = localStorage.getItem("selectedAssembly");
      setSelectedAssembly(stored ? JSON.parse(stored) : null);
    };

    // Initial load
    loadFromStorage();

    // Cross-tab sync
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "selectedAssembly") loadFromStorage();
    };

    // Same-tab sync
    const handleCustomChange = () => loadFromStorage();

    window.addEventListener("storage", handleStorage);
    window.addEventListener("selectedAssemblyChanged", handleCustomChange);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener("selectedAssemblyChanged", handleCustomChange);
    };
  }, []);

  // Parsing logic
  const parseAssemblyName = (name: string) => {
    const match = name.match(/^([^\[]+)\s*\[\s*(.+?)\s*\]$/);
    if (match) {
      return {
        code: match[1].trim(),
        label: match[2].trim(),
      };
    }
    return {
      code: name,
      label: "",
    };
  };

  const parsed = selectedAssembly
    ? parseAssemblyName(selectedAssembly.assembly_name)
    : { code: "", label: "" };

  return (
    <div className="text-center absolute bottom-4 left-4 md:bottom-2 md:left-2 z-8">
      <h4 className="text-[12px] font-bold tracking-wide">{parsed.code}</h4>
      {parsed.label && (
        <p className="text-[10px] font-medium text-gray-600">{parsed.label}</p>
      )}
    </div>
  );
};

export default AssemblyName;
