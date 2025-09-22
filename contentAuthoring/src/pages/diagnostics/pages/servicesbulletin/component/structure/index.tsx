
//Components
import Division from "./components/levels/division";

interface StructureProps {
  onSelectionChange?: (selection: any) => void;
}

const Structure = ({ onSelectionChange }: StructureProps) => {
  return (
    <div className="h-full flex flex-col">
      {/* Header exactly like screenshot */}
      <div className="px-6 py-4" style={{ borderBottom: '1px solid #e9ecef' }}>
        <h3 className="text-xl font-semibold" style={{ color: '#495057' }}>Shop Manual Structure</h3>
      </div>
      
      {/* Content area */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-6 py-4">
          <Division onSelectionChange={onSelectionChange} />
        </div>
      </div>
    </div>
  );
};

export default Structure;
