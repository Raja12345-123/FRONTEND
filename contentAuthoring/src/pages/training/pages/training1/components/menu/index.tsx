import React, { useEffect, useState } from "react";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
} from "@/components/ui/context-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import {
  setOperationByLevel,
  setEnableDisableOptions,
  setCutItemInfo,
} from "@/redux/slice/state/parts/partsSlice";
import {
  OperationFlags,
  OperationalLevel,
} from "@/redux/slice/state/parts/types";
import { useCutMoveOperations } from "../menu/component/cut";
import {
  usePostPartsCopyAndPasteMutation,
  usePostPartsAggregateListMutation,
  usePostPartsAssemblyListMutation,
  useGetPartsBulkDownloadMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import {
  usePostApplicationMutation,
  usePostModelMutation,
  usePostFertMutation,
} from "@/redux/slice/api/global/globalApiSlice";
import toast from "react-hot-toast";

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
};

// Define the hierarchy mapping
const levelHierarchy: Record<OperationalLevel, OperationalLevel | null> = {
  application: null,
  model: "application",
  fert: "model",
  aggregate: "fert",
  assembly: "aggregate",
};

//Define default enabled operations for each level
const levelDefaultEnabledOps: Record<
  OperationalLevel,
  (keyof OperationFlags)[]
> = {
  application: ["isCreateStructure"],
  model: [
    "isEditable",
    // "isBulkUpload",
    // "isBulkDownload",
    "isCreateStructure",
    "isCut",
    "isCopy",
  ],
  fert: [
    "isEditable",
    "isBulkUpload",
    "isBulkDownload",
    "isCreateStructure",
    "isCut",
    "isCopy",
  ],
  aggregate: [
    "isEditable",
    "isSortable",
    // "isBulkUpload",
    // "isBulkDownload",
    "isCreateStructure",
    "isCut",
    "isCopy",
  ],
  assembly: [
    "isEditable",
    "isSortable",
    // "isBulkUpload",
    // "isBulkDownload",
    "isCut",
    "isCopy",
    "isHotSpotAudit",
  ],
};

//Helper function that doesn't mutate input arrays
const arraysEqual = (a: any[], b: any[]) => {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((val, index) => val === sortedB[index]);
};

const Menu = ({
  children,
  allowedOperations,
  enabledOperations,
  level,
  selectedItem,
}: PartsMenuProps) => {
  const dispatch = useDispatch();
  const { enabledOperationsByLevel, structure } = useSelector(
    (state: RootState) => state.training
  );

  //Bulk Download
  const [triggerBulkDownload] = useGetPartsBulkDownloadMutation();

  const handleBulkDownload = async () => {
    if (!structure.model.model_id) {
      toast.error("No model number available for download");
      return;
    }

    try {
      // For mutation approach
      const result = await triggerBulkDownload(structure.model.model_id).unwrap();

      // Handle the download
      handleDownload(result);

      toast.success("Downloaded!");
    } catch (error: any) {
      console.error("Bulk download failed:", error);
      toast.error("No BOM data found!");
    }
  };

  const handleDownload = (blobData: Blob) => {
    try {
      const url = URL.createObjectURL(blobData);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${structure.model.model_id}_bulk_download.xlsx`;
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      toast.error("No BOM data found!");
    }
  };

  // Use the custom hook for cut/move operations
  const {
    operationsByLevel,
    handleMoveOperation,
    resetAllOperationsToDefault,
    cutItemInfo,
    // getItemId,
  } = useCutMoveOperations();

  const currentOps = operationsByLevel[level];

  // Paste modal state
  const [isPasteModalOpen, setIsPasteModalOpen] = useState(false);
  const [newItemName, setNewItemName] = useState("");

  // API mutations
  const [postPartsCopyAndPaste, { isLoading: isPasteLoading }] =
    usePostPartsCopyAndPasteMutation();
  const [postApplication] = usePostApplicationMutation();
  const [postModel] = usePostModelMutation();
  const [postFert] = usePostFertMutation();
  const [postPartsAggregateList] = usePostPartsAggregateListMutation();
  const [postPartsAssemblyList] = usePostPartsAssemblyListMutation();

  // Safe function to get nested property
  const safeGet = (obj: any, path: string, defaultValue: any = null) => {
    return path.split(".").reduce((current, key) => {
      return current && current[key] !== undefined
        ? current[key]
        : defaultValue;
    }, obj);
  };

  // ✅ Enhanced getItemId function to handle all levels properly
  const getEnhancedItemId = (item: any, level: OperationalLevel) => {
    console.log("🔍 Getting item ID for:", {
      level,
      item,
      itemKeys: Object.keys(item || {}),
    });

    if (!item) {
      console.error("❌ Item is null/undefined for level:", level);
      return null;
    }

    switch (level) {
      case "application":
        return item.app_id || item.id;
      case "model":
        return item.model_id || item.id;
      case "fert":
        return item.fert_id || item.id;
      case "aggregate":
        return item.agg_code || item.id;
      case "assembly":
        // ✅ FIXED: Enhanced assembly ID resolution with more options
        const assemblyId =
          item.assembly_id || // Try assembly_id first
          item.structure_id || // Then structure_id
          item.ass_id || // Then ass_id
          item.id; // Finally fallback to id

        console.log("🔍 Assembly ID resolution:", {
          assembly_id: item.assembly_id,
          structure_id: item.structure_id,
          ass_id: item.ass_id,
          id: item.id,
          resolved: assemblyId,
        });
        return assemblyId;
      default:
        return item.id;
    }
  };

  // ✅ Custom copy/cut handlers that store parent context
  const handleCustomCopyOperation = (item: any, level: OperationalLevel) => {
    let enhancedItem = { ...item };

    // For model level, store the parent app_id explicitly
    if (level === "model") {
      const currentAppId = structure.application?.app_id;

      enhancedItem = {
        ...item,
        app_id: item.app_id || currentAppId,
        parent_app_id: currentAppId, // ✅ Store parent app_id explicitly
      };

      console.log("🔄 Enhanced model item for copy:", {
        originalItem: item,
        enhancedItem: enhancedItem,
        currentStructureAppId: currentAppId,
      });
    }

    console.log("🔄 Storing cut item info for copy operation:", {
      level,
      originalItem: item,
      enhancedItem: enhancedItem,
    });

    // Store the enhanced item info in Redux
    dispatch(
      setCutItemInfo({
        level,
        data: enhancedItem,
        operation: "copy",
      })
    );

    // Set the copy operation state
    dispatch(
      setOperationByLevel({
        level,
        operation: "isCopy",
        value: true,
      })
    );
  };

  const handleCustomCutOperation = (item: any, level: OperationalLevel) => {
    let enhancedItem = { ...item };

    // For model level, store the parent app_id explicitly
    if (level === "model") {
      const currentAppId = structure.application?.app_id;

      enhancedItem = {
        ...item,
        app_id: item.app_id || currentAppId,
        parent_app_id: currentAppId, // ✅ Store parent app_id explicitly
      };

      console.log("🔄 Enhanced model item for cut:", {
        originalItem: item,
        enhancedItem: enhancedItem,
        currentStructureAppId: currentAppId,
      });
    }

    console.log("🔄 Storing cut item info for cut operation:", {
      level,
      originalItem: item,
      enhancedItem: enhancedItem,
    });

    // Store the enhanced item info in Redux
    dispatch(
      setCutItemInfo({
        level,
        data: enhancedItem,
        operation: "cut",
      })
    );

    // Set the cut operation state
    dispatch(
      setOperationByLevel({
        level,
        operation: "isCut",
        value: true,
      })
    );
  };

  // Function to get the name field based on level
  const getNameField = (level: OperationalLevel) => {
    switch (level) {
      case "application":
        return "application_type";
      case "model":
        return "model_name";
      case "fert":
        return "fert_no";
      case "aggregate":
        return "aggregate_name";
      case "assembly":
        return "assembly_name";
      default:
        return "name";
    }
  };

  // Function to get target ID based on level and selected item
  const getTargetId = (targetLevel: OperationalLevel, targetItem: any) => {
    if (!targetItem) {
      console.error("❌ Target item is null/undefined");
      return null;
    }

    console.log("🔍 Getting target ID for:", {
      level: targetLevel,
      item: targetItem,
      itemKeys: Object.keys(targetItem),
    });

    switch (targetLevel) {
      case "application":
        return targetItem.app_id || targetItem.id;
      case "model":
        return targetItem.model_id || targetItem.id;
      case "fert":
        return targetItem.fert_id || targetItem.id;
      case "aggregate":
        // ✅ FIXED: For assembly paste operations, use agg_id instead of agg_code
        const aggregateTargetId = targetItem.agg_id || targetItem.id;
        console.log("🔍 Target Aggregate ID resolution:", {
          agg_id: targetItem.agg_id,
          agg_code: targetItem.agg_code, // For debugging
          id: targetItem.id,
          resolved: aggregateTargetId,
        });
        return aggregateTargetId;
      case "assembly":
        // ✅ FIXED: Enhanced assembly target ID resolution
        const targetAssemblyId =
          targetItem.assembly_id ||
          targetItem.structure_id ||
          targetItem.ass_id ||
          targetItem.id;
        console.log("🔍 Target Assembly ID resolution:", {
          assembly_id: targetItem.assembly_id,
          structure_id: targetItem.structure_id,
          ass_id: targetItem.ass_id,
          id: targetItem.id,
          resolved: targetAssemblyId,
        });
        return targetAssemblyId;
      default:
        return targetItem.id;
    }
  };

  // ✅ Enhanced safe function to get source ID with better debugging
  const getSafeSourceId = (cutItemInfo: any) => {
    if (!cutItemInfo || !cutItemInfo.data) {
      console.error("❌ Cut item info is null/undefined");
      return null;
    }

    try {
      console.log("🔍 Getting source ID for:", {
        level: cutItemInfo.level,
        data: cutItemInfo.data,
        itemKeys: Object.keys(cutItemInfo.data),
      });

      // ✅ FIXED: Use the enhanced getItemId function for better assembly ID resolution
      const sourceId = getEnhancedItemId(cutItemInfo.data, cutItemInfo.level);

      console.log("🔍 Source ID result:", {
        level: cutItemInfo.level,
        sourceId: sourceId,
        sourceIdType: typeof sourceId,
      });

      // ✅ FIXED: Additional fallback for assembly level if enhanced function fails
      if (sourceId === null && cutItemInfo.level === "assembly") {
        console.log("🔍 Trying fallback for assembly ID...");
        const fallbackId =
          cutItemInfo.data.assembly_id ||
          cutItemInfo.data.structure_id ||
          cutItemInfo.data.ass_id ||
          cutItemInfo.data.id;
        console.log("🔍 Fallback assembly ID:", fallbackId);
        return fallbackId;
      }

      return sourceId;
    } catch (error) {
      console.error("❌ Error getting source ID:", error);
      console.error("❌ Cut item data:", cutItemInfo.data);
      console.error("❌ Cut item level:", cutItemInfo.level);

      // ✅ FIXED: Final fallback attempt for assembly
      if (cutItemInfo.level === "assembly" && cutItemInfo.data) {
        const finalFallback =
          cutItemInfo.data.assembly_id ||
          cutItemInfo.data.structure_id ||
          cutItemInfo.data.ass_id ||
          cutItemInfo.data.id;
        console.log("🔍 Final fallback assembly ID:", finalFallback);
        return finalFallback;
      }

      return null;
    }
  };

  // ✅ Level-based function to build paste API payload
  const buildPastePayload = (
    sourceLevel: OperationalLevel,
    sourceId: any,
    targetId: any,
    newName: string
  ) => {
    // ✅ FIXED: Include source_id in base payload
    const basePayload = {
      source_id: sourceId, // ✅ Include source_id in base payload
      target_id: targetId,
      new_name: newName,
      data: {
        level: sourceLevel === "aggregate" ? "aggregates" : sourceLevel,
      },
    };

    console.log("🔍 Building paste payload:", {
      sourceLevel,
      sourceId,
      targetId,
      newName,
      basePayload,
    });

    switch (sourceLevel) {
      case "model":
        // Get app_id from the source model's parent_app_id
        const sourceModelAppId =
          safeGet(cutItemInfo, "data.parent_app_id") ||
          safeGet(cutItemInfo, "data.app_id") ||
          safeGet(cutItemInfo, "data.application_id") ||
          safeGet(structure, "application.app_id", 1);

        console.log("🔍 Source model app_id resolution:", {
          parent_app_id: safeGet(cutItemInfo, "data.parent_app_id"),
          direct_app_id: safeGet(cutItemInfo, "data.app_id"),
          resolved_app_id: sourceModelAppId,
        });

        const modelPayload = {
          div_id: safeGet(structure, "division.div_id", 1),
          emission_id: safeGet(structure, "emission.emission_id", 1),
          app_id: sourceModelAppId,
          model_id: safeGet(cutItemInfo, "data.model_id", sourceId),
          ...basePayload, // ✅ Now includes source_id
        };
        console.log("🔍 Model payload:", modelPayload);
        return modelPayload;

      case "fert":
        const fertPayload = {
          div_id: safeGet(structure, "division.div_id", 1),
          emission_id: safeGet(structure, "emission.emission_id", 1),
          app_id: safeGet(structure, "application.app_id", 1),
          ...basePayload, // ✅ Now includes source_id
        };
        console.log("🔍 Fert payload:", fertPayload);
        return fertPayload;

      case "aggregate":
        console.log("🔍 Aggregate payload:", basePayload);
        return basePayload; // ✅ Now includes source_id

      case "assembly":
        console.log("🔍 Assembly payload:", basePayload);
        return basePayload; // ✅ Now includes source_id

      default:
        console.warn(`⚠️ Unknown source level: ${sourceLevel}`);
        console.log("🔍 Default payload:", basePayload);
        return basePayload; // ✅ Now includes source_id
    }
  };

  // Function to refetch data based on target level
  const refetchDataForLevel = async (targetLevel: OperationalLevel) => {
    try {
      console.log(`🔄 Refetching data for level: ${targetLevel}`);

      switch (targetLevel) {
        case "application":
          if (
            safeGet(structure, "division.div_id") &&
            safeGet(structure, "emission.emission_id")
          ) {
            await postApplication({
              div_id: structure.division.div_id,
              emission_id: structure.emission.emission_id,
            }).unwrap();
          }
          break;

        case "model":
          if (
            safeGet(structure, "division.div_id") &&
            safeGet(structure, "emission.emission_id") &&
            safeGet(structure, "application.app_id")
          ) {
            await postModel({
              div_id: structure.division.div_id,
              emission_id: structure.emission.emission_id,
              app_id: structure.application.app_id,
            }).unwrap();
          }
          break;

        case "fert":
          if (
            safeGet(structure, "division.div_id") &&
            safeGet(structure, "emission.emission_id") &&
            safeGet(structure, "application.app_id") &&
            safeGet(structure, "model.model_id")
          ) {
            await postFert({
              div_id: structure.division.div_id,
              emission_id: structure.emission.emission_id,
              app_id: structure.application.app_id,
              model_id: structure.model.model_id,
            }).unwrap();
          }
          break;

        case "aggregate":
          if (safeGet(structure, "fert.fert_no")) {
            await postPartsAggregateList({
              fert_no: String(structure.model.model_id),
            }).unwrap();
          }
          break;

        case "assembly":
          if (
            safeGet(structure, "fert.fert_no") &&
            safeGet(structure, "aggregate.agg_code")
          ) {
            await postPartsAssemblyList({
              fert_no: String(structure.model.model_id),
              agg_code: String(structure.model.agg_code),
            }).unwrap();
          }
          break;
      }
    } catch (error) {
      console.error(`❌ Error refetching ${targetLevel} data:`, error);
      throw error;
    }
  };

  // ✅ Enhanced paste operation with detailed debugging
  const handlePasteSubmit = async () => {
    try {
      if (!newItemName.trim()) {
        toast.error("Name is required");
        return;
      }

      if (!cutItemInfo) {
        toast.error("No cut/copy item information found");
        return;
      }

      if (!selectedItem) {
        toast.error("No target item selected");
        return;
      }

      console.log("🔍 Paste operation debug info:", {
        cutItemInfo: cutItemInfo,
        selectedItem: selectedItem,
        level: level,
        newItemName: newItemName,
      });

      const sourceId = getSafeSourceId(cutItemInfo);
      console.log("🔍 Source ID retrieved:", sourceId);

      if (sourceId === null) {
        toast.error("Failed to get source item ID");
        return;
      }

      const targetId = getTargetId(level, selectedItem);
      console.log("🔍 Target ID retrieved:", targetId);

      if (targetId === null) {
        toast.error("Failed to get target item ID");
        return;
      }

      const payload = buildPastePayload(
        cutItemInfo.level,
        sourceId,
        targetId,
        newItemName
      );

      console.log("🚀 Final Paste payload:", JSON.stringify(payload, null, 2));

      const result = await postPartsCopyAndPaste(payload).unwrap();

      console.log("✅ Paste operation successful:", result);
      toast.success("Item pasted successfully!");

      setIsPasteModalOpen(false);
      setNewItemName("");
      resetAllOperationsToDefault();

      try {
        await refetchDataForLevel(level);
      } catch (refetchError) {
        console.error("❌ Error during data refetch:", refetchError);
      }

      window.dispatchEvent(
        new CustomEvent("pasteOperationComplete", {
          detail: {
            sourceLevel: cutItemInfo.level,
            targetLevel: level,
            result,
            newName: newItemName,
            payload,
          },
        })
      );
    } catch (error: any) {
      console.error("❌ Paste operation failed:", error);
      toast.error(error?.data?.message || "Paste operation failed");
    }
  };

  // Set default name when modal opens
  useEffect(() => {
    if (isPasteModalOpen && cutItemInfo?.data) {
      const nameField = getNameField(cutItemInfo.level);
      const originalName = safeGet(cutItemInfo.data, nameField, "");
      setNewItemName(`Copy of ${originalName}`);
    }
  }, [isPasteModalOpen, cutItemInfo]);

  //Enhanced cross-level logic with proper guards to prevent infinite loops
  useEffect(() => {
    // Find all child levels that have this level as parent
    const childLevels = Object.keys(levelHierarchy).filter(
      (childLevel) => levelHierarchy[childLevel as OperationalLevel] === level
    ) as OperationalLevel[];

    // Check if any child level has cut enabled
    const hasChildCut = childLevels.some(
      (childLevel) => operationsByLevel[childLevel]?.isCut === true
    );

    // Check if any child level has copy enabled
    const hasChildCopy = childLevels.some(
      (childLevel) => operationsByLevel[childLevel]?.isCopy === true
    );

    const currentEnabledOps =
      enabledOperationsByLevel[level] || enabledOperations;

    // Create the new enabled operations array first
    let newEnabledOps: (keyof OperationFlags)[] = [];

    if (hasChildCut) {
      const otherOps = currentEnabledOps.filter(
        (op: any) => !["isCut", "isCopy", "isPaste", "isMove"].includes(op)
      );

      newEnabledOps = [...otherOps, "isMove"];
    } else if (hasChildCopy) {
      const otherOps = currentEnabledOps.filter(
        (op: any) => !["isCut", "isCopy", "isPaste", "isMove"].includes(op)
      );

      newEnabledOps = [...otherOps, "isPaste"];
    } else {
      newEnabledOps = levelDefaultEnabledOps[level] || enabledOperations;
    }

    if (!arraysEqual(currentEnabledOps, newEnabledOps)) {
      console.log(`🔄 Updating ${level} enabled operations:`, {
        from: currentEnabledOps,
        to: newEnabledOps,
      });

      dispatch(
        setEnableDisableOptions({
          level,
          baseEnabled: newEnabledOps,
        })
      );
    }
  }, [operationsByLevel, level, dispatch, enabledOperations, structure]);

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
    const activeCutCopyOps = allLevelOps.filter(
      ({ operation, value }) =>
        value === true && (operation === "isCut" || operation === "isCopy")
    );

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

    for (const { level: opLevel } of activeCutCopyOps) {
      const allowedParentLevel = levelHierarchy[opLevel];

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
    <>
      <ContextMenu>
        <ContextMenuTrigger asChild>{wrappedChild}</ContextMenuTrigger>

        {!shouldBlockMenu && (
          <ContextMenuContent className="p-2">
            {allowedOperations.map((op) => {
              const currentEnabledOps =
                enabledOperationsByLevel[level] || enabledOperations;
              const isEnabled = currentEnabledOps.includes(op);
              const isActive = !!currentOps?.[op];

              const handleClick = async () => {
                if (op === "isMove") {
                  const result = await handleMoveOperation(selectedItem, level);
                  if (!result.success) {
                    console.error("Move failed:", result.error);
                  }
                  return;
                }

                if (op === "isPaste") {
                  console.log("paste clicked - opening modal");
                  setIsPasteModalOpen(true);
                  return;
                }

                if (op === "isCut") {
                  if (isEnabled && !isActive) {
                    handleCustomCutOperation(selectedItem, level);
                    toast.success(
                      `${level.charAt(0).toUpperCase() + level.slice(1)} cut!`
                    );
                  }
                  return;
                }

                if (op === "isCopy") {
                  if (isEnabled && !isActive) {
                    handleCustomCopyOperation(selectedItem, level);
                    toast.success(
                      `${
                        level.charAt(0).toUpperCase() + level.slice(1)
                      } copied!`
                    );
                  }
                  return;
                }
                if (op === "isBulkDownload") {
                  if (isEnabled && !isActive) {
                    await handleBulkDownload();
                  }
                  return;
                }

                // Default behavior for other operations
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
                  onClick={isEnabled ? handleClick : undefined}
                  disabled={!isEnabled}
                >
                  {operationIcons[op]}
                  <span className="text-icon">{operationLabels[op]}</span>
                </ContextMenuItem>
              );
            })}
          </ContextMenuContent>
        )}
      </ContextMenu>

      {/* Inline Paste Modal */}
      <Dialog open={isPasteModalOpen} onOpenChange={setIsPasteModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>
              Paste {cutItemInfo?.level || "Item"} to {level}
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                className="col-span-3"
                placeholder="Enter new name..."
                autoFocus
                disabled={isPasteLoading}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !isPasteLoading) {
                    handlePasteSubmit();
                  }
                  if (e.key === "Escape") {
                    setIsPasteModalOpen(false);
                  }
                }}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsPasteModalOpen(false)}
              disabled={isPasteLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              onClick={handlePasteSubmit}
              disabled={!newItemName.trim() || isPasteLoading}
            >
              {isPasteLoading ? "Pasting..." : "Paste"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Menu;
