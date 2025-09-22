// import { useEffect, useRef, useState } from "react";

// //UI Components
// import { Button } from "@/components/ui/button";

// //Redux
// import {
//   setOperationByLevel,
//   setStructure,
//   setSelectedItem,
// } from "@/redux/slice/state/parts/partsSlice";
// import { useDispatch, useSelector } from "react-redux";
// import { usePostPartsEditMutation } from "@/redux/slice/api/parts/partsApiSlice";
// import { RootState } from "@/redux/store/store";
// import toast from "react-hot-toast";

// // Import the types from your Redux slice
// import type {
//   OperationalLevel,
//   StructureLevel,
// } from "@/redux/slice/state/parts/types";

// // ID mapping for all structure levels
// const idKeyMap: Record<StructureLevel, string> = {
//   division: "div_id",
//   emission: "emission_id",
//   application: "app_id",
//   model: "model_id",
//   fert: "fert_id",
//   aggregate: "agg_id",
//   assembly: "assembly_id",
// };

// // Name key mapping for updating local state
// const nameKeyMap: Record<StructureLevel, string> = {
//   division: "div_name",
//   emission: "emission_type",
//   application: "application_type",
//   model: "model_name",
//   fert: "fert_no",
//   aggregate: "aggregate_name",
//   assembly: "assembly_name",
// };

// const Edit = ({ item, labelKey, iconBefore, isSelected, onSuccess }: any) => {
//   const dispatch = useDispatch();
//   const { selectedLevel, selectedItem, structure } = useSelector(
//     (state: RootState) => state.parts
//   );

//   const [editedName, setEditedName] = useState("");
//   const [postPartsEdit] = usePostPartsEditMutation();
//   const inputRef = useRef<HTMLInputElement | null>(null);

//   useEffect(() => {
//     if (isSelected && item[labelKey]) {
//       setEditedName(item[labelKey]);
//       inputRef.current?.focus();
//     }
//   }, [isSelected, item, labelKey]);

//   // Check if the current level is operational (has operations)
//   const isOperationalLevel = (
//     level: StructureLevel
//   ): level is OperationalLevel => {
//     return ["application", "model", "fert", "aggregate", "assembly"].includes(
//       level
//     );
//   };

//   // Function to force localStorage update with verification
//   const forceLocalStorageUpdate = (
//     level: StructureLevel,
//     updatedStructure: any,
//     updatedSelectedItem: any
//   ) => {
//     const structureKey = `${level}Structure`;
//     const selectedItemKey = `selected${
//       level.charAt(0).toUpperCase() + level.slice(1)
//     }Item`;

//     try {
//       // Set localStorage multiple times to ensure it sticks
//       localStorage.setItem(structureKey, JSON.stringify(updatedStructure));
//       localStorage.setItem(
//         selectedItemKey,
//         JSON.stringify(updatedSelectedItem)
//       );

//       // Verify the data was actually saved
//       const verifyStructure = localStorage.getItem(structureKey);
//       const verifySelectedItem = localStorage.getItem(selectedItemKey);

//       if (verifyStructure && verifySelectedItem) {
//         console.log(
//           `✅ LocalStorage successfully updated and verified for ${level}:`,
//           {
//             structureKey,
//             selectedItemKey,
//             structure: JSON.parse(verifyStructure),
//             selectedItem: JSON.parse(verifySelectedItem),
//           }
//         );
//         return true;
//       } else {
//         console.error(`❌ LocalStorage verification failed for ${level}`);
//         return false;
//       }
//     } catch (error) {
//       console.error(`❌ Error updating localStorage for ${level}:`, error);
//       return false;
//     }
//   };

//   const handleEdit = async () => {
//     const currentLevel = selectedLevel;
//     const idKey = idKeyMap[currentLevel];
//     const nameKey = nameKeyMap[currentLevel];
//     const sourceId = selectedItem?.[idKey];

//     if (!sourceId) {
//       toast.error(`No ${currentLevel} ID found`);
//       return;
//     }

//     const data = {
//       source_id: sourceId,
//       new_name: editedName,
//       data: {
//         level: selectedLevel,
//       },
//     };

//     try {
//       console.log(
//         `🚀 Starting edit for ${currentLevel} with name: ${editedName}`
//       );

//       const response = await postPartsEdit(data).unwrap();
//       console.log("✅ Edit API successful:", response);

//       toast.success(
//         response.message || response.data?.message || "Updated successfully"
//       );

//       // Create updated objects
//       const updatedStructureItem = {
//         ...structure[currentLevel],
//         [nameKey]: editedName,
//       };

//       const updatedStructure = {
//         ...structure,
//         [currentLevel]: updatedStructureItem,
//       };

//       const updatedSelectedItem = {
//         ...selectedItem,
//         [nameKey]: editedName,
//       };

//       console.log("📝 Updating Redux state...");
//       // Update Redux state first
//       dispatch(setStructure(updatedStructure));
//       dispatch(setSelectedItem(updatedSelectedItem));

//       console.log("💾 Updating localStorage...");
//       // Force localStorage update immediately
//       const localStorageSuccess = forceLocalStorageUpdate(
//         currentLevel,
//         updatedStructure,
//         updatedSelectedItem
//       );

//       if (!localStorageSuccess) {
//         // Retry localStorage update after a small delay
//         setTimeout(() => {
//           console.log("🔄 Retrying localStorage update...");
//           forceLocalStorageUpdate(
//             currentLevel,
//             updatedStructure,
//             updatedSelectedItem
//           );
//         }, 100);
//       }

//       // Call parent component success callback
//       if (onSuccess) {
//         try {
//           console.log("📞 Calling parent onSuccess callback...");
//           await onSuccess(updatedSelectedItem);
//           console.log("✅ Parent onSuccess callback completed");
//         } catch (error) {
//           console.error("❌ Parent onSuccess callback error:", error);
//         }
//       }

//       // Turn off edit mode
//       if (isOperationalLevel(selectedLevel)) {
//         dispatch(
//           setOperationByLevel({
//             level: selectedLevel,
//             operation: "isEditable",
//             value: false,
//           })
//         );
//       }

//       // Final verification after all operations
//       setTimeout(() => {
//         const structureKey = `${currentLevel}Structure`;
//         const selectedItemKey = `selected${
//           currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1)
//         }Item`;

//         const finalStructure = localStorage.getItem(structureKey);
//         const finalSelectedItem = localStorage.getItem(selectedItemKey);

//         console.log("🔍 Final localStorage verification:", {
//           level: currentLevel,
//           structureExists: !!finalStructure,
//           selectedItemExists: !!finalSelectedItem,
//           structureData: finalStructure ? JSON.parse(finalStructure) : null,
//           selectedItemData: finalSelectedItem
//             ? JSON.parse(finalSelectedItem)
//             : null,
//         });
//       }, 200);
//     } catch (error) {
//       console.error("❌ Edit operation failed:", error);
//       toast.error("Failed to update");
//     }
//   };

//   return (
//     <div className="flex items-center gap-2">
//       {iconBefore}
//       {isSelected ? (
//         <>
//           <input
//             ref={inputRef}
//             className="border px-2 py-1 text-sm rounded bg-white"
//             value={editedName}
//             onChange={(e) => setEditedName(e.target.value)}
//           />
//           <Button
//             size="sm"
//             variant="link"
//             className="text-xs px-2 h-7"
//             onClick={handleEdit}
//           >
//             Save
//           </Button>
//         </>
//       ) : (
//         <span>{item[labelKey]}</span>
//       )}
//     </div>
//   );
// };

// export default Edit;

import { useEffect, useRef, useState } from "react";

//UI Components
import { Button } from "@/components/ui/button";

//Redux
import {
  setOperationByLevel,
  setStructure,
  setSelectedItem,
} from "@/redux/slice/state/parts/partsSlice";
import { useDispatch, useSelector } from "react-redux";
import { usePostPartsEditMutation } from "@/redux/slice/api/parts/partsApiSlice";
import { RootState } from "@/redux/store/store";
import toast from "react-hot-toast";

// Import the types from your Redux slice
import type {
  OperationalLevel,
  StructureLevel,
} from "@/redux/slice/state/parts/types";

// ID mapping for all structure levels
const idKeyMap: Record<StructureLevel, string> = {
  division: "div_id",
  emission: "emission_id",
  application: "app_id",
  model: "model_id",
  fert: "fert_id",
  aggregate: "agg_id",
  assembly: "assembly_id",
};

// Name key mapping for updating local state
const nameKeyMap: Record<StructureLevel, string> = {
  division: "div_name",
  emission: "emission_type",
  application: "application_type",
  model: "model_name",
  fert: "fert_no",
  aggregate: "aggregate_name",
  assembly: "assembly_name",
};

const Edit = ({ item, labelKey, iconBefore, isSelected, onSuccess }: any) => {
  const dispatch = useDispatch();
  const { selectedLevel, selectedItem, structure } = useSelector(
    (state: RootState) => state.parts
  );

  const [editedName, setEditedName] = useState("");
  const [originalName, setOriginalName] = useState(""); // Store original value
  const [postPartsEdit] = usePostPartsEditMutation();
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isSelected && item[labelKey]) {
      const originalValue = item[labelKey];
      setEditedName(originalValue);
      setOriginalName(originalValue); // Store the original value
      inputRef.current?.focus();
    }
  }, [isSelected, item, labelKey]);

  // Check if the current level is operational (has operations)
  const isOperationalLevel = (
    level: StructureLevel
  ): level is OperationalLevel => {
    return ["application", "model", "fert", "aggregate", "assembly"].includes(
      level
    );
  };

  // Function to force localStorage update with verification
  const forceLocalStorageUpdate = (
    level: StructureLevel,
    updatedStructure: any,
    updatedSelectedItem: any
  ) => {
    const structureKey = `${level}Structure`;
    const selectedItemKey = `selected${
      level.charAt(0).toUpperCase() + level.slice(1)
    }Item`;

    try {
      // Set localStorage multiple times to ensure it sticks
      localStorage.setItem(structureKey, JSON.stringify(updatedStructure));
      localStorage.setItem(
        selectedItemKey,
        JSON.stringify(updatedSelectedItem)
      );

      // Verify the data was actually saved
      const verifyStructure = localStorage.getItem(structureKey);
      const verifySelectedItem = localStorage.getItem(selectedItemKey);

      if (verifyStructure && verifySelectedItem) {
        return true;
      } else {
        console.error(`❌ LocalStorage verification failed for ${level}`);
        return false;
      }
    } catch (error) {
      console.error(`❌ Error updating localStorage for ${level}:`, error);
      return false;
    }
  };

  const handleCancel = () => {
    // Reset the input to original value
    setEditedName(originalName);

    // Turn off edit mode
    if (isOperationalLevel(selectedLevel)) {
      dispatch(
        setOperationByLevel({
          level: selectedLevel,
          operation: "isEditable",
          value: false,
        })
      );
    }
  };

  const handleEdit = async () => {
    const currentLevel = selectedLevel;
    const idKey = idKeyMap[currentLevel];
    const nameKey = nameKeyMap[currentLevel];
    const sourceId = selectedItem?.[idKey];

    if (!sourceId) {
      toast.error(`No ${currentLevel} ID found`);
      return;
    }

    // Check if the name has actually changed
    if (editedName === originalName) {
      handleCancel();
      return;
    }

    const data = {
      source_id: sourceId,
      new_name: editedName,
      data: {
        level: selectedLevel,
      },
    };

    try {
      const response = await postPartsEdit(data).unwrap();

      toast.success(
        response.message || response.data?.message || "Updated successfully"
      );

      // Create updated objects
      const updatedStructureItem = {
        ...structure[currentLevel],
        [nameKey]: editedName,
      };

      const updatedStructure = {
        ...structure,
        [currentLevel]: updatedStructureItem,
      };

      const updatedSelectedItem = {
        ...selectedItem,
        [nameKey]: editedName,
      };

      // Update Redux state first
      dispatch(setStructure(updatedStructure));
      dispatch(setSelectedItem(updatedSelectedItem));

      // Force localStorage update immediately
      const localStorageSuccess = forceLocalStorageUpdate(
        currentLevel,
        updatedStructure,
        updatedSelectedItem
      );

      if (!localStorageSuccess) {
        // Retry localStorage update after a small delay
        setTimeout(() => {
          forceLocalStorageUpdate(
            currentLevel,
            updatedStructure,
            updatedSelectedItem
          );
        }, 100);
      }

      // Call parent component success callback
      if (onSuccess) {
        try {
          await onSuccess(updatedSelectedItem);
        } catch (error) {
          console.error("❌ Parent onSuccess callback error:", error);
        }
      }

      // Turn off edit mode
      if (isOperationalLevel(selectedLevel)) {
        dispatch(
          setOperationByLevel({
            level: selectedLevel,
            operation: "isEditable",
            value: false,
          })
        );
      }

      // Update the original name to the new value for future edits
      setOriginalName(editedName);

      // Final verification after all operations
      setTimeout(() => {
        const structureKey = `${currentLevel}Structure`;
        const selectedItemKey = `selected${
          currentLevel.charAt(0).toUpperCase() + currentLevel.slice(1)
        }Item`;

        const finalStructure = localStorage.getItem(structureKey);
        const finalSelectedItem = localStorage.getItem(selectedItemKey);

        console.log("🔍 Final localStorage verification:", {
          level: currentLevel,
          structureExists: !!finalStructure,
          selectedItemExists: !!finalSelectedItem,
          structureData: finalStructure ? JSON.parse(finalStructure) : null,
          selectedItemData: finalSelectedItem
            ? JSON.parse(finalSelectedItem)
            : null,
        });
      }, 200);
    } catch (error) {
      console.error("❌ Edit operation failed:", error);
      toast.error("Failed to update");
    }
  };

  return (
    <div className="flex items-center gap-2">
      {iconBefore}
      {isSelected ? (
        <>
          <input
            ref={inputRef}
            className="border px-2 py-1 text-sm rounded bg-white"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                handleCancel();
              }
              if (e.key === "Enter") {
                handleEdit();
              }
            }}
          />
          <Button
            size="sm"
            variant="link"
            className="text-xs px-2 h-7 text-green-600 hover:text-green-700"
            onClick={handleEdit}
          >
            Save
          </Button>
          <Button
            size="sm"
            variant="link"
            className="text-xs px-2 h-7 text-red-600 hover:text-red-700"
            onClick={handleCancel}
          >
            Cancel
          </Button>
        </>
      ) : (
        <span>{item[labelKey]}</span>
      )}
    </div>
  );
};

export default Edit;
