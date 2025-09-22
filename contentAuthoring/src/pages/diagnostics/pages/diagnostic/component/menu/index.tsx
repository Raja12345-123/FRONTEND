//UI Components
import {
  ContextMenuContent,
  ContextMenuItem,
} from "@/components/ui/context-menu";

//Icons
import {
  CloudDownload as BulkDownLoad,
  CloudUpload as BulkUpload,
  Copy,
  Usb as CreateStructure,
  Scissors as Cut,
  Pencil as Edit,
  FilePenLine as EditStructure,
  Move,
  ClipboardList as Paste,
  ArrowDownUp as Sort,
} from "lucide-react";

//Redux
import { RootState } from "@/redux/store/store";
import {
  setIsEditable,
  setIsSortable,
  setIsBulkDownload,
  setIsBulkUpload,
  setIsCreateStructure,
  setIsEditStructure,
  setIsCut,
  setIsCopy,
  setIsPaste,
  setIsMove,
} from "@/redux/slice/state/diagnostic/diagnosticSlice";
import { useDispatch, useSelector } from "react-redux";

interface ContextMenuAction {
  icon: React.ReactNode;
  title: string;
  action: () => void;
  disabled?: boolean;
}

const DiagnosticMenuContent = () => {
  const dispatch = useDispatch();

  const { selectedLevel, isPaste, isMove } = useSelector(
    (state: RootState) => state.diagnostic
  );

  const diagnosticLevelPermissions: Record<string, string[]> = {
    controlUnit: ["Edit Structure", "Create Structure", "Paste", "Move"],
    dataSet: [
      "Edit",
      "Cut",
      "Copy",
      "Paste",
      "Move",
      "Sort",
      "Bulk Upload",
      "Bulk Download",
      "Edit Structure",
      "Create Structure",
    ],
    dtc: [
      "Edit",
      "Cut",
      "Copy",
      "Paste",
      "Move",
      "Sort",
      "Bulk Upload",
      "Bulk Download",
      "Edit Structure",
      "Create Structure",
    ],
  };

  const allowedActions = diagnosticLevelPermissions[selectedLevel] || [];

  // Context menu items data
  const data: ContextMenuAction[] = [
    {
      icon: <Copy className="text-icon" />,
      title: "Copy",
      action: () => {
        dispatch(setIsCopy(true));
        dispatch(setIsPaste(true));
      },
      disabled: !allowedActions.includes("Copy"),
    },

    {
      icon: <Paste className="text-icon" />,
      title: "Paste",
      action: () => {
        dispatch(setIsPaste(false));
        dispatch(setIsCopy(false));
      },
      disabled: !allowedActions.includes("Paste") || !isPaste,
    },
    {
      icon: <Cut className="text-icon" />,
      title: "Cut",
      action: () => {
        dispatch(setIsCut(true));
        dispatch(setIsMove(true));
      },
      disabled: !allowedActions.includes("Cut"),
    },
    {
      icon: <Move className="text-icon" />,
      title: "Move",
      action: () => {
        dispatch(setIsMove(false));
        dispatch(setIsCut(false));
      },
      disabled: !allowedActions.includes("Move") || !isMove,
    },
    {
      icon: <Edit className="text-icon" />,
      title: "Edit",
      action: () => {
        dispatch(setIsEditable(true));
      },
      disabled: !allowedActions.includes("Edit"),
    },
    {
      icon: <Sort className="text-icon" />,
      title: "Sort",
      action: () => {
        dispatch(setIsSortable(true));
      },
      disabled: !allowedActions.includes("Sort"),
    },
    {
      icon: <CreateStructure className="text-icon" />,
      title: "Create Structure",
      action: () => {
        dispatch(setIsCreateStructure(true));
      },
      disabled: !allowedActions.includes("Create Structure"),
    },
    {
      icon: <EditStructure className="text-icon" />,
      title: "Edit Structure",
      action: () => {
        dispatch(setIsEditStructure(true));
      },
      disabled: !allowedActions.includes("Edit Structure"),
    },
    {
      icon: <BulkUpload className="text-icon" />,
      title: "Bulk Upload",
      action: () => {
        dispatch(setIsBulkUpload(true));
      },
      disabled: !allowedActions.includes("Bulk Upload"),
    },
    {
      icon: <BulkDownLoad className="text-icon" />,
      title: "Bulk Download",
      action: () => {
        dispatch(setIsBulkDownload(true));
      },
      disabled: !allowedActions.includes("Bulk Download"),
    },
  ];

  return (
    <ContextMenuContent className="p-2">
      {data.map((item, index) => (
        <ContextMenuItem
          className="py-1 pr-10 cursor-pointer"
          key={index}
          onClick={item.disabled ? undefined : item.action} // Disable click if disabled
          disabled={item.disabled}
        >
          {item.icon}
          <p className="text-icon">{item.title}</p>
        </ContextMenuItem>
      ))}
    </ContextMenuContent>
  );
};

export default DiagnosticMenuContent;
