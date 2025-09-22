// Icons
import { GripVertical } from "lucide-react";

// Types
interface SortProps {
  children: React.ReactNode;
  index: number;
  isSortable: boolean;
  className?: string;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDrop: () => void;
  onContextMenu?: (e: React.MouseEvent) => void;
}

const Sort = ({
  children,
  index,
  isSortable,
  className = "",
  onDragStart,
  onDragOver,
  onDrop,
  onContextMenu,
}: SortProps) => {
  return (
    <div
      className={`flex items-center gap-1 group ${className}`}
      draggable={isSortable}
      onDragStart={(e) => {
        if (isSortable) onDragStart(e, index);
      }}
      onDragOver={(e) => {
        if (isSortable) onDragOver(e, index);
      }}
      onDrop={() => {
        if (isSortable) onDrop();
      }}
      onContextMenu={onContextMenu}
    >
      {isSortable && (
        <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab group-hover:opacity-100 opacity-50" />
      )}
      {children}
    </div>
  );
};

export default Sort;
