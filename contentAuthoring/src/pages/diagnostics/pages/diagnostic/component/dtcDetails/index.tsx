//Global Components
import TableHeader from "@/components/core/table/component/tableHeader";

const DtcDetails = () => {
  return (
    <div className="h-full flex flex-col border">
      <div className="sticky top-0 z-9  border-b flex items-center">
        <TableHeader title="DTC Details" />
      </div>
      <div className="h-[85%] overflow-y-auto"></div>
    </div>
  );
};

export default DtcDetails;
