import { useEffect, useState } from "react";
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
import toast from "react-hot-toast";

import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import { OperationalLevel } from "@/redux/slice/state/training/types";
import {
  usePostPartsCopyAndPasteMutation,
  usePostPartsAssemblyListMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import {
  usePostApplicationMutation,
  usePostModelMutation,
} from "@/redux/slice/api/global/globalApiSlice";

interface PasteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedItem: any;
  level: OperationalLevel;
  cutItemInfo: any;
  getItemId: (item: any, level: OperationalLevel) => any;
  resetAllOperationsToDefault: () => void;
}

const PasteModal = ({
  isOpen,
  onClose,
  selectedItem,
  level,
  cutItemInfo,
  getItemId,
  resetAllOperationsToDefault,
}: PasteModalProps) => {
  const { structure } = useSelector((state: RootState) => state.training);
  const [postPartsCopyAndPaste, { isLoading: isPasteLoading }] =
    usePostPartsCopyAndPasteMutation();

  // ADD: Refetch mutations for all levels
  const [postApplication] = usePostApplicationMutation();
  const [postModel] = usePostModelMutation();

  const [postPartsAssemblyList] = usePostPartsAssemblyListMutation();

  const [newItemName, setNewItemName] = useState("");

  // Safe function to get nested property
  const safeGet = (obj: any, path: string, defaultValue: any = null) => {
    return path.split(".").reduce((current, key) => {
      return current && current[key] !== undefined
        ? current[key]
        : defaultValue;
    }, obj);
  };

  // ADD: Function to refetch data based on target level
  const refetchDataForLevel = async (targetLevel: OperationalLevel) => {
    try {
      switch (targetLevel) {
        case "application":
          // Refetch application data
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
          // Refetch model data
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
          // Refetch assembly data
          if (
            safeGet(structure, "fert.fert_no") &&
            safeGet(structure, "aggregate.agg_code")
          ) {
            await postPartsAssemblyList({
              fert_no: String(structure.model.model_id),
              agg_code: String(structure.model.model_id),
            }).unwrap();
            console.log("✅ Assembly data refetched successfully");
          }
          break;

        default:
          console.warn(`⚠️ Unknown level for refetch: ${targetLevel}`);
      }
    } catch (error) {
      console.error(`❌ Error refetching ${targetLevel} data:`, error);
      throw error;
    }
  };

  // Function to get the name field based on level
  const getNameField = (level: OperationalLevel) => {
    switch (level) {
      case "application":
        return "application_type";
      case "model":
        return "model_name";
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

    switch (targetLevel) {
      case "application":
        return targetItem.app_id || targetItem.id;
      case "model":
        return targetItem.model_id || targetItem.id;

      default:
        return targetItem.id;
    }
  };

  // Safe function to get source ID
  const getSafeSourceId = (cutItemInfo: any) => {
    if (!cutItemInfo || !cutItemInfo.data) {
      console.error("❌ Cut item info is null/undefined");
      return null;
    }

    try {
      return getItemId(cutItemInfo.data, cutItemInfo.level);
    } catch (error) {
      console.error("❌ Error getting source ID:", error);
      return null;
    }
  };

  // UPDATED: Level-based function to build paste API payload
  const buildPastePayload = (
    sourceLevel: OperationalLevel,
    sourceId: any,
    targetId: any,
    newName: string
  ) => {
    // Base payload structure
    const basePayload = {
      source_id: sourceId,
      target_id: targetId,
      new_name: newName,
      data: {
        level: sourceLevel === "model" ? "model" : sourceLevel,
      },
    };

    // Add additional fields based on source level
    switch (sourceLevel) {
      case "model":
        //Get app_id from the source model's parent_app_id or app_id
        const sourceModelAppId =
          safeGet(cutItemInfo, "data.parent_app_id") || // First try parent_app_id (added by Menu component)
          safeGet(cutItemInfo, "data.app_id") || // Then try direct app_id
          safeGet(cutItemInfo, "data.application_id") || // Alternative field name
          safeGet(structure, "application.app_id", 1); // Final fallback

        return {
          div_id: safeGet(structure, "division.div_id", 1),
          emission_id: safeGet(structure, "emission.emission_id", 1),
          app_id: sourceModelAppId, // ✅ Use source model's parent app_id
          model_id: safeGet(cutItemInfo, "data.model_id", sourceId),
          ...basePayload,
        };

      default:
        console.warn(`⚠️ Unknown source level: ${sourceLevel}`);
        return basePayload;
    }
  };

  // Function to handle paste modal submission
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

      // Get source ID from cut item with safety check
      const sourceId = getSafeSourceId(cutItemInfo);
      if (sourceId === null) {
        toast.error("Failed to get source item ID");
        return;
      }

      // Get target ID from selected item (parent level) with safety check
      const targetId = getTargetId(level, selectedItem);
      if (targetId === null) {
        toast.error("Failed to get target item ID");
        return;
      }

      // Build API payload based on level
      const payload = buildPastePayload(
        cutItemInfo.level,
        sourceId,
        targetId,
        newItemName
      );

      // Make API call
      const result = await postPartsCopyAndPaste(payload).unwrap();

      toast.success("Item pasted successfully!");

      // Close modal and reset form
      handleClose();

      // ADD: Refetch data for the target level after successful paste
      try {
        await refetchDataForLevel(level);
        console.log(`Data re-fetched for target level: ${level}`);
      } catch (refetchError) {
        console.error("Error during data refetch:", refetchError);
        // Don't show error toast for refetch failures, as the paste was successful
      }

      // Dispatch custom event to notify components about the successful paste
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
      toast.error(error?.data?.message || "Paste operation failed");
    }
  };

  // UPDATED: Function to handle modal close - Always reset operations to default
  const handleClose = () => {
    setNewItemName("");
    onClose();

    // ALWAYS reset operations when modal is closed (success, cancel, or escape)
    resetAllOperationsToDefault();
  };

  // UPDATED: Handle dialog onOpenChange to reset operations when closed via overlay or escape
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      // Modal is being closed
      handleClose();
    }
  };

  // Set default name when modal opens
  useEffect(() => {
    if (isOpen && cutItemInfo?.data) {
      const nameField = getNameField(cutItemInfo.level);
      const originalName = safeGet(cutItemInfo.data, nameField, "");
      setNewItemName(`Copy of ${originalName}`);
    }
  }, [isOpen, cutItemInfo]);

  // Early return if essential data is missing
  if (isOpen && (!cutItemInfo || !selectedItem)) {
    return (
      <Dialog open={isOpen} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Error</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <p className="text-red-600">
              Missing required information for paste operation.
            </p>
          </div>
          <DialogFooter>
            <Button onClick={handleClose}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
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
                  handleClose();
                }
              }}
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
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
  );
};

export default PasteModal;
