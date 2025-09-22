//Components
import Bom from "./components/bom";
import BomAttribute from "./components/bomAttribute";
import StructureAttribute from "./components/structureAttribute";
import Structure from "./components/structure";

const PartsCatalog = () => {
  return (
    <div className="flex h-[70dvh] relative">
      <div className="border w-1/2 flex flex-col ">
        <div className="h-1/2">
          <Structure />
        </div>
        <div className="h-1/2">
          <StructureAttribute />
        </div>
      </div>
      <div className="border w-1/2 flex flex-col">
        <div className="h-1/2">
          <Bom />
        </div>
        <div className="h-1/2">
          <BomAttribute />
        </div>
      </div>
    </div>
  );
};

export default PartsCatalog;
