//Global Components
import TableHeader from "@/components/core/table/component/tableHeader";

//Components
import Emission from "./component/levels/emission";

const Structure = () => {
  return (
    <div className={`h-full  flex flex-col border`}>
      <div className="sticky top-0 z-8 border-b flex items-center ">
        <TableHeader title="Diagnostic Structure" /> {/* Sticky header */}
      </div>
      <div className="h-[85%] overflow-y-auto ">
        <div className="px-8 py-2 h-full w-full overflow-y-auto">
          <Emission />
        </div>
      </div>
    </div>
  );
};

export default Structure;
