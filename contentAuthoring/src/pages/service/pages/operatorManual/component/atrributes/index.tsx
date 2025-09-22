//Component
import Content from "./component/content";
import Header from "./component/header";

const StructureAttribute = () => {
  return (
    <div className="h-full w-full flex flex-col border-1">
      <div className="sticky top-0 z-8 h-12 border-b flex items-center ">
        <Header /> {/* Sticky header */}
      </div>
      <div className="h-[85%] overflow-y-auto">
        <Content /> {/* Scrollable content */}
      </div>
    </div>
  );
};

export default StructureAttribute;
