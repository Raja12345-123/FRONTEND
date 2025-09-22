//Components
import Structure from "./component/structure";
import DtcDetails from "./component/dtcDetails";
import StructureAttribute from "../parts/pages/partsCatalog/components/structureAttribute";
import BomAttribute from "../parts/pages/partsCatalog/components/bomAttribute";

const Diagnostic = () => {
  return (
    <div className="flex h-[70dvh]">
      <div className="border w-full flex flex-col ">
        <div className="h-1/2">
          <Structure />
        </div>
        <div className="h-1/2">
          <StructureAttribute />
        </div>
      </div>
      <div className="border w-full flex flex-col">
        <div className="h-1/2">
          <DtcDetails />
        </div>
        <div className="h-1/2">
          <BomAttribute />
        </div>
      </div>
    </div>
  );
};

export default Diagnostic;
