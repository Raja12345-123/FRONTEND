import React from "react";

import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
} from "@/components/ui/context-menu";

import {
  CloudDownload as BulkDownload,
  CloudUpload as BulkUpload,
  Copy,
  Usb as CreateStructure,
  Scissors as Cut,
  Pencil as Edit,
  FilePenLine as EditStructure,
  MousePointerClick as HotSpotAudit,
  Move,
  ClipboardList as Paste,
  ArrowDownUp as Sort,
  LayoutGrid as CreateContent,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { setOperationByLevel } from "@/redux/slice/state/service/serviceSlice";
import {
  OperationFlags,
  OperationalLevel,
} from "@/redux/slice/state/service/types";

interface PartsMenuProps {
  children: React.ReactNode;
  selectedItem: any;
  allowedOperations: (keyof OperationFlags)[];
  enabledOperations: (keyof OperationFlags)[];
  level: OperationalLevel;
}

// Labels & Icons
const operationLabels: Record<keyof OperationFlags, string> = {
  isCopy: "Copy",
  isPaste: "Paste",
  isCut: "Cut",
  isMove: "Move",
  isEditable: "Edit",
  isSortable: "Sort",
  isBulkUpload: "Bulk Upload",
  isBulkDownload: "Bulk Download",
  isCreateStructure: "Create Structure",
  isEditStructure: "Edit Structure",
  isHotSpotAudit: "Hotspot Audit",
  isCreateContent: "Create Content",
};

const operationIcons: Record<keyof OperationFlags, any> = {
  isCopy: <Copy className="text-icon" />,
  isPaste: <Paste className="text-icon" />,
  isCut: <Cut className="text-icon" />,
  isMove: <Move className="text-icon" />,
  isEditable: <Edit className="text-icon" />,
  isSortable: <Sort className="text-icon" />,
  isBulkUpload: <BulkUpload className="text-icon" />,
  isBulkDownload: <BulkDownload className="text-icon" />,
  isCreateStructure: <CreateStructure className="text-icon" />,
  isEditStructure: <EditStructure className="text-icon" />,
  isHotSpotAudit: <HotSpotAudit className="text-icon" />,
  isCreateContent: <CreateContent className="text-icon" />,
};

// Define the hierarchy mapping
const levelHierarchy: Record<OperationalLevel, OperationalLevel | null> = {
  application: null,
  model: "application",
  aggregate: "model",
  child: "aggregate",
  subChild: "child",
};

const Menu = ({
  children,
  allowedOperations,
  enabledOperations,
  level,
}: PartsMenuProps) => {
  const dispatch = useDispatch();
  const { operationsByLevel } = useSelector(
    (state: RootState) => state.service
  );
  const currentOps = operationsByLevel[level];

  // Get all operations across all levels
  const allLevelOps = Object.entries(operationsByLevel).flatMap(
    ([levelKey, ops]) =>
      Object.entries(ops).map(([opKey, opValue]) => ({
        level: levelKey as OperationalLevel,
        operation: opKey as keyof OperationFlags,
        value: opValue,
      }))
  );

  // Check for active cut/copy operations and determine blocking logic
  const getMenuBlockingLogic = () => {
    // Find active cut/copy operations
    const activeCutCopyOps = allLevelOps.filter(
      ({ operation, value }) =>
        value === true && (operation === "isCut" || operation === "isCopy")
    );

    // If no cut/copy operations are active, check for other restricted operations
    if (activeCutCopyOps.length === 0) {
      const restrictedOps = allLevelOps.filter(
        ({ operation, value }) =>
          value === true &&
          !["isCopy", "isCut", "isPaste", "isMove"].includes(operation)
      );
      return {
        shouldBlock: restrictedOps.length > 0,
        reason: "restricted_operations",
      };
    }

    // For cut/copy operations, check if current level is allowed
    for (const { level: opLevel } of activeCutCopyOps) {
      const allowedParentLevel = levelHierarchy[opLevel];

      // If this level is not the allowed parent level, block the menu
      if (allowedParentLevel !== level) {
        return {
          shouldBlock: true,
          reason: "hierarchical_cut_copy_blocking",
        };
      }
    }

    return {
      shouldBlock: false,
      reason: "allowed",
    };
  };

  const blockingInfo = getMenuBlockingLogic();
  const shouldBlockMenu = blockingInfo.shouldBlock;

  const handleContextMenu = (e: React.MouseEvent) => {
    if (shouldBlockMenu) {
      e.preventDefault();
    }
  };

  const wrappedChild =
    React.isValidElement(children) && shouldBlockMenu
      ? React.cloneElement(children as React.ReactElement<any>, {
          onContextMenu: handleContextMenu,
        })
      : children;

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>{wrappedChild}</ContextMenuTrigger>

      {!shouldBlockMenu && (
        <ContextMenuContent className="p-2">
          {allowedOperations.map((op) => {
            const isEnabled = enabledOperations.includes(op);
            const isActive = !!currentOps?.[op];

            const handleClick = () => {
              if (isEnabled && !isActive) {
                dispatch(
                  setOperationByLevel({
                    level,
                    operation: op,
                    value: true,
                  })
                );
              }
            };

            return (
              <ContextMenuItem
                key={op}
                className={`py-1 pr-10 flex items-center gap-2 ${
                  !isEnabled ? "opacity-50 cursor-not-allowed" : ""
                }`}
                onClick={isEnabled && !isActive ? handleClick : undefined}
                disabled={!isEnabled || isActive}
              >
                {operationIcons[op]}
                <span className="text-icon">{operationLabels[op]}</span>
              </ContextMenuItem>
            );
          })}
        </ContextMenuContent>
      )}
    </ContextMenu>
  );
};

export default Menu;
