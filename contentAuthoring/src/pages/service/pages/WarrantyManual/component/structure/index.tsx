//Global Components
import TableHeader from "@/components/core/table/component/tableHeader";

//Components
import Division from "./components/levels/division";

const Structure = () => {
  return (
    <div className={`h-[100dvh]  flex flex-col border`}>
      <div className="border-b flex items-center ">
        <TableHeader title="Warranty Manual Structure" /> {/* Sticky header */}
      </div>
      <div className="h-[85%] overflow-y-auto ">
        <div className="px-8 py-2 h-full w-full overflow-y-auto">
          <Division />
        </div>
      </div>
    </div>
  );
};

export default Structure;
