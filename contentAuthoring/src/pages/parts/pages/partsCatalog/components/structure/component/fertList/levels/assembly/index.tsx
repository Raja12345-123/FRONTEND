// import { useEffect, useState } from "react";

// // Global Components
// import Menu from "../../menu";

// // Components
// import Edit from "../../menu/component/edit";
// import Sort from "../../menu/component/sort";
// import HotSpotAudit from "@/pages/parts/components/hotSpotAudit";

// // UI Components
// import { Button } from "@/components/ui/button";

// // Redux
// import {
//   setOperationByLevel,
//   setStructure,
//   setSelectedItem,
//   setIsAssemblySelected,
//   setSelectedLevel,
//   setBomData,
//   setStructureAttributesData,
//   setIsBomDataLoading,
//   setEnableDisableOptions,
//   setGlbUrl,
//   setSvgUrl,
//   setSelectedBom,
//   setSelectedStructureAttribute,
//   setSelectedBomAttribute,
// } from "@/redux/slice/state/parts/partsSlice";
// import { RootState } from "@/redux/store/store";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   usePostPartsBomDetailsMutation,
//   usePostStructureAttributesMutation,
//   usePostPartsSortMutation,
// } from "@/redux/slice/api/parts/partsApiSlice";
// import toast from "react-hot-toast";

// // Types
// import { OperationFlags } from "@/redux/slice/state/parts/types";

// // Utils
// import { scrollToSelectedItem } from "@/utils/scrollToSelected";

// // Level-specific operations
// const allowedAssemblyOperations: (keyof OperationFlags)[] = [
//   "isEditable",
//   "isSortable",
//   "isBulkUpload",
//   "isBulkDownload",
//   "isCreateStructure",
//   "isEditStructure",
//   "isCut",
//   "isMove",
//   "isPaste",
//   "isCopy",
//   "isHotSpotAudit",
// ];

// const defaultEnabledOps: (keyof OperationFlags)[] = [
//   "isEditable",
//   "isSortable",
//   "isBulkUpload",
//   "isBulkDownload",
//   "isCut",
//   "isCopy",
//   "isHotSpotAudit",
// ];

// const Assembly = ({ initialAssemblyData }: { initialAssemblyData: any }) => {
//   const dispatch = useDispatch();
//   const {
//     operationsByLevel,
//     selectedItem,
//     structure,
//     enabledOperationsByLevel,
//   } = useSelector((state: RootState) => state.parts);

//   const [postPartsBomDetails, { isLoading: isBomDataLoading }] =
//     usePostPartsBomDetailsMutation();
//   const [postStructureAttributes] = usePostStructureAttributesMutation();
//   const [postPartsSort] = usePostPartsSortMutation();

//   useEffect(() => {
//     dispatch(setIsBomDataLoading(isBomDataLoading));
//   }, [isBomDataLoading, dispatch]);

//   const assemblyOps = operationsByLevel.assembly;
//   const isEditable = assemblyOps?.isEditable;
//   const isSortable = assemblyOps?.isSortable ?? false;

//   const enabledAssemblyOperations =
//     enabledOperationsByLevel.assembly?.length > 0
//       ? enabledOperationsByLevel.assembly
//       : defaultEnabledOps;

//   // ✅ Initialize with localStorage value
//   const [selectedAssemblyId, setSelectedAssemblyId] = useState<string>(() => {
//     return localStorage.getItem("selectedAssemblyId") || "";
//   });
//   console.log(selectedAssemblyId);
//   const [assemblyData, setAssemblyData] = useState(initialAssemblyData || []);
//   const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

//   // ✅ localStorage keys helper
//   const getLocalStorageKeys = () => ({
//     selectedAssemblyId: "selectedAssemblyId",
//     selectedAssemblyData: "selectedAssemblyData",
//     assemblyStructure: "assemblyStructure",
//   });

//   // ✅ Save assembly selection to localStorage
//   const saveAssemblyToLocalStorage = (assembly: any, structure: any) => {
//     const keys = getLocalStorageKeys();
//     try {
//       localStorage.setItem(
//         keys.selectedAssemblyId,
//         String(assembly.assembly_id)
//       );
//       localStorage.setItem(keys.selectedAssemblyData, JSON.stringify(assembly));
//       localStorage.setItem(keys.assemblyStructure, JSON.stringify(structure));
//     } catch (error) {
//       console.error("Error saving to localStorage:", error);
//     }
//   };

//   // ✅ Restore assembly selection from localStorage
//   const restoreAssemblyFromLocalStorage = async () => {
//     const keys = getLocalStorageKeys();
//     const savedAssemblyId = localStorage.getItem(keys.selectedAssemblyId);
//     const savedAssemblyData = localStorage.getItem(keys.selectedAssemblyData);
//     const savedStructure = localStorage.getItem(keys.assemblyStructure);

//     if (!savedAssemblyId || !savedAssemblyData || !assemblyData?.length) {
//       return;
//     }

//     try {
//       const parsedStructure = savedStructure
//         ? JSON.parse(savedStructure)
//         : null;

//       // Check if the saved assembly still exists in current data
//       const existingAssembly = assemblyData.find(
//         (assembly: any) => String(assembly.assembly_id) === savedAssemblyId
//       );

//       if (existingAssembly) {
//         // Restore Redux state
//         dispatch(setSelectedItem(existingAssembly));
//         dispatch(setSelectedLevel("assembly"));
//         dispatch(setIsAssemblySelected(true));

//         if (parsedStructure) {
//           dispatch(setStructure(parsedStructure));
//         } else {
//           dispatch(setStructure({ ...structure, assembly: existingAssembly }));
//         }

//         setSelectedAssemblyId(savedAssemblyId);

//         // Restore BOM data
//         const assembly_code = existingAssembly.assembly_name
//           .split("[")[0]
//           .trim();
//         try {
//           const response = await postPartsBomDetails({
//             fert_no: String(structure.fert?.fert_no),
//             assembly_code: String(assembly_code),
//           }).unwrap();

//           dispatch(setBomData(response.data.parts));
//           dispatch(setGlbUrl(response.data.glb_url));
//           dispatch(setSvgUrl(response.data.svg_url));
//           dispatch(setSelectedBom(null));
//           dispatch(setSelectedStructureAttribute(null));
//           dispatch(setSelectedBomAttribute(null));
//         } catch (error) {
//           console.error("Error restoring BOM data:", error);
//         }

//         // Restore Structure Attributes
//         try {
//           const attributesResponse = await postStructureAttributes({
//             id: existingAssembly.assembly_id,
//             context: "fert",
//           }).unwrap();
//           dispatch(setStructureAttributesData(attributesResponse));
//           // dispatch(setSelectedStructureRefId(0));
//         } catch (error) {
//           console.error("Error restoring structure attributes:", error);
//         }

//         // Scroll to selected item
//         setTimeout(() => {
//           scrollToSelectedItem("assembly");
//         }, 100);

//         console.log("✅ Assembly selection restored from localStorage");
//       } else {
//         // Assembly no longer exists, clear localStorage
//         clearAssemblyFromLocalStorage();
//         console.log("🧹 Cleared invalid assembly from localStorage");
//       }
//     } catch (error) {
//       console.error("Error parsing localStorage data:", error);
//       clearAssemblyFromLocalStorage();
//     }
//   };

//   // ✅ Clear assembly from localStorage
//   const clearAssemblyFromLocalStorage = () => {
//     const keys = getLocalStorageKeys();
//     localStorage.removeItem(keys.selectedAssemblyId);
//     localStorage.removeItem(keys.selectedAssemblyData);
//     localStorage.removeItem(keys.assemblyStructure);
//     setSelectedAssemblyId("");
//   };

//   // ✅ Restore on component mount when assemblyData is available
//   useEffect(() => {
//     if (assemblyData && assemblyData.length > 0 && structure.fert?.fert_no) {
//       restoreAssemblyFromLocalStorage();
//     }
//   }, [assemblyData, structure.fert?.fert_no]);

//   // Effect to manage assembly level operations when cut/copy state changes
//   useEffect(() => {
//     if (assemblyOps?.isCut) {
//       dispatch(
//         setEnableDisableOptions({
//           level: "assembly",
//           baseEnabled: ["isMove"],
//         })
//       );
//     } else if (assemblyOps?.isCopy) {
//       dispatch(
//         setEnableDisableOptions({
//           level: "assembly",
//           baseEnabled: ["isPaste"],
//         })
//       );
//     } else {
//       dispatch(
//         setEnableDisableOptions({
//           level: "assembly",
//           baseEnabled: defaultEnabledOps,
//         })
//       );
//     }
//   }, [assemblyOps?.isCut, assemblyOps?.isCopy, dispatch]);

//   const isAnyOperationActive = Object.values(operationsByLevel).some(
//     (levelOps) =>
//       Object.entries(levelOps).some(
//         ([opKey, opValue]) =>
//           opValue === true &&
//           !["isCut", "isCopy", "isMove", "isPaste"].includes(opKey)
//       )
//   );

//   const updateLocalAssemblyData = (updatedAssembly: any) => {
//     setAssemblyData((prevData: any[]) =>
//       prevData.map((assembly: any) =>
//         assembly.assembly_id === updatedAssembly.assembly_id
//           ? updatedAssembly
//           : assembly
//       )
//     );
//   };

//   const handleEditSuccess = async (updatedAssembly: any) => {
//     updateLocalAssemblyData(updatedAssembly);

//     const updatedStructure = {
//       ...structure,
//       assembly: updatedAssembly,
//     };

//     dispatch(setStructure(updatedStructure));
//     setSelectedAssemblyId(updatedAssembly.assembly_id);

//     // ✅ Update localStorage with edited assembly
//     saveAssemblyToLocalStorage(updatedAssembly, updatedStructure);
//   };

//   useEffect(() => {
//     if (initialAssemblyData) {
//       setAssemblyData(initialAssemblyData);
//     }
//   }, [initialAssemblyData]);

//   // Handle click with cut operation check
//   const handleClick = async (assembly: any) => {
//     try {
//       const isAssemblyCutActive = operationsByLevel.assembly?.isCut === true;
//       if (isAssemblyCutActive || isAnyOperationActive) return;
//       const newStructure = {
//         ...structure,
//         assembly,
//       };

//       dispatch(setSelectedItem(assembly));
//       dispatch(setStructure(newStructure));
//       dispatch(setSelectedLevel("assembly"));
//       dispatch(setIsAssemblySelected(true));
//       dispatch(setSelectedBom(null));
//       dispatch(setSelectedStructureAttribute(null));
//       dispatch(setSelectedBomAttribute(null));
//       setSelectedAssemblyId(assembly.assembly_id);
//       saveAssemblyToLocalStorage(assembly, newStructure);

//       const assembly_code = assembly.assembly_name.split("[")[0].trim();

//       // Get BOM API Call
//       try {
//         const response = await postPartsBomDetails({
//           fert_no: String(structure.fert.fert_no),
//           assembly_code: String(assembly_code),
//         }).unwrap();

//         dispatch(setBomData(response.data.parts));
//         dispatch(setGlbUrl(response.data.glb_url));
//         dispatch(setSvgUrl(response.data.svg_url));
//       } catch (error) {
//         console.log(error);
//       }

//       // Get Structure Attributes API Call
//       try {
//         const attributesResponse = await postStructureAttributes({
//           id: assembly.assembly_id,
//           context: "fert",
//         }).unwrap();
//         dispatch(setStructureAttributesData(attributesResponse));
//       } catch (attributesError) {
//         console.log(attributesError);
//       }

//       setTimeout(() => {
//         scrollToSelectedItem("assembly");
//       }, 100);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // Context menu handler that updates both BOM and Structure Attributes data
//   const handleContextMenu = async (assembly: any) => {
//     const newStructure = {
//       ...structure,
//       assembly: { ...assembly },
//     };

//     dispatch(setSelectedItem(assembly));
//     dispatch(setSelectedLevel("assembly"));
//     dispatch(setStructure(newStructure));

//     // ✅ Save to localStorage on context menu
//     saveAssemblyToLocalStorage(assembly, newStructure);

//     const assembly_code = assembly.assembly_name.split("[")[0].trim();

//     // Update BOM data on right-click
//     try {
//       const response = await postPartsBomDetails({
//         fert_no: String(structure.fert.fert_no),
//         assembly_code: String(assembly_code),
//       }).unwrap();

//       console.log("✅ Updating BOM data and URLs on right-click");
//       dispatch(setBomData(response.data.parts));
//       dispatch(setGlbUrl(response.data.glb_url));
//       dispatch(setSvgUrl(response.data.svg_url));
//     } catch (error) {
//       console.error("❌ Error fetching BOM data for context menu:", error);
//     }

//     // Update Structure Attributes data on right-click
//     try {
//       const attributesResponse = await postStructureAttributes({
//         id: assembly.assembly_id,
//         context: "fert",
//       }).unwrap();

//       console.log("✅ Updating Structure Attributes data on right-click");
//       dispatch(setStructureAttributesData(attributesResponse));
//     } catch (error) {
//       console.error(
//         "❌ Error fetching Structure Attributes for context menu:",
//         error
//       );
//     }
//   };

//   const onDragStart = (e: React.DragEvent, index: number) => {
//     console.log(e);
//     setDraggedIndex(index);
//   };

//   const onDragOver = (e: React.DragEvent, targetIndex: number) => {
//     e.preventDefault();
//     if (draggedIndex === null || draggedIndex === targetIndex) return;

//     const updated = [...assemblyData];
//     const [draggedItem] = updated.splice(draggedIndex, 1);
//     updated.splice(targetIndex, 0, draggedItem);
//     setAssemblyData(updated);
//     setDraggedIndex(targetIndex);
//   };

//   const onDrop = () => {
//     setDraggedIndex(null);
//   };

//   const handleSortSave = async () => {
//     try {
//       const sortOrder = assemblyData.map((_: any, index: number) => index + 1);

//       const payload = {
//         sort_order: sortOrder,
//         data: {
//           level: "assembly",
//         },
//       };

//       await postPartsSort(payload).unwrap();
//       toast.success("Assembly order saved successfully!");

//       dispatch(
//         setOperationByLevel({
//           level: "assembly",
//           operation: "isSortable",
//           value: false,
//         })
//       );

//       setTimeout(async () => {
//         try {
//           console.log("✅ Assembly sort order saved successfully");
//         } catch (error) {
//           console.log("❌ Error after sorting:", error);
//         }
//       }, 100);
//     } catch (error) {
//       console.error("Error saving assembly sort order:", error);
//       toast.error("Failed to save assembly order");
//     }
//   };

//   return (
//     <div className="relative flex flex-col">
//       <ul className="pl-7 m-0 list-none">
//         {assemblyData?.map((assembly: any, idx: any) => {
//           const isSel = selectedItem?.assembly_id === assembly.assembly_id;

//           return (
//             <Menu
//               selectedItem={assembly}
//               key={assembly.assembly_id}
//               allowedOperations={allowedAssemblyOperations}
//               enabledOperations={enabledAssemblyOperations}
//               level="assembly"
//             >
//               <Sort
//                 index={idx}
//                 isSortable={isSortable}
//                 onDragStart={onDragStart}
//                 onDragOver={onDragOver}
//                 onDrop={onDrop}
//                 className={`text-sm/7 mb-0.5 px-2 w-full rounded-sm hover:bg-accent ${
//                   isSortable ? "cursor-move" : "cursor-pointer"
//                 }`}
//                 data-assembly-id={assembly.assembly_id}
//                 onContextMenu={() => handleContextMenu(assembly)}
//               >
//                 {isEditable && isSel ? (
//                   <div className="flex items-center gap-2 py-1">
//                     <Edit
//                       isSelected={isSel}
//                       item={assembly}
//                       labelKey="assembly_name"
//                       iconBefore=""
//                       onSuccess={handleEditSuccess}
//                     />
//                   </div>
//                 ) : (
//                   <div
//                     className={`justify-start items-center gap-2 text-md no-underline hover:no-underline [&>svg:last-child]:hidden m-0 ${
//                       isAnyOperationActive ||
//                       operationsByLevel.assembly?.isCut === true
//                         ? "opacity-85 cursor-not-allowed"
//                         : "cursor-pointer"
//                     }`}
//                     onClick={() => handleClick(assembly)}
//                   >
//                     <p className={`text-md ${isSel ? "font-bold" : ""}`}>
//                       {assembly.assembly_name}
//                     </p>
//                   </div>
//                 )}
//               </Sort>
//             </Menu>
//           );
//         })}
//       </ul>

//       {isSortable && (
//         <div className="pl-7 m-0">
//           <Button
//             variant="link"
//             size="sm"
//             className="text-xs"
//             onClick={handleSortSave}
//           >
//             Save
//           </Button>
//         </div>
//       )}

//       <HotSpotAudit />
//     </div>
//   );
// };

// export default Assembly;

import { useEffect, useState } from "react";

// Global Components
import Menu from "../../menu";

// Components
import Edit from "../../menu/component/edit";
import Sort from "../../menu/component/sort";
import HotSpotAudit from "@/pages/parts/components/hotSpotAudit";

// UI Components
import { Button } from "@/components/ui/button";

// Redux
import {
  setOperationByLevel,
  setStructure,
  setSelectedItem,
  setIsAssemblySelected,
  setSelectedLevel,
  setBomData,
  setStructureAttributesData,
  setIsBomDataLoading,
  setEnableDisableOptions,
  setGlbUrl,
  setSvgUrl,
  setSelectedBom,
  setSelectedStructureAttribute,
  setSelectedBomAttribute,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import {
  usePostPartsBomDetailsMutation,
  usePostStructureAttributesMutation,
  usePostPartsSortMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import toast from "react-hot-toast";

// Types
import { OperationFlags } from "@/redux/slice/state/parts/types";

// Utils
import { scrollToSelectedItem } from "@/utils/scrollToSelected";

// Level-specific operations
const allowedAssemblyOperations: (keyof OperationFlags)[] = [
  "isEditable",
  "isSortable",
  "isBulkUpload",
  "isBulkDownload",
  "isCreateStructure",
  "isEditStructure",
  "isCut",
  "isMove",
  "isPaste",
  "isCopy",
  "isHotSpotAudit",
];

const defaultEnabledOps: (keyof OperationFlags)[] = [
  "isEditable",
  "isSortable",
  "isBulkUpload",
  "isBulkDownload",
  "isCut",
  "isCopy",
  "isHotSpotAudit",
];

const Assembly = ({ initialAssemblyData }: { initialAssemblyData: any }) => {
  const dispatch = useDispatch();
  const {
    operationsByLevel,
    selectedItem,
    structure,
    enabledOperationsByLevel,
  } = useSelector((state: RootState) => state.parts);

  const [postPartsBomDetails, { isLoading: isBomDataLoading }] =
    usePostPartsBomDetailsMutation();
  const [postStructureAttributes] = usePostStructureAttributesMutation();
  const [postPartsSort] = usePostPartsSortMutation();

  useEffect(() => {
    dispatch(setIsBomDataLoading(isBomDataLoading));
  }, [isBomDataLoading, dispatch]);

  const assemblyOps = operationsByLevel.assembly;
  const isEditable = assemblyOps?.isEditable;
  const isSortable = assemblyOps?.isSortable ?? false;

  const enabledAssemblyOperations =
    enabledOperationsByLevel.assembly?.length > 0
      ? enabledOperationsByLevel.assembly
      : defaultEnabledOps;

  //Initialize with localStorage value
  const [selectedAssemblyId, setSelectedAssemblyId] = useState<string>(() => {
    return localStorage.getItem("selectedAssemblyId") || "";
  });
  console.log(selectedAssemblyId);
  const [assemblyData, setAssemblyData] = useState(initialAssemblyData || []);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // ADD: State to track original data before sorting
  const [originalAssemblyData, setOriginalAssemblyData] = useState<any[]>([]);

  // localStorage keys helper
  const getLocalStorageKeys = () => ({
    selectedAssemblyId: "selectedAssemblyId",
    selectedAssemblyData: "selectedAssemblyData",
    assemblyStructure: "assemblyStructure",
  });

  // Save assembly selection to localStorage
  const saveAssemblyToLocalStorage = (assembly: any, structure: any) => {
    const keys = getLocalStorageKeys();
    try {
      localStorage.setItem(
        keys.selectedAssemblyId,
        String(assembly.assembly_id)
      );
      localStorage.setItem(keys.selectedAssemblyData, JSON.stringify(assembly));
      localStorage.setItem(keys.assemblyStructure, JSON.stringify(structure));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  };

  //Restore assembly selection from localStorage
  const restoreAssemblyFromLocalStorage = async () => {
    const keys = getLocalStorageKeys();
    const savedAssemblyId = localStorage.getItem(keys.selectedAssemblyId);
    const savedAssemblyData = localStorage.getItem(keys.selectedAssemblyData);
    const savedStructure = localStorage.getItem(keys.assemblyStructure);

    if (!savedAssemblyId || !savedAssemblyData || !assemblyData?.length) {
      return;
    }

    try {
      const parsedStructure = savedStructure
        ? JSON.parse(savedStructure)
        : null;

      // Check if the saved assembly still exists in current data
      const existingAssembly = assemblyData.find(
        (assembly: any) => String(assembly.assembly_id) === savedAssemblyId
      );

      if (existingAssembly) {
        // Restore Redux state
        dispatch(setSelectedItem(existingAssembly));
        dispatch(setSelectedLevel("assembly"));
        dispatch(setIsAssemblySelected(true));

        if (parsedStructure) {
          dispatch(setStructure(parsedStructure));
        } else {
          dispatch(setStructure({ ...structure, assembly: existingAssembly }));
        }

        setSelectedAssemblyId(savedAssemblyId);

        // Restore BOM data
        const assembly_code = existingAssembly.assembly_name
          .split("[")[0]
          .trim();
        try {
          const response = await postPartsBomDetails({
            fert_no: String(structure.fert?.fert_no),
            assembly_code: String(assembly_code),
          }).unwrap();

          dispatch(setBomData(response.data.parts));
          dispatch(setGlbUrl(response.data.glb_url));
          dispatch(setSvgUrl(response.data.svg_url));
          dispatch(setSelectedBom(null));
          dispatch(setSelectedStructureAttribute(null));
          dispatch(setSelectedBomAttribute(null));
        } catch (error) {
          console.error("Error restoring BOM data:", error);
        }

        // Restore Structure Attributes
        try {
          const attributesResponse = await postStructureAttributes({
            id: existingAssembly.assembly_id,
            context: "fert",
          }).unwrap();
          dispatch(setStructureAttributesData(attributesResponse));
          // dispatch(setSelectedStructureRefId(0));
        } catch (error) {
          console.error("Error restoring structure attributes:", error);
        }

        // Scroll to selected item
        setTimeout(() => {
          scrollToSelectedItem("assembly");
        }, 100);
      } else {
        // Assembly no longer exists, clear localStorage
        clearAssemblyFromLocalStorage();
      }
    } catch (error) {
      console.error("Error parsing localStorage data:", error);
      clearAssemblyFromLocalStorage();
    }
  };

  // ✅ Clear assembly from localStorage
  const clearAssemblyFromLocalStorage = () => {
    const keys = getLocalStorageKeys();
    localStorage.removeItem(keys.selectedAssemblyId);
    localStorage.removeItem(keys.selectedAssemblyData);
    localStorage.removeItem(keys.assemblyStructure);
    setSelectedAssemblyId("");
  };

  // ✅ Restore on component mount when assemblyData is available
  useEffect(() => {
    if (assemblyData && assemblyData.length > 0 && structure.fert?.fert_no) {
      restoreAssemblyFromLocalStorage();
    }
  }, [assemblyData, structure.fert?.fert_no]);

  // ADD: Effect to handle original data storage when sorting starts/stops
  useEffect(() => {
    if (isSortable && originalAssemblyData.length === 0) {
      // Store original data when sorting starts
      setOriginalAssemblyData([...assemblyData]);
    } else if (!isSortable) {
      // Clear original data when sorting is disabled
      setOriginalAssemblyData([]);
    }
  }, [isSortable, assemblyData]);

  // Effect to manage assembly level operations when cut/copy state changes
  useEffect(() => {
    if (assemblyOps?.isCut) {
      dispatch(
        setEnableDisableOptions({
          level: "assembly",
          baseEnabled: ["isMove"],
        })
      );
    } else if (assemblyOps?.isCopy) {
      dispatch(
        setEnableDisableOptions({
          level: "assembly",
          baseEnabled: ["isPaste"],
        })
      );
    } else {
      dispatch(
        setEnableDisableOptions({
          level: "assembly",
          baseEnabled: defaultEnabledOps,
        })
      );
    }
  }, [assemblyOps?.isCut, assemblyOps?.isCopy, dispatch]);

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true &&
          !["isCut", "isCopy", "isMove", "isPaste"].includes(opKey)
      )
  );

  const updateLocalAssemblyData = (updatedAssembly: any) => {
    setAssemblyData((prevData: any[]) =>
      prevData.map((assembly: any) =>
        assembly.assembly_id === updatedAssembly.assembly_id
          ? updatedAssembly
          : assembly
      )
    );
  };

  const handleEditSuccess = async (updatedAssembly: any) => {
    updateLocalAssemblyData(updatedAssembly);

    const updatedStructure = {
      ...structure,
      assembly: updatedAssembly,
    };

    dispatch(setStructure(updatedStructure));
    setSelectedAssemblyId(updatedAssembly.assembly_id);

    // ✅ Update localStorage with edited assembly
    saveAssemblyToLocalStorage(updatedAssembly, updatedStructure);
  };

  useEffect(() => {
    if (initialAssemblyData) {
      setAssemblyData(initialAssemblyData);
    }
  }, [initialAssemblyData]);

  // Handle click with cut operation check
  const handleClick = async (assembly: any) => {
    try {
      const isAssemblyCutActive = operationsByLevel.assembly?.isCut === true;
      if (isAssemblyCutActive || isAnyOperationActive) return;
      const newStructure = {
        ...structure,
        assembly,
      };

      dispatch(setSelectedItem(assembly));
      dispatch(setStructure(newStructure));
      dispatch(setSelectedLevel("assembly"));
      dispatch(setIsAssemblySelected(true));
      dispatch(setSelectedBom(null));
      dispatch(setSelectedStructureAttribute(null));
      dispatch(setSelectedBomAttribute(null));
      setSelectedAssemblyId(assembly.assembly_id);
      saveAssemblyToLocalStorage(assembly, newStructure);

      const assembly_code = assembly.assembly_name.split("[")[0].trim();

      // Get BOM API Call
      try {
        const response = await postPartsBomDetails({
          fert_no: String(structure.fert.fert_no),
          assembly_code: String(assembly_code),
        }).unwrap();

        dispatch(setBomData(response.data.parts));
        dispatch(setGlbUrl(response.data.glb_url));
        dispatch(setSvgUrl(response.data.svg_url));
      } catch (error) {
        console.log(error);
      }

      // Get Structure Attributes API Call
      try {
        const attributesResponse = await postStructureAttributes({
          id: assembly.assembly_id,
          context: "fert",
        }).unwrap();
        dispatch(setStructureAttributesData(attributesResponse));
      } catch (attributesError) {
        console.log(attributesError);
      }

      setTimeout(() => {
        scrollToSelectedItem("assembly");
      }, 100);
    } catch (error) {
      console.log(error);
    }
  };

  // Context menu handler that updates both BOM and Structure Attributes data
  const handleContextMenu = async (assembly: any) => {
    const newStructure = {
      ...structure,
      assembly: { ...assembly },
    };

    dispatch(setSelectedItem(assembly));
    dispatch(setSelectedLevel("assembly"));
    dispatch(setStructure(newStructure));

    // ✅ Save to localStorage on context menu
    saveAssemblyToLocalStorage(assembly, newStructure);

    const assembly_code = assembly.assembly_name.split("[")[0].trim();

    // Update BOM data on right-click
    try {
      const response = await postPartsBomDetails({
        fert_no: String(structure.fert.fert_no),
        assembly_code: String(assembly_code),
      }).unwrap();

      dispatch(setBomData(response.data.parts));
      dispatch(setGlbUrl(response.data.glb_url));
      dispatch(setSvgUrl(response.data.svg_url));
    } catch (error) {
      console.error("❌ Error fetching BOM data for context menu:", error);
    }

    // Update Structure Attributes data on right-click
    try {
      const attributesResponse = await postStructureAttributes({
        id: assembly.assembly_id,
        context: "fert",
      }).unwrap();

      dispatch(setStructureAttributesData(attributesResponse));
    } catch (error) {
      console.error(
        "❌ Error fetching Structure Attributes for context menu:",
        error
      );
    }
  };

  const onDragStart = (e: React.DragEvent, index: number) => {
    console.log(e);
    setDraggedIndex(index);
  };

  const onDragOver = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const updated = [...assemblyData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setAssemblyData(updated);
    setDraggedIndex(targetIndex);
  };

  const onDrop = () => {
    setDraggedIndex(null);
  };

  const handleSortSave = async () => {
    try {
      const sortOrder = assemblyData.map((_: any, index: number) => index + 1);

      const payload = {
        sort_order: sortOrder,
        data: {
          level: "assembly",
        },
      };

      await postPartsSort(payload).unwrap();
      toast.success("Assembly order saved successfully!");

      dispatch(
        setOperationByLevel({
          level: "assembly",
          operation: "isSortable",
          value: false,
        })
      );

      // Clear original data after successful save
      setOriginalAssemblyData([]);

      setTimeout(async () => {
        try {
          console.log("Assembly sort order saved successfully");
        } catch (error) {
          console.log("Error after sorting:", error);
        }
      }, 100);
    } catch (error) {
      console.error("Error saving assembly sort order:", error);
      toast.error("Failed to save assembly order");
    }
  };

  // ADD: Handle sort cancel functionality
  const handleSortCancel = () => {
    // Revert to original data
    setAssemblyData([...originalAssemblyData]);
    setDraggedIndex(null);

    // Turn off sortable mode
    dispatch(
      setOperationByLevel({
        level: "assembly",
        operation: "isSortable",
        value: false,
      })
    );

    // Clear original data
    setOriginalAssemblyData([]);

    toast.success("Sort cancelled - order restored!");
  };

  return (
    <div className="relative flex flex-col">
      <ul className="pl-7 m-0 list-none">
        {assemblyData?.map((assembly: any, idx: any) => {
          const isSel = selectedItem?.assembly_id === assembly.assembly_id;

          return (
            <Menu
              selectedItem={assembly}
              key={assembly.assembly_id}
              allowedOperations={allowedAssemblyOperations}
              enabledOperations={enabledAssemblyOperations}
              level="assembly"
            >
              <Sort
                index={idx}
                isSortable={isSortable}
                onDragStart={onDragStart}
                onDragOver={onDragOver}
                onDrop={onDrop}
                className={`text-sm/7 mb-0.5 px-2 w-full rounded-sm hover:bg-accent ${
                  isSortable ? "cursor-move" : "cursor-pointer"
                }`}
                data-assembly-id={assembly.assembly_id}
                onContextMenu={() => handleContextMenu(assembly)}
              >
                {isEditable && isSel ? (
                  <div className="flex items-center gap-2 py-1">
                    <Edit
                      isSelected={isSel}
                      item={assembly}
                      labelKey="assembly_name"
                      iconBefore=""
                      onSuccess={handleEditSuccess}
                    />
                  </div>
                ) : (
                  <div
                    className={`justify-start items-center gap-2 text-md no-underline hover:no-underline [&>svg:last-child]:hidden m-0 ${
                      isAnyOperationActive ||
                      operationsByLevel.assembly?.isCut === true
                        ? "opacity-85 cursor-not-allowed"
                        : "cursor-pointer"
                    }`}
                    onClick={() => handleClick(assembly)}
                  >
                    <p className={`text-md ${isSel ? "font-bold" : ""}`}>
                      {assembly.assembly_name}
                    </p>
                  </div>
                )}
              </Sort>
            </Menu>
          );
        })}
      </ul>

      {/* UPDATED: Added both Save and Cancel buttons when sorting */}
      {isSortable && (
        <div className="pl-7 mt-2 flex gap-2">
          <Button
            // variant="link"
            size="sm"
            className="text-xs"
            onClick={handleSortSave}
          >
            Save
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-xs text-primary"
            onClick={handleSortCancel}
          >
            Cancel
          </Button>
        </div>
      )}

      <HotSpotAudit />
    </div>
  );
};

export default Assembly;
