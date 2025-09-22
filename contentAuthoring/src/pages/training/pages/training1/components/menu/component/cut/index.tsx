import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import {
  setOperationByLevel,
  setEnableDisableOptions,
  setCutItemInfo,
  clearCutItemInfo,
} from "@/redux/slice/state/parts/partsSlice";
import {
  OperationFlags,
  OperationalLevel,
} from "@/redux/slice/state/parts/types";
import { usePostPartsCutAndMoveMutation } from "@/redux/slice/api/parts/partsApiSlice";
import {
  useGetDivisionQuery,
  usePostEmissionMutation,
  usePostApplicationMutation,
  usePostModelMutation,
  usePostFertMutation,
} from "@/redux/slice/api/global/globalApiSlice";
import {
  usePostPartsAggregateListMutation,
  usePostPartsAssemblyListMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import toast from "react-hot-toast";

// Map OperationalLevel to StructureLevel for refetch logic
type StructureLevel =
  | "division"
  | "emission"
  | "application"
  | "model"
  | "fert"
  | "aggregate"
  | "assembly";

const operationalToStructureLevel: Record<OperationalLevel, StructureLevel> = {
  application: "application",
  model: "model",
  fert: "fert",
  aggregate: "aggregate",
  assembly: "assembly",
};

// CORRECTED: Define default enabled operations for each level
const levelDefaultEnabledOps: Record<
  OperationalLevel,
  (keyof OperationFlags)[]
> = {
  // APPLICATION: Only Create Structure - NO cut/copy operations!
  application: ["isCreateStructure"],

  // MODEL: Full operations including cut/copy
  model: [
    "isEditable",
    "isBulkUpload",
    "isBulkDownload",
    "isCreateStructure",
    "isCut",
    "isCopy",
  ],

  // FERT: Full operations including cut/copy
  fert: [
    "isEditable",
    "isBulkUpload",
    "isBulkDownload",
    "isCreateStructure",
    "isCut",
    "isCopy",
  ],

  // AGGREGATE: Full operations including cut/copy
  aggregate: [
    "isEditable",
    "isSortable",
    "isBulkUpload",
    "isBulkDownload",
    "isCreateStructure",
    "isCut",
    "isCopy",
  ],

  // ASSEMBLY: No cut/copy since it's the lowest level
  assembly: [
    "isEditable",
    "isSortable",
    "isBulkUpload",
    "isBulkDownload",
    "isCut",
    "isCopy",
    "isHotSpotAudit",
  ],
};

// Helper function that doesn't mutate input arrays
const arraysEqual = (a: any[], b: any[]) => {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((val, index) => val === sortedB[index]);
};

export const useCutMoveOperations = () => {
  const dispatch = useDispatch();
  const {
    operationsByLevel,
    enabledOperationsByLevel,
    cutItemInfo,
    structure,
  } = useSelector((state: RootState) => state.parts);

  const [postPartsCutAndMove] = usePostPartsCutAndMoveMutation();

  // Refetch hooks - same as in CreateStructure
  const { refetch: refetchDivisions } = useGetDivisionQuery();
  const [postEmission] = usePostEmissionMutation();
  const [postApplication] = usePostApplicationMutation();
  const [postModel] = usePostModelMutation();
  const [postFert] = usePostFertMutation();
  const [postPartsAggregateList] = usePostPartsAggregateListMutation();
  const [postPartsAssemblyList] = usePostPartsAssemblyListMutation(); // ✅ ADD: Assembly refetch mutation

  // Auto refetch function - same logic as CreateStructure
  const autoRefetch = async (level: StructureLevel) => {
    try {
      const div_id = structure.division?.div_id;
      const emission_id = structure.emission?.emission_id;
      const app_id = structure.application?.app_id;
      const model_id = structure.model?.model_id;
      const fert_no = structure.fert?.fert_no;
      const agg_code = structure.aggregate?.agg_code; // ✅ ADD: For assembly refetch

      switch (level) {
        case "division":
          await refetchDivisions();
          break;
        case "emission":
          if (div_id) {
            await postEmission({ div_id }).unwrap();
          } else {
            console.warn("Missing div_id for emission refetch");
          }
          break;
        case "application":
          if (div_id && emission_id) {
            await postApplication({ div_id, emission_id }).unwrap();
          } else {
            console.warn(
              "Missing div_id or emission_id for application refetch"
            );
          }
          break;
        case "model":
          if (div_id && emission_id && app_id) {
            await postModel({ div_id, emission_id, app_id }).unwrap();
          } else {
            console.warn("Missing required IDs for model refetch");
          }
          break;
        case "fert":
          if (div_id && emission_id && app_id && model_id) {
            await postFert({ div_id, emission_id, app_id, model_id }).unwrap();
          } else {
            console.warn("Missing required IDs for fert refetch");
          }
          break;
        case "aggregate":
          if (fert_no) {
            // ✅ FIXED: Only need fert_no for aggregate refetch
            await postPartsAggregateList({
              fert_no: String(fert_no),
            }).unwrap();
          } else {
            console.warn("Missing fert_no for aggregate refetch");
          }
          break;
        case "assembly":
          // ✅ FIXED: Add proper assembly refetch logic
          if (fert_no && agg_code) {
            await postPartsAssemblyList({
              fert_no: String(fert_no),
              agg_code: String(agg_code),
            }).unwrap();
            console.log("✅ Assembly data refetched successfully");
          } else {
            console.warn("Missing fert_no or agg_code for assembly refetch");
          }
          break;
        default:
          console.warn(`Unknown level for refetch: ${level}`);
      }
    } catch (error) {
      console.error(`❌ Error refetching data for level ${level}:`, error);
      throw error;
    }
  };

  // ✅ FIXED: Enhanced getItemId function to match Menu component
  const getItemId = (item: any, itemLevel: OperationalLevel) => {
    console.log("🔍 Getting item ID for:", {
      level: itemLevel,
      item,
      itemKeys: Object.keys(item || {}),
    });

    if (!item) {
      console.error("❌ Item is null/undefined for level:", itemLevel);
      return null;
    }

    switch (itemLevel) {
      case "application":
        return item.app_id || item.id;
      case "model":
        return item.model_id || item.id;
      case "fert":
        return item.fert_id || item.id;
      case "aggregate":
        return item.agg_code || item.id; // ✅ Keep agg_code for source operations
      case "assembly":
        // ✅ FIXED: Enhanced assembly ID resolution with proper priority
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

  // Function to reset all operations to default state
  const resetAllOperationsToDefault = () => {
    const allLevels: OperationalLevel[] = [
      "application",
      "model",
      "fert",
      "aggregate",
      "assembly",
    ];

    allLevels.forEach((resetLevel) => {
      // Reset cut operation
      if (operationsByLevel[resetLevel]?.isCut) {
        dispatch(
          setOperationByLevel({
            level: resetLevel,
            operation: "isCut",
            value: false,
          })
        );
      }

      // Reset copy operation
      if (operationsByLevel[resetLevel]?.isCopy) {
        dispatch(
          setOperationByLevel({
            level: resetLevel,
            operation: "isCopy",
            value: false,
          })
        );
      }

      // Reset move operation
      if (operationsByLevel[resetLevel]?.isMove) {
        dispatch(
          setOperationByLevel({
            level: resetLevel,
            operation: "isMove",
            value: false,
          })
        );
      }

      // Reset paste operation
      if (operationsByLevel[resetLevel]?.isPaste) {
        dispatch(
          setOperationByLevel({
            level: resetLevel,
            operation: "isPaste",
            value: false,
          })
        );
      }

      // Reset enabled operations to each level's original default state
      const levelDefaultOps = levelDefaultEnabledOps[resetLevel];
      const currentEnabledOps = enabledOperationsByLevel[resetLevel];

      if (
        currentEnabledOps &&
        !arraysEqual(currentEnabledOps, levelDefaultOps)
      ) {
        dispatch(
          setEnableDisableOptions({
            level: resetLevel,
            baseEnabled: levelDefaultOps,
          })
        );
      }
    });

    // Clear cut item info when resetting
    dispatch(clearCutItemInfo());
  };

  // ✅ FIXED: Enhanced getTargetId function for move operations
  const getTargetId = (targetLevel: OperationalLevel, targetItem: any) => {
    if (!targetItem) {
      console.error("❌ Target item is null/undefined");
      return null;
    }

    console.log("🔍 Getting target ID for move operation:", {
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
        // ✅ FIXED: For move operations, use agg_id as target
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

  // Function to handle the move API call with refetch and event dispatching
  const handleMoveOperation = async (
    selectedItem: any,
    level: OperationalLevel
  ) => {
    try {
      if (!cutItemInfo) {
        console.error("No cut item information found");
        return { success: false, error: "No cut item information found" };
      }

      if (!selectedItem) {
        console.error("No target item selected");
        return { success: false, error: "No target item selected" };
      }

      const sourceId = getItemId(cutItemInfo.data, cutItemInfo.level);
      const targetId = getTargetId(level, selectedItem); // ✅ FIXED: Use enhanced getTargetId

      if (!sourceId || !targetId) {
        console.error("Missing source or target ID for move operation");
        return {
          success: false,
          error: "Missing source or target ID for move operation",
        };
      }

      const movePayload = {
        source_id: sourceId,
        target_id: targetId,
        data: {
          level: cutItemInfo.level,
        },
      };

      console.log("🚀 Executing move operation:", movePayload);

      const result = await postPartsCutAndMove(movePayload).unwrap();
      toast.success("Moved Successfully!");
      console.log("✅ Move operation successful:", result);

      // Get source and target structure levels for refetch
      const sourceLevelKey = cutItemInfo.level as OperationalLevel;
      const sourceStructureLevel = operationalToStructureLevel[sourceLevelKey];
      const targetStructureLevel = operationalToStructureLevel[level];

      // Refetch data for both source and target levels
      const refetchPromises = [];

      if (sourceLevelKey && sourceStructureLevel) {
        console.log(
          `🔄 Scheduling refetch for source level: ${sourceStructureLevel}`
        );
        refetchPromises.push(autoRefetch(sourceStructureLevel));
      }

      if (targetStructureLevel) {
        console.log(
          `🔄 Scheduling refetch for target level: ${targetStructureLevel}`
        );
        refetchPromises.push(autoRefetch(targetStructureLevel));
      }

      // Execute all refetch operations
      await Promise.all(refetchPromises);

      // Dispatch custom event to notify components about the successful move
      window.dispatchEvent(
        new CustomEvent("moveOperationComplete", {
          detail: {
            sourceLevel: sourceLevelKey,
            targetLevel: level,
            result,
            sourceStructureLevel,
            targetStructureLevel,
          },
        })
      );

      console.log("📢 Move operation event dispatched");

      // Clear cut item info and reset all operations after successful move
      dispatch(clearCutItemInfo());
      resetAllOperationsToDefault();

      return { success: true, data: result };
    } catch (error) {
      console.error("❌ Move operation failed:", error);
      return { success: false, error };
    }
  };

  // ✅ FIXED: Enhanced cut operation with parent context (like Menu component)
  const handleCutOperation = (selectedItem: any, level: OperationalLevel) => {
    let enhancedItem = { ...selectedItem };

    // For model level, store the parent app_id explicitly
    if (level === "model") {
      const currentAppId = structure.application?.app_id;

      enhancedItem = {
        ...selectedItem,
        app_id: selectedItem.app_id || currentAppId,
        parent_app_id: currentAppId, // ✅ Store parent app_id explicitly
      };

      console.log("🔄 Enhanced model item for cut:", {
        originalItem: selectedItem,
        enhancedItem: enhancedItem,
        currentStructureAppId: currentAppId,
      });
    }

    // Store the cut item information with enhanced data
    if (enhancedItem) {
      dispatch(
        setCutItemInfo({
          id: getItemId(enhancedItem, level),
          level: level,
          data: enhancedItem,
          operation: "cut", // ✅ ADD: Specify operation type
        })
      );
      console.log("✂️ Cut operation initiated for:", enhancedItem);
    }

    // First disable copy at current level if it's active
    if (operationsByLevel[level]?.isCopy) {
      dispatch(
        setOperationByLevel({
          level,
          operation: "isCopy",
          value: false,
        })
      );
    }

    // Then enable cut
    dispatch(
      setOperationByLevel({
        level,
        operation: "isCut",
        value: true,
      })
    );
  };

  // ✅ FIXED: Enhanced copy operation with parent context (like Menu component)
  const handleCopyOperation = (selectedItem: any, level: OperationalLevel) => {
    let enhancedItem = { ...selectedItem };

    // For model level, store the parent app_id explicitly
    if (level === "model") {
      const currentAppId = structure.application?.app_id;

      enhancedItem = {
        ...selectedItem,
        app_id: selectedItem.app_id || currentAppId,
        parent_app_id: currentAppId, // ✅ Store parent app_id explicitly
      };

      console.log("🔄 Enhanced model item for copy:", {
        originalItem: selectedItem,
        enhancedItem: enhancedItem,
        currentStructureAppId: currentAppId,
      });
    }

    // Store the copy item information with enhanced data
    if (enhancedItem) {
      dispatch(
        setCutItemInfo({
          id: getItemId(enhancedItem, level),
          level: level,
          data: enhancedItem,
          operation: "copy", // ✅ ADD: Specify operation type
        })
      );
      console.log("📋 Copy operation initiated for:", enhancedItem);
    }

    // First disable cut at current level if it's active
    if (operationsByLevel[level]?.isCut) {
      dispatch(
        setOperationByLevel({
          level,
          operation: "isCut",
          value: false,
        })
      );
    }

    // Then enable copy
    dispatch(
      setOperationByLevel({
        level,
        operation: "isCopy",
        value: true,
      })
    );
  };

  return {
    // State
    operationsByLevel,
    enabledOperationsByLevel,
    cutItemInfo,

    // Actions
    handleMoveOperation,
    handleCutOperation,
    handleCopyOperation,
    resetAllOperationsToDefault,

    // Utilities
    getItemId,
    getTargetId, // ✅ ADD: Expose enhanced getTargetId function
    autoRefetch, // Expose this in case you need it elsewhere
  };
};
