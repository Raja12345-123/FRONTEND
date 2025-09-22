// //Global Components
// import GlobalTable from "@/components/core/table";

// //Components
// import Header from "../../../../../../components/header";

// //Table
// import { ColumnDef } from "@tanstack/react-table";

// //Redux - Updated to use UBOM state actions
// import { useSelector, useDispatch } from "react-redux";
// import { RootState } from "@/redux/store/store";
// import {
//   useDeleteStructureAttributeMutation,
//   usePostStructureAttributesMutation,
// } from "@/redux/slice/api/parts/partsApiSlice";
// import {
//   setUbomStructureAttributesData,
//   setSelectedUbomStructureAttribute,
// } from "@/redux/slice/state/parts/partsSlice";

// //React
// import { useState, useEffect, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import toast from "react-hot-toast";
// import { Trash2 } from "lucide-react";

// const UbomStructureAttribute = () => {
//   const dispatch = useDispatch();

//   // Add ref for the table container
//   const tableContainerRef = useRef<HTMLDivElement>(null);
//   const [hasRestored, setHasRestored] = useState(false);

//   // Updated to use UBOM state variables
//   const {
//     ubomStructureAttributesData,
//     isUbomStructureAttributesLoading,
//     selectedUbomStructureAttribute,
//     isUbomAssemblySelected,
//     structure,
//   } = useSelector((state: RootState) => state.parts);

//   // Get structure ID from the structure state
//   const selectedStructureId = structure?.assembly?.structure_id || 0;

//   // API hook
//   const [postStructureAttributes] = usePostStructureAttributesMutation();
//   const [deleteStructureAttribute] = useDeleteStructureAttributeMutation();

//   // State for modal and edit mode
//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);

//   // ✅ Updated localStorage keys for UBOM
//   const getLocalStorageKeys = () => ({
//     selectedStructureAttributeData: "selectedUbomStructureAttributeData",
//   });

//   // ✅ Save structure attribute selection to localStorage
//   const saveStructureAttributeToLocalStorage = (attributeRow: any) => {
//     const keys = getLocalStorageKeys();
//     try {
//       localStorage.setItem(
//         keys.selectedStructureAttributeData,
//         JSON.stringify(attributeRow)
//       );
//       console.log(
//         "💾 UBOM Structure Attribute saved to localStorage:",
//         attributeRow.attribute_name
//       );
//     } catch (error) {
//       console.error(
//         "Error saving UBOM Structure Attribute to localStorage:",
//         error
//       );
//     }
//   };

//   // ✅ Restore structure attribute selection from localStorage - Updated to use UBOM state
//   const restoreStructureAttributeFromLocalStorage = async () => {
//     const keys = getLocalStorageKeys();
//     const savedAttributeData = localStorage.getItem(
//       keys.selectedStructureAttributeData
//     );

//     console.log(
//       "🔄 Attempting to restore UBOM Structure Attribute from localStorage:",
//       {
//         hasSavedAttribute: !!savedAttributeData,
//         hasAttributeData: !!ubomStructureAttributesData?.length,
//       }
//     );

//     if (!savedAttributeData || !ubomStructureAttributesData?.length) {
//       console.log("❌ Cannot restore: missing UBOM data");
//       return;
//     }

//     try {
//       const parsedAttributeData = JSON.parse(savedAttributeData);
//       const attributeId = parsedAttributeData.ref_pk_id;

//       // Check if the saved structure attribute still exists in current data
//       const existingAttribute = ubomStructureAttributesData.find(
//         (attr: any) => Number(attr.ref_pk_id) === Number(attributeId)
//       );

//       if (existingAttribute) {
//         // Use the fresh data from ubomStructureAttributesData, not the stored data
//         dispatch(setSelectedUbomStructureAttribute(existingAttribute));

//         setTimeout(() => {
//           scrollToSelectedRow();
//         }, 300);

//         console.log(
//           "✅ UBOM Structure Attribute selection restored from localStorage"
//         );
//       } else {
//         // Attribute no longer exists, clear localStorage
//         clearStructureAttributeFromLocalStorage();
//         console.log(
//           "🧹 Cleared invalid UBOM Structure Attribute from localStorage"
//         );
//       }
//     } catch (error) {
//       console.error(
//         "Error parsing localStorage UBOM Structure Attribute data:",
//         error
//       );
//       clearStructureAttributeFromLocalStorage();
//     }
//   };

//   // ✅ Clear structure attribute from localStorage
//   const clearStructureAttributeFromLocalStorage = () => {
//     const keys = getLocalStorageKeys();
//     localStorage.removeItem(keys.selectedStructureAttributeData);
//     console.log("🧹 Cleared UBOM Structure Attribute from localStorage");
//   };

//   // ✅ Restore when ubomStructureAttributesData is available and not yet restored
//   useEffect(() => {
//     if (
//       ubomStructureAttributesData &&
//       ubomStructureAttributesData.length > 0 &&
//       !hasRestored
//     ) {
//       const timeoutId = setTimeout(() => {
//         restoreStructureAttributeFromLocalStorage();
//         setHasRestored(true);
//       }, 100);

//       return () => clearTimeout(timeoutId);
//     }
//   }, [ubomStructureAttributesData, hasRestored]);

//   // ✅ Scroll to selected row function - Updated to use UBOM state
//   const scrollToSelectedRow = () => {
//     if (
//       !tableContainerRef.current ||
//       !selectedUbomStructureAttribute?.ref_pk_id
//     )
//       return;

//     const attemptScroll = (attempt = 1, maxAttempts = 5) => {
//       setTimeout(() => {
//         const selectors = [
//           ".font-bold",
//           ".border-l-4",
//           `[data-attribute-id="${selectedUbomStructureAttribute.ref_pk_id}"]`,
//           "tr.selected",
//         ];

//         let selectedRow: HTMLElement | null = null;

//         for (const selector of selectors) {
//           selectedRow = tableContainerRef.current?.querySelector(
//             selector
//           ) as HTMLElement;
//           if (selectedRow) break;
//         }

//         if (!selectedRow) {
//           const rows =
//             tableContainerRef.current?.querySelectorAll("tbody tr") || [];
//           for (const row of Array.from(rows)) {
//             const rowElement = row as HTMLElement;
//             const boldElements = rowElement.querySelectorAll(".font-bold");
//             if (boldElements.length > 0) {
//               selectedRow = rowElement;
//               break;
//             }
//           }
//         }

//         if (selectedRow) {
//           selectedRow.scrollIntoView({
//             behavior: "smooth",
//             block: "center",
//             inline: "nearest",
//           });
//         } else if (attempt < maxAttempts) {
//           attemptScroll(attempt + 1, maxAttempts);
//         }
//       }, attempt * 200);
//     };

//     attemptScroll();
//   };

//   // ✅ ENHANCED: Refetch structure attributes function with debugging and error handling
//   const refetchStructureAttributes = async (id?: number) => {
//     const sid = id ?? selectedStructureId;

//     console.log(
//       "🔄 Refetching UBOM structure attributes for structure ID:",
//       sid
//     );
//     console.log("📋 Current structure:", structure?.assembly);

//     if (sid === undefined || sid === 0) {
//       console.warn("⚠️ No structure ID available for refetch");
//       return;
//     }

//     try {
//       console.log("🚀 Making postStructureAttributes API call with ID:", sid);
//       const attributesResponse = await postStructureAttributes({
//         id: sid,
//         context: "ubom", // Updated context to "ubom"
//       }).unwrap();

//       console.log(
//         "✅ UBOM structure attributes fetched successfully:",
//         attributesResponse
//       );
//       dispatch(setUbomStructureAttributesData(attributesResponse));
//       console.log("📦 Dispatched setUbomStructureAttributesData");

//       // Also save to localStorage for persistence
//       localStorage.setItem(
//         "ubomStructureAttributesData",
//         JSON.stringify(attributesResponse)
//       );
//     } catch (error) {
//       console.error("❌ Error refetching UBOM structure attributes:", error);
//     }
//   };

//   // Debug effect to log structure information
//   useEffect(() => {
//     if (structure?.assembly) {
//       console.log("🔍 Current structure assembly:", structure.assembly);
//       console.log("Structure ID:", structure.assembly.structure_id);
//     }
//   }, [structure]);

//   // ✅ ENHANCED: Auto-refresh after attribute operations with comprehensive event handling
//   useEffect(() => {
//     const refreshAttributes = async () => {
//       console.log("🔄 Event triggered - refreshing UBOM structure attributes");
//       console.log("selectedStructureId:", selectedStructureId);
//       console.log("isUbomAssemblySelected:", isUbomAssemblySelected);

//       if (selectedStructureId !== 0 && isUbomAssemblySelected) {
//         console.log("✅ Conditions met, calling refetchStructureAttributes");
//         await refetchStructureAttributes();
//       } else {
//         console.warn(
//           "❌ Conditions not met for UBOM structure attributes refetch"
//         );
//       }
//     };

//     const handler = (e: Event) => {
//       console.log("📢 Event received:", e.type, (e as CustomEvent).detail);
//       const eventDetail = (e as CustomEvent).detail || {};
//       const { sourceLevel, targetLevel } = eventDetail;

//       // Handle both attribute-specific events and assembly-related events
//       if (
//         sourceLevel === "attribute" ||
//         targetLevel === "attribute" ||
//         sourceLevel === "assembly" ||
//         targetLevel === "assembly" ||
//         e.type === "structureAttributeAdded" ||
//         e.type === "structureAttributeUpdated"
//       ) {
//         console.log(
//           "🎯 Event matches criteria, refreshing UBOM structure attributes"
//         );
//         refreshAttributes();
//       }
//     };

//     // Enhanced event listeners
//     window.addEventListener("structureAttributeAdded", handler);
//     window.addEventListener("structureAttributeUpdated", handler);
//     window.addEventListener("attributeOperationComplete", handler);
//     window.addEventListener("attributeAdded", handler);
//     window.addEventListener("attributeUpdated", handler);
//     window.addEventListener("attributeDeleted", handler);
//     window.addEventListener("moveOperationComplete", handler);
//     window.addEventListener("pasteOperationComplete", handler);

//     return () => {
//       window.removeEventListener("structureAttributeAdded", handler);
//       window.removeEventListener("structureAttributeUpdated", handler);
//       window.removeEventListener("attributeOperationComplete", handler);
//       window.removeEventListener("attributeAdded", handler);
//       window.removeEventListener("attributeUpdated", handler);
//       window.removeEventListener("attributeDeleted", handler);
//       window.removeEventListener("moveOperationComplete", handler);
//       window.removeEventListener("pasteOperationComplete", handler);
//     };
//   }, [
//     selectedStructureId,
//     isUbomAssemblySelected,
//     selectedUbomStructureAttribute,
//     structure,
//   ]);

//   // Enhanced selection helper to use UBOM Redux state - USING ref_pk_id
//   const isSelected = (row: any) => {
//     return (
//       selectedUbomStructureAttribute &&
//       Number(row.ref_pk_id) === Number(selectedUbomStructureAttribute.ref_pk_id)
//     );
//   };

//   // Table columns with exact BOM styling pattern
//   const structureAttributeColumns: ColumnDef<any>[] = [
//     {
//       accessorKey: "ref_pk_id",
//       header: "Ref ID",
//       cell: ({ row }) => {
//         const isRowSelected = isSelected(row.original);
//         return (
//           <div
//             className={`flex gap-2 p-1 ${
//               isRowSelected ? "font-bold border-l-4 border-primary" : ""
//             }`}
//             data-attribute-id={row.original.ref_pk_id}
//           >
//             {row.original.ref_pk_id || "-"}
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "attribute_name",
//       header: "Attribute Name",
//       cell: ({ row }) => {
//         const isRowSelected = isSelected(row.original);
//         return (
//           <span className={`block p-1 ${isRowSelected ? "font-bold" : ""}`}>
//             {row.original.attribute_name || "-"}
//           </span>
//         );
//       },
//     },
//     {
//       accessorKey: "value",
//       header: "File Name / Value",
//       cell: ({ row }) => {
//         const isRowSelected = isSelected(row.original);
//         return (
//           <span className={`block p-1 ${isRowSelected ? "font-bold" : ""}`}>
//             {row.original.value ?? "-"}
//           </span>
//         );
//       },
//     },
//     {
//       accessorKey: "file_type",
//       header: "File Type",
//       cell: ({ row }) => {
//         const isRowSelected = isSelected(row.original);
//         return (
//           <span className={`block p-1 ${isRowSelected ? "font-bold" : ""}`}>
//             {row.original.file_type || "-"}
//           </span>
//         );
//       },
//     },
//     {
//       accessorKey: "entity_level",
//       header: "Entity Level",
//       cell: ({ row }) => {
//         const isRowSelected = isSelected(row.original);
//         return (
//           <span className={`block p-1 ${isRowSelected ? "font-bold" : ""}`}>
//             {row.original.entity_level || "-"}
//           </span>
//         );
//       },
//     },
//     {
//       accessorKey: "ref_pk_id",
//       header: "",
//       cell: ({ row }) => (
//         <div>
//           {isSelected(row.original) && (
//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={async (e) => {
//                 e.stopPropagation();
//                 try {
//                   const res = await deleteStructureAttribute({
//                     context: "ubom",
//                     id_1: row.original.ref_pk_id, //ref id
//                     id_2: null,
//                     cascade: true,
//                   }).unwrap();
//                   toast(res.status);

//                   // 2. Remove from localStorage (attributes + selected attribute)
//                   const savedData = JSON.parse(
//                     localStorage.getItem("ubomStructureAttributesData") || "[]"
//                   );

//                   // filter out the deleted one
//                   const updatedData = savedData.filter(
//                     (attr: any) =>
//                       Number(attr.ref_pk_id) !== Number(row.original.ref_pk_id)
//                   );

//                   localStorage.setItem(
//                     "ubomStructureAttributesData",
//                     JSON.stringify(updatedData)
//                   );

//                   // if the deleted attribute was selected, clear it
//                   const selected = JSON.parse(
//                     localStorage.getItem(
//                       "selectedUbomStructureAttributeData"
//                     ) || "null"
//                   );
//                   if (
//                     selected &&
//                     Number(selected.ref_pk_id) ===
//                       Number(row.original.ref_pk_id)
//                   ) {
//                     localStorage.removeItem(
//                       "selectedUbomStructureAttributeData"
//                     );
//                   }

//                   // 3. Refresh redux state
//                   await refetchStructureAttributes();
//                 } catch (error) {
//                   console.log(error);
//                 }
//               }}
//               className="text-red-500 hover:text-red-700"
//             >
//               <Trash2 className="h-4 w-4" />
//             </Button>
//           )}
//         </div>
//       ),
//     },
//   ];

//   // ✅ Enhanced row click handler with localStorage persistence - Updated to use UBOM state
//   const handleRowClick = async (row: any) => {
//     try {
//       // Update Redux state with UBOM action
//       dispatch(setSelectedUbomStructureAttribute(row));

//       // ✅ Save to localStorage
//       saveStructureAttributeToLocalStorage(row);

//       // Scroll to clicked row with delay
//       setTimeout(() => {
//         scrollToSelectedRow();
//       }, 100);
//     } catch (err) {
//       console.error("Error handling UBOM structure attribute click:", err);
//     }
//   };

//   const handleAddAttribute = () => {
//     setIsAddModalOpen(true);
//   };

//   const handleEditAttribute = () => {
//     setIsAddModalOpen(true);
//   };

//   const handleModalClose = () => {
//     setIsAddModalOpen(false);
//   };

//   // ✅ ENHANCED: handleAttributeAdded with direct refetch and better event dispatching
//   const handleAttributeAdded = async () => {
//     console.log("🔄 handleAttributeAdded called for UBOM structure attributes");
//     setIsAddModalOpen(false);

//     // Direct refetch - this should work regardless of events
//     console.log("🚀 Calling refetchStructureAttributes directly");
//     await refetchStructureAttributes();

//     // Dispatch multiple events to ensure other components are notified
//     window.dispatchEvent(
//       new CustomEvent("structureAttributeAdded", {
//         detail: {
//           sourceLevel: "attribute",
//           targetLevel: "attribute",
//           structureId: selectedStructureId,
//           refId: selectedUbomStructureAttribute?.ref_pk_id,
//           context: "ubom",
//         },
//       })
//     );

//     window.dispatchEvent(
//       new CustomEvent("attributeOperationComplete", {
//         detail: {
//           sourceLevel: "attribute",
//           targetLevel: "attribute",
//           operation: "add",
//           context: "ubom",
//         },
//       })
//     );
//   };

//   return (
//     <div className="h-full flex flex-col border-b">
//       <div className="sticky top-0 z-8 h-12 border-b flex items-center">
//         <Header
//           title="Structure Attributes"
//           isAction={true}
//           isOpen={isAddModalOpen}
//           onClose={handleModalClose}
//           onStructureAttributeAdded={handleAttributeAdded}
//           onAddClick={handleAddAttribute}
//           onEditClick={handleEditAttribute}
//         />
//       </div>

//       <div ref={tableContainerRef} className="h-[85%] overflow-y-auto">
//         {isUbomAssemblySelected ? (
//           selectedStructureId !== 0 ? (
//             <div className="w-full h-full">
//               {isUbomStructureAttributesLoading ? (
//                 <h1 className="flex items-center justify-center h-full text-sm text-muted-foreground italic">
//                   Loading…
//                 </h1>
//               ) : ubomStructureAttributesData &&
//                 ubomStructureAttributesData.length > 0 ? (
//                 <GlobalTable<any>
//                   data={ubomStructureAttributesData}
//                   columns={structureAttributeColumns}
//                   onRowClick={handleRowClick}
//                 />
//               ) : (
//                 <div className="flex justify-center items-center h-full">
//                   <p className="text-xs text-muted-foreground mb-4">
//                     No attributes found for the selected structure
//                   </p>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <h1 className="flex items-center justify-center h-full text-xs text-muted-foreground italic">
//               No structure selected!
//             </h1>
//           )
//         ) : (
//           <h1 className="flex items-center justify-center h-full text-xs text-muted-foreground italic">
//             No structure selected!
//           </h1>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UbomStructureAttribute;

//Global Components
import GlobalTable from "@/components/core/table";

//Components
import Header from "../../../../../../components/header";

//Table
import { ColumnDef } from "@tanstack/react-table";

//Redux - Updated to use UBOM state actions
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store/store";
import {
  useDeleteStructureAttributeMutation,
  usePostStructureAttributesMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import {
  setUbomStructureAttributesData,
  setSelectedUbomStructureAttribute,
} from "@/redux/slice/state/parts/partsSlice";

//React
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";

// Add confirmation dialog imports
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const UbomStructureAttribute = () => {
  const dispatch = useDispatch();

  // Add ref for the table container
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [hasRestored, setHasRestored] = useState(false);

  // State for modal and edit mode
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Add state for delete confirmation dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [attributeToDelete, setAttributeToDelete] = useState<any>(null);

  // Updated to use UBOM state variables
  const {
    ubomStructureAttributesData,
    isUbomStructureAttributesLoading,
    selectedUbomStructureAttribute,
    isUbomAssemblySelected,
    structure,
  } = useSelector((state: RootState) => state.parts);

  // Get structure ID from the structure state
  const selectedStructureId = structure?.assembly?.structure_id || 0;

  // API hook
  const [postStructureAttributes] = usePostStructureAttributesMutation();
  const [deleteStructureAttribute] = useDeleteStructureAttributeMutation();

  //Updated localStorage keys for UBOM
  const getLocalStorageKeys = () => ({
    selectedStructureAttributeData: "selectedUbomStructureAttributeData",
  });

  // Save structure attribute selection to localStorage
  const saveStructureAttributeToLocalStorage = (attributeRow: any) => {
    const keys = getLocalStorageKeys();
    try {
      localStorage.setItem(
        keys.selectedStructureAttributeData,
        JSON.stringify(attributeRow)
      );
    } catch (error) {
      console.error(
        "Error saving UBOM Structure Attribute to localStorage:",
        error
      );
    }
  };

  // Restore structure attribute selection from localStorage - Updated to use UBOM state
  const restoreStructureAttributeFromLocalStorage = async () => {
    const keys = getLocalStorageKeys();
    const savedAttributeData = localStorage.getItem(
      keys.selectedStructureAttributeData
    );

    if (!savedAttributeData || !ubomStructureAttributesData?.length) {
      console.log("Cannot restore: missing UBOM data");
      return;
    }

    try {
      const parsedAttributeData = JSON.parse(savedAttributeData);
      const attributeId = parsedAttributeData.ref_pk_id;

      // Check if the saved structure attribute still exists in current data
      const existingAttribute = ubomStructureAttributesData.find(
        (attr: any) => Number(attr.ref_pk_id) === Number(attributeId)
      );

      if (existingAttribute) {
        // Use the fresh data from ubomStructureAttributesData, not the stored data
        dispatch(setSelectedUbomStructureAttribute(existingAttribute));

        setTimeout(() => {
          scrollToSelectedRow();
        }, 300);
      } else {
        // Attribute no longer exists, clear localStorage
        clearStructureAttributeFromLocalStorage();
      }
    } catch (error) {
      console.error(
        "Error parsing localStorage UBOM Structure Attribute data:",
        error
      );
      clearStructureAttributeFromLocalStorage();
    }
  };

  //Clear structure attribute from localStorage
  const clearStructureAttributeFromLocalStorage = () => {
    const keys = getLocalStorageKeys();
    localStorage.removeItem(keys.selectedStructureAttributeData);
  };

  //Restore when ubomStructureAttributesData is available and not yet restored
  useEffect(() => {
    if (
      ubomStructureAttributesData &&
      ubomStructureAttributesData.length > 0 &&
      !hasRestored
    ) {
      const timeoutId = setTimeout(() => {
        restoreStructureAttributeFromLocalStorage();
        setHasRestored(true);
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [ubomStructureAttributesData, hasRestored]);

  // ✅ Scroll to selected row function - Updated to use UBOM state
  const scrollToSelectedRow = () => {
    if (
      !tableContainerRef.current ||
      !selectedUbomStructureAttribute?.ref_pk_id
    )
      return;

    const attemptScroll = (attempt = 1, maxAttempts = 5) => {
      setTimeout(() => {
        const selectors = [
          ".font-bold",
          ".border-l-4",
          `[data-attribute-id="${selectedUbomStructureAttribute.ref_pk_id}"]`,
          "tr.selected",
        ];

        let selectedRow: HTMLElement | null = null;

        for (const selector of selectors) {
          selectedRow = tableContainerRef.current?.querySelector(
            selector
          ) as HTMLElement;
          if (selectedRow) break;
        }

        if (!selectedRow) {
          const rows =
            tableContainerRef.current?.querySelectorAll("tbody tr") || [];
          for (const row of Array.from(rows)) {
            const rowElement = row as HTMLElement;
            const boldElements = rowElement.querySelectorAll(".font-bold");
            if (boldElements.length > 0) {
              selectedRow = rowElement;
              break;
            }
          }
        }

        if (selectedRow) {
          selectedRow.scrollIntoView({
            behavior: "smooth",
            block: "center",
            inline: "nearest",
          });
        } else if (attempt < maxAttempts) {
          attemptScroll(attempt + 1, maxAttempts);
        }
      }, attempt * 200);
    };

    attemptScroll();
  };

  //Refetch structure attributes function with debugging and error handling
  const refetchStructureAttributes = async (id?: number) => {
    const sid = id ?? selectedStructureId;

    if (sid === undefined || sid === 0) {
      console.warn("⚠️ No structure ID available for refetch");
      return;
    }

    try {
      const attributesResponse = await postStructureAttributes({
        id: sid,
        context: "ubom",
      }).unwrap();

      dispatch(setUbomStructureAttributesData(attributesResponse));

      // Also save to localStorage for persistence
      localStorage.setItem(
        "ubomStructureAttributesData",
        JSON.stringify(attributesResponse)
      );
    } catch (error) {
      console.error("Error refetching UBOM structure attributes:", error);
    }
  };

  // Auto-refresh after attribute operations with comprehensive event handling
  useEffect(() => {
    const refreshAttributes = async () => {
      if (selectedStructureId !== 0 && isUbomAssemblySelected) {
        await refetchStructureAttributes();
      } else {
        console.warn(
          "Conditions not met for UBOM structure attributes refetch"
        );
      }
    };

    const handler = (e: Event) => {
      const eventDetail = (e as CustomEvent).detail || {};
      const { sourceLevel, targetLevel } = eventDetail;

      // Handle both attribute-specific events and assembly-related events
      if (
        sourceLevel === "attribute" ||
        targetLevel === "attribute" ||
        sourceLevel === "assembly" ||
        targetLevel === "assembly" ||
        e.type === "structureAttributeAdded" ||
        e.type === "structureAttributeUpdated"
      ) {
        refreshAttributes();
      }
    };

    // Enhanced event listeners
    window.addEventListener("structureAttributeAdded", handler);
    window.addEventListener("structureAttributeUpdated", handler);
    window.addEventListener("attributeOperationComplete", handler);
    window.addEventListener("attributeAdded", handler);
    window.addEventListener("attributeUpdated", handler);
    window.addEventListener("attributeDeleted", handler);
    window.addEventListener("moveOperationComplete", handler);
    window.addEventListener("pasteOperationComplete", handler);

    return () => {
      window.removeEventListener("structureAttributeAdded", handler);
      window.removeEventListener("structureAttributeUpdated", handler);
      window.removeEventListener("attributeOperationComplete", handler);
      window.removeEventListener("attributeAdded", handler);
      window.removeEventListener("attributeUpdated", handler);
      window.removeEventListener("attributeDeleted", handler);
      window.removeEventListener("moveOperationComplete", handler);
      window.removeEventListener("pasteOperationComplete", handler);
    };
  }, [
    selectedStructureId,
    isUbomAssemblySelected,
    selectedUbomStructureAttribute,
    structure,
  ]);

  // Enhanced selection helper to use UBOM Redux state - USING ref_pk_id
  const isSelected = (row: any) => {
    return (
      selectedUbomStructureAttribute &&
      Number(row.ref_pk_id) === Number(selectedUbomStructureAttribute.ref_pk_id)
    );
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    if (!attributeToDelete) return;

    try {
      const res = await deleteStructureAttribute({
        context: "ubom",
        id_1: attributeToDelete.ref_pk_id, //ref id
        id_2: null,
        cascade: true,
      }).unwrap();

      toast.success(res.status || "Structure attribute deleted successfully");

      // 2. Remove from localStorage (attributes + selected attribute)
      const savedData = JSON.parse(
        localStorage.getItem("ubomStructureAttributesData") || "[]"
      );

      // filter out the deleted one
      const updatedData = savedData.filter(
        (attr: any) =>
          Number(attr.ref_pk_id) !== Number(attributeToDelete.ref_pk_id)
      );

      localStorage.setItem(
        "ubomStructureAttributesData",
        JSON.stringify(updatedData)
      );

      // if the deleted attribute was selected, clear it
      const selected = JSON.parse(
        localStorage.getItem("selectedUbomStructureAttributeData") || "null"
      );
      if (
        selected &&
        Number(selected.ref_pk_id) === Number(attributeToDelete.ref_pk_id)
      ) {
        localStorage.removeItem("selectedUbomStructureAttributeData");
      }

      // 3. Refresh redux state
      await refetchStructureAttributes();
    } catch (error) {
      toast.error("Failed to delete structure attribute");
    } finally {
      // Close dialog and reset state
      setIsDeleteDialogOpen(false);
      setAttributeToDelete(null);
    }
  };

  // Handle delete button click (show confirmation)
  const handleDeleteClick = (e: React.MouseEvent, row: any) => {
    e.stopPropagation();
    setAttributeToDelete(row);
    setIsDeleteDialogOpen(true);
  };

  // Table columns with smaller heights and hidden Ref ID
  const structureAttributeColumns: ColumnDef<any>[] = [
    {
      accessorKey: "attribute_name",
      header: "Attribute Name",
      cell: ({ row }) => {
        const isRowSelected = isSelected(row.original);
        return (
          <div
            className={`flex items-center h-10 ${
              isRowSelected ? "border-l-4 border-primary pl-2" : "pl-1"
            }`}
            data-attribute-id={row.original.ref_pk_id}
          >
            <span
              className={`font-medium text-sm ${
                isRowSelected ? "font-bold" : ""
              }`}
            >
              {row.original.attribute_name || "-"}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "value",
      header: "File Name / Value",
      cell: ({ row }) => {
        const isRowSelected = isSelected(row.original);
        return (
          <div className="flex items-center h-10">
            <span className={`text-sm ${isRowSelected ? "font-bold" : ""}`}>
              {row.original.value ?? "-"}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "file_type",
      header: "File Type",
      cell: ({ row }) => {
        const isRowSelected = isSelected(row.original);
        return (
          <div className="flex items-center h-10">
            <span className={`text-sm ${isRowSelected ? "font-bold" : ""}`}>
              {row.original.file_type || "-"}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "entity_level",
      header: "Entity Level",
      cell: ({ row }) => {
        const isRowSelected = isSelected(row.original);
        return (
          <div className="flex items-center h-10">
            <span className={`text-sm ${isRowSelected ? "font-bold" : ""}`}>
              {row.original.entity_level || "-"}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "ref_pk_id",
      header: "",
      cell: ({ row }) => (
        <div className="flex items-center justify-center h-10">
          {isSelected(row.original) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => handleDeleteClick(e, row.original)}
              className="text-red-500 hover:text-red-700 h-7 w-7"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  // ✅ Enhanced row click handler with localStorage persistence - Updated to use UBOM state
  const handleRowClick = async (row: any) => {
    try {
      // Update Redux state with UBOM action
      dispatch(setSelectedUbomStructureAttribute(row));

      // ✅ Save to localStorage
      saveStructureAttributeToLocalStorage(row);

      // Scroll to clicked row with delay
      setTimeout(() => {
        scrollToSelectedRow();
      }, 100);
    } catch (err) {
      console.error("Error handling UBOM structure attribute click:", err);
    }
  };

  const handleAddAttribute = () => {
    setIsAddModalOpen(true);
  };

  const handleEditAttribute = () => {
    setIsAddModalOpen(true);
  };

  const handleModalClose = () => {
    setIsAddModalOpen(false);
  };

  //handleAttributeAdded with direct refetch and better event dispatching
  const handleAttributeAdded = async () => {
    setIsAddModalOpen(false);

    // Direct refetch - this should work regardless of events
    await refetchStructureAttributes();

    // Dispatch multiple events to ensure other components are notified
    window.dispatchEvent(
      new CustomEvent("structureAttributeAdded", {
        detail: {
          sourceLevel: "attribute",
          targetLevel: "attribute",
          structureId: selectedStructureId,
          refId: selectedUbomStructureAttribute?.ref_pk_id,
          context: "ubom",
        },
      })
    );

    window.dispatchEvent(
      new CustomEvent("attributeOperationComplete", {
        detail: {
          sourceLevel: "attribute",
          targetLevel: "attribute",
          operation: "add",
          context: "ubom",
        },
      })
    );
  };

  return (
    <div className="h-full flex flex-col border-b">
      <div className="sticky top-0 z-8 h-12 border-b flex items-center">
        <Header
          title="Structure Attributes"
          isAction={true}
          isOpen={isAddModalOpen}
          onClose={handleModalClose}
          onStructureAttributeAdded={handleAttributeAdded}
          onAddClick={handleAddAttribute}
          onEditClick={handleEditAttribute}
        />
      </div>

      <div ref={tableContainerRef} className="h-[85%] overflow-y-auto">
        {isUbomAssemblySelected ? (
          selectedStructureId !== 0 ? (
            <div className="w-full h-full">
              {isUbomStructureAttributesLoading ? (
                <h1 className="flex items-center justify-center h-full text-sm text-muted-foreground italic">
                  Loading…
                </h1>
              ) : ubomStructureAttributesData &&
                ubomStructureAttributesData.length > 0 ? (
                <GlobalTable<any>
                  data={ubomStructureAttributesData}
                  columns={structureAttributeColumns}
                  onRowClick={handleRowClick}
                />
              ) : (
                <div className="flex justify-center items-center h-full">
                  <p className="text-xs text-muted-foreground mb-4">
                    No attributes found for the selected structure
                  </p>
                </div>
              )}
            </div>
          ) : (
            <h1 className="flex items-center justify-center h-full text-xs text-muted-foreground italic">
              No structure selected!
            </h1>
          )
        ) : (
          <h1 className="flex items-center justify-center h-full text-xs text-muted-foreground italic">
            No structure selected!
          </h1>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
      >
        <AlertDialogContent className="!w-[50vw] sm:!w-[80]">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              structure attribute "{attributeToDelete?.attribute_name}" and
              remove it from the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setAttributeToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-primary"
            >
              Yes, Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UbomStructureAttribute;
