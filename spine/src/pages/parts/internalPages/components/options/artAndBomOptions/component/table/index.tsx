//Global Components
import GlobalTable from "@/components/core/table";

//Data
import { groupInfoColumns } from "./data/groupInfo";
import { whereUsedColumns } from "./data/whereUsed";
import { changeHistoryColumns } from "./data/changeHistory";

//Types
interface TableProps {
  title: string;
  data?: any[];
}

const Table = ({ title, data }: TableProps) => {
  return (
    <div className="w-full overflow-x-auto">
      {/* Render group info table */}
      {title === "Group Info" && (
        <GlobalTable data={data ?? []} columns={groupInfoColumns} />
      )}
      {/* Render where used table */}
      {title === "Where Used?" && (
        <GlobalTable data={data ?? []} columns={whereUsedColumns} />
      )}
      {/* Render change history table */}
      {title === "Change History" && (
        <GlobalTable data={data ?? []} columns={changeHistoryColumns} />
      )}
    </div>
  );
};

export default Table;
