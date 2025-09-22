//Global Components
import TableHeader from "../table/component/tableHeader";

//Components
import Content from "./component/content";

const Structure = ({ width }: { width: string }) => {
  return (
    <div className={`h-full ${width} flex flex-col border`}>
      <div className="sticky top-0 z-8 h-12 border-b  flex items-center ">
        {/* Sticky header */}
        <TableHeader title="Structure" />
      </div>
      <div className="h-[85%] overflow-y-auto ">
        <Content /> {/* Scrollable content */}
      </div>
    </div>
  );
};

export default Structure;
