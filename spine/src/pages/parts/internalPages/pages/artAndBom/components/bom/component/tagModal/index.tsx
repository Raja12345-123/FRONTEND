import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CellContext, ColumnDef } from "@tanstack/react-table";
import GlobalTable from "@/components/core/table";

// Interface for tag data
interface TagData {
  prt_dtl_id: number;
  icon: string;
  part_no: string;
  part_desc: string;
  part_ref_id: number;
  attribute_id: number;
  attribute_name: string | null;
  description: string;
  file_name: string | null;
  file_type: string | null;
  old_part_no: string;
  old_part_desc: string;
  new_part_no: string;
  new_part_desc: string;
}

interface TagModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tagData?: TagData[];
}

const TagModal = ({ open, onOpenChange, tagData = [] }: TagModalProps) => {
  // Define columns for the tag data table
  const tagColumns: ColumnDef<TagData>[] = [
    {
      accessorKey: "icon",
      header: "Type",
      cell: (context: CellContext<TagData, any>) => {
        const value = context.getValue();
        const getIconBadge = (icon: string) => {
          const iconConfig = {
            sp: { text: "SP", bgColor: "bg-green-400" },
            ap: { text: "AP", bgColor: "bg-sky-400" },
            op: { text: "OP", bgColor: "bg-yellow-400" },
            sb: { text: "SB", bgColor: "bg-red-400" },
          };

          const config = iconConfig[icon as keyof typeof iconConfig] || {
            text: icon.toUpperCase(),
            bgColor: "bg-gray-400",
          };

          return (
            <span
              className={`text-white text-xs font-bold px-2 py-1 rounded-sm ${config.bgColor}`}
            >
              {config.text}
            </span>
          );
        };

        return getIconBadge(value);
      },
    },
    {
      accessorKey: "old_part_no",
      header: "Old Part No.",
      cell: (context: CellContext<TagData, any>) => {
        const value = context.getValue();
        return <span className=" text-sm">{value}</span>;
      },
    },
    {
      accessorKey: "old_part_desc",
      header: "Old Description",
      cell: (context: CellContext<TagData, any>) => {
        const value = context.getValue();
        return <span className="text-sm">{value}</span>;
      },
    },
    {
      accessorKey: "new_part_no",
      header: "New Part No.",
      cell: (context: CellContext<TagData, any>) => {
        const value = context.getValue();
        return <span className=" text-sm ">{value}</span>;
      },
    },
    {
      accessorKey: "new_part_desc",
      header: "New Description",
      cell: (context: CellContext<TagData, any>) => {
        const value = context.getValue();
        return <span className="text-sm ">{value}</span>;
      },
    },
    {
      accessorKey: "description",
      header: "Details",
      cell: (context: CellContext<TagData, any>) => {
        const value = context.getValue();
        return (
          <div className="max-w-md">
            <p className="text-sm" title={value}>
              {value}
            </p>
          </div>
        );
      },
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!w-[90vw] !max-w-7xl">
        <DialogHeader>
          <DialogTitle>Details</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          {tagData.length > 0 ? (
            <div className="h-full">
              <GlobalTable<TagData> data={tagData} columns={tagColumns} />
            </div>
          ) : (
            <div className="flex items-center justify-center h-20">
              <p className="text-gray-500">No data available!</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TagModal;
