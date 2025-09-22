//Redux
import { RootState } from "@/redux/store/store";
import { useSelector } from "react-redux";

const AssemblyName = () => {
  const { structure } = useSelector((state: RootState) => state.parts);

  // Parsing Name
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

  // Parse the assembly name if it exists
  const assemblyName = structure?.assembly?.assembly_name;
  const parsed = assemblyName
    ? parseAssemblyName(assemblyName)
    : { code: "", label: "" };

  // Don't render anything if there's no assembly name
  if (!assemblyName) {
    return null;
  }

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
