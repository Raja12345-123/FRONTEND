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
//   useDeleteBomAttributeMutation,
//   useLazyGetBomAttributesQuery,
// } from "@/redux/slice/api/parts/partsApiSlice";
// import {
//   setUbomBomAttributesData,
//   setSelectedUbomBomAttribute,
// } from "@/redux/slice/state/parts/partsSlice";

// //React
// import { useEffect, useState, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import toast from "react-hot-toast";
// import { Trash2 } from "lucide-react";

// const UbomBomAttribute = () => {
//   const dispatch = useDispatch();

//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);

//   // Add ref for the table container
//   const tableContainerRef = useRef<HTMLDivElement>(null);
//   const [hasRestored, setHasRestored] = useState(false);

//   // Updated to use UBOM state variables
//   const {
//     ubomBomAttributesData,
//     isUbomBomAttributesLoading,
//     selectedUbomBom,
//     selectedUbomBomAttribute,
//     isUbomAssemblySelected,
//     structure,
//   } = useSelector((state: RootState) => state.parts);

//   // API hook for refetching
//   const [getBomAttributes] = useLazyGetBomAttributesQuery();
//   const [deleteBomAttr] = useDeleteBomAttributeMutation();

//   // ✅ Updated localStorage keys for UBOM
//   const getLocalStorageKeys = () => ({
//     selectedBomAttributeData: "selectedUbomBomAttributeData",
//   });

//   // ✅ Save BOM attribute selection to localStorage
//   const saveBomAttributeToLocalStorage = (attributeRow: any) => {
//     const keys = getLocalStorageKeys();
//     try {
//       localStorage.setItem(
//         keys.selectedBomAttributeData,
//         JSON.stringify(attributeRow)
//       );
//       console.log(
//         "💾 UBOM BOM Attribute saved to localStorage:",
//         attributeRow.attribute_name
//       );
//     } catch (error) {
//       console.error("Error saving UBOM BOM Attribute to localStorage:", error);
//     }
//   };

//   // ✅ Restore BOM attribute selection from localStorage - Updated to use UBOM state
//   const restoreBomAttributeFromLocalStorage = async () => {
//     const keys = getLocalStorageKeys();
//     const savedAttributeData = localStorage.getItem(
//       keys.selectedBomAttributeData
//     );

//     console.log(
//       "🔄 Attempting to restore UBOM BOM Attribute from localStorage:",
//       {
//         hasSavedAttribute: !!savedAttributeData,
//         hasAttributeData: !!ubomBomAttributesData?.length,
//       }
//     );

//     if (!savedAttributeData || !ubomBomAttributesData?.length) {
//       console.log("❌ Cannot restore: missing UBOM data");
//       return;
//     }

//     try {
//       const parsedAttributeData = JSON.parse(savedAttributeData);
//       const attributeId = parsedAttributeData.ref_id;

//       // Check if the saved BOM attribute still exists in current data
//       const existingAttribute = ubomBomAttributesData.find(
//         (attr: any) => Number(attr.ref_id) === Number(attributeId)
//       );

//       if (existingAttribute) {
//         // Use the fresh data from ubomBomAttributesData, not the stored data
//         dispatch(setSelectedUbomBomAttribute(existingAttribute));

//         setTimeout(() => {
//           scrollToSelectedRow();
//         }, 300);

//         console.log(
//           "✅ UBOM BOM Attribute selection restored from localStorage"
//         );
//       } else {
//         // Attribute no longer exists, clear localStorage
//         clearBomAttributeFromLocalStorage();
//         console.log("🧹 Cleared invalid UBOM BOM Attribute from localStorage");
//       }
//     } catch (error) {
//       console.error(
//         "Error parsing localStorage UBOM BOM Attribute data:",
//         error
//       );
//       clearBomAttributeFromLocalStorage();
//     }
//   };

//   // ✅ Clear BOM attribute from localStorage
//   const clearBomAttributeFromLocalStorage = () => {
//     const keys = getLocalStorageKeys();
//     localStorage.removeItem(keys.selectedBomAttributeData);
//     console.log("🧹 Cleared UBOM BOM Attribute from localStorage");
//   };

//   // ✅ Restore when ubomBomAttributesData is available and not yet restored
//   useEffect(() => {
//     if (
//       ubomBomAttributesData &&
//       ubomBomAttributesData.length > 0 &&
//       !hasRestored
//     ) {
//       const timeoutId = setTimeout(() => {
//         restoreBomAttributeFromLocalStorage();
//         setHasRestored(true);
//       }, 100);

//       return () => clearTimeout(timeoutId);
//     }
//   }, [ubomBomAttributesData, hasRestored]);

//   // ✅ Scroll to selected row function - Updated to use UBOM state
//   const scrollToSelectedRow = () => {
//     if (!tableContainerRef.current || !selectedUbomBomAttribute?.ref_id) return;

//     const attemptScroll = (attempt = 1, maxAttempts = 5) => {
//       setTimeout(() => {
//         const selectors = [
//           ".font-bold",
//           ".border-l-4",
//           `[data-attribute-id="${selectedUbomBomAttribute.ref_id}"]`,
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

//   //  Refetch BOM attributes function with correct field name and debugging
//   const refetchBomAttributes = async (id?: number) => {
//     const pid = id ?? selectedUbomBom?.part_dtl_id;

//     if (pid === undefined) {
//       console.warn("⚠️ No part ID available for refetch");
//       return;
//     }

//     try {
//       const attrs = await getBomAttributes(pid).unwrap();

//       dispatch(setUbomBomAttributesData(attrs));

//       // Also save to localStorage for persistence
//       getLocalStorageKeys();
//       localStorage.setItem("ubomBomAttributesData", JSON.stringify(attrs));
//     } catch (error) {
//       console.error("❌ Error refetching UBOM BOM attributes:", error);
//     }
//   };

//   //Auto-refresh after attribute operations with better event handling and debugging
//   useEffect(() => {
//     const refreshAttributes = async () => {
//       if (
//         selectedUbomBom?.part_dtl_id !== undefined &&
//         isUbomAssemblySelected
//       ) {
//         await refetchBomAttributes();
//       } else {
//         console.warn("❌ Conditions not met for UBOM BOM attributes refetch");
//       }
//     };

//     const handler = (e: Event) => {
//       const eventDetail = (e as CustomEvent).detail || {};
//       const { sourceLevel, targetLevel } = eventDetail;

//       // Handle both attribute-specific events and BOM-related events
//       if (
//         sourceLevel === "attribute" ||
//         targetLevel === "attribute" ||
//         sourceLevel === "part" ||
//         targetLevel === "part" ||
//         e.type === "bomAdded" ||
//         e.type === "bomUpdated"
//       ) {
//         console.log(
//           "🎯 Event matches criteria, refreshing UBOM BOM attributes"
//         );
//         refreshAttributes();
//       }
//     };

//     // Enhanced event listeners
//     window.addEventListener("bomAdded", handler);
//     window.addEventListener("bomUpdated", handler);
//     window.addEventListener("attributeOperationComplete", handler);
//     window.addEventListener("attributeAdded", handler);
//     window.addEventListener("attributeUpdated", handler);
//     window.addEventListener("attributeDeleted", handler);
//     window.addEventListener("moveOperationComplete", handler);
//     window.addEventListener("pasteOperationComplete", handler);

//     return () => {
//       window.removeEventListener("bomAdded", handler);
//       window.removeEventListener("bomUpdated", handler);
//       window.removeEventListener("attributeOperationComplete", handler);
//       window.removeEventListener("attributeAdded", handler);
//       window.removeEventListener("attributeUpdated", handler);
//       window.removeEventListener("attributeDeleted", handler);
//       window.removeEventListener("moveOperationComplete", handler);
//       window.removeEventListener("pasteOperationComplete", handler);
//     };
//   }, [
//     selectedUbomBom,
//     isUbomAssemblySelected,
//     selectedUbomBomAttribute,
//     structure,
//   ]);

//   // Enhanced selection helper to use UBOM Redux state
//   const isSelected = (row: any) => {
//     return (
//       selectedUbomBomAttribute &&
//       Number(row.ref_id) === Number(selectedUbomBomAttribute.ref_id)
//     );
//   };

//   const bomAttributeColumns: ColumnDef<any>[] = [
//     {
//       accessorKey: "ref_id",
//       header: "Ref ID",
//       cell: ({ row }) => {
//         const isRowSelected = isSelected(row.original);
//         return (
//           <div
//             className={`flex gap-2 p-1 ${
//               isRowSelected ? "font-bold border-l-4 border-primary" : ""
//             }`}
//             data-attribute-id={row.original.ref_id}
//           >
//             {row.original.ref_id || "-"}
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
//           <span className={`font-medium ${isRowSelected ? "font-bold" : ""}`}>
//             {row.original.attribute_name || "-"}
//           </span>
//         );
//       },
//     },
//     {
//       accessorKey: "description",
//       header: "Description",
//       cell: ({ row }) => {
//         const description = row.original.description;
//         const isRowSelected = isSelected(row.original);
//         return (
//           <div className="max-w-xs">
//             {description ? (
//               <span
//                 className={`text-sm text-gray-700 line-clamp-2 ${
//                   isRowSelected ? "font-bold" : ""
//                 }`}
//               >
//                 {description}
//               </span>
//             ) : (
//               <span className="text-gray-400">-</span>
//             )}
//           </div>
//         );
//       },
//     },

//     {
//       accessorKey: "ref_id",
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
//                   const res = await deleteBomAttr({
//                     part_ref_id: row.original.ref_id,
//                   }).unwrap();
//                   toast(res.status);

//                   // 2. Remove from localStorage (attributes + selected attribute)
//                   const savedData = JSON.parse(
//                     localStorage.getItem("ubomBomAttributesData") || "[]"
//                   );

//                   const updatedData = savedData.filter(
//                     (attr: any) =>
//                       Number(attr.ref_id) !== Number(row.original.ref_id)
//                   );
//                   localStorage.setItem(
//                     "ubomBomAttributesData",
//                     JSON.stringify(updatedData)
//                   );

//                   // if the deleted attribute was selected, clear it
//                   const selected = JSON.parse(
//                     localStorage.getItem("selectedUbomBomAttributeData") ||
//                       "null"
//                   );
//                   if (
//                     selected &&
//                     Number(selected.ref_id) === Number(row.original.ref_Id)
//                   ) {
//                     localStorage.removeItem("selectedUbomBomAttributeData");
//                   }

//                   // 3. Refresh redux state (so UI updates immediately)
//                   await refetchBomAttributes();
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
//       // Set selected state in Redux with UBOM action
//       dispatch(setSelectedUbomBomAttribute(row));

//       // ✅ Save to localStorage
//       saveBomAttributeToLocalStorage(row);

//       // Scroll to clicked row with delay
//       setTimeout(() => {
//         scrollToSelectedRow();
//       }, 100);
//     } catch (err) {
//       console.error("Error handling UBOM BOM attribute click:", err);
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
//     console.log("🔄 handleAttributeAdded called for UBOM BOM attributes");
//     setIsAddModalOpen(false);

//     // Direct refetch - this should work regardless of events
//     console.log("🚀 Calling refetchBomAttributes directly");
//     await refetchBomAttributes();

//     // Dispatch multiple events to ensure other components are notified
//     window.dispatchEvent(
//       new CustomEvent("attributeAdded", {
//         detail: {
//           sourceLevel: "attribute",
//           targetLevel: "attribute",
//           partId: selectedUbomBom?.part_dtl_id,
//           refId: selectedUbomBomAttribute?.ref_id,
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

//     console.log("📢 Events dispatched for UBOM BOM attribute operation");
//   };

//   return (
//     <div className="h-full flex flex-col border-b">
//       <div className="sticky top-0 z-8 h-12 border-b flex items-center">
//         <Header
//           title="BOM Attributes"
//           isAction={true}
//           isOpen={isAddModalOpen}
//           onClose={handleModalClose}
//           onBomAttributeAdded={handleAttributeAdded}
//           onAddClick={handleAddAttribute}
//           onEditClick={handleEditAttribute}
//         />
//       </div>

//       <div ref={tableContainerRef} className="h-[85%] overflow-y-auto">
//         {isUbomAssemblySelected ? (
//           selectedUbomBom !== null ? (
//             <div className="w-full h-full">
//               {isUbomBomAttributesLoading ? (
//                 <h1 className="flex justify-center items-center h-full text-sm text-muted-foreground italic">
//                   Loading...
//                 </h1>
//               ) : ubomBomAttributesData && ubomBomAttributesData.length > 0 ? (
//                 <GlobalTable<any>
//                   data={ubomBomAttributesData}
//                   columns={bomAttributeColumns}
//                   onRowClick={handleRowClick}
//                 />
//               ) : (
//                 <div className="flex justify-center items-center h-full">
//                   <p className="text-xs text-muted-foreground mb-4">
//                     No attributes found for the selected part
//                   </p>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <h1 className="flex justify-center items-center h-full text-xs text-muted-foreground italic">
//               No part selected!
//             </h1>
//           )
//         ) : (
//           <h1 className="flex justify-center items-center h-full text-xs text-muted-foreground italic">
//             No part selected!
//           </h1>
//         )}
//       </div>
//     </div>
//   );
// };

// export default UbomBomAttribute;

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
  useDeleteBomAttributeMutation,
  useLazyGetBomAttributesQuery,
} from "@/redux/slice/api/parts/partsApiSlice";
import {
  setUbomBomAttributesData,
  setSelectedUbomBomAttribute,
} from "@/redux/slice/state/parts/partsSlice";

//React
import { useEffect, useState, useRef } from "react";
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

const UbomBomAttribute = () => {
  const dispatch = useDispatch();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  // Add state for delete confirmation dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [attributeToDelete, setAttributeToDelete] = useState<any>(null);

  // Add ref for the table container
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [hasRestored, setHasRestored] = useState(false);

  // Updated to use UBOM state variables
  const {
    ubomBomAttributesData,
    isUbomBomAttributesLoading,
    selectedUbomBom,
    selectedUbomBomAttribute,
    isUbomAssemblySelected,
    structure,
  } = useSelector((state: RootState) => state.parts);

  // API hook for refetching
  const [getBomAttributes] = useLazyGetBomAttributesQuery();
  const [deleteBomAttr] = useDeleteBomAttributeMutation();

  // Updated localStorage keys for UBOM
  const getLocalStorageKeys = () => ({
    selectedBomAttributeData: "selectedUbomBomAttributeData",
  });

  // Save BOM attribute selection to localStorage
  const saveBomAttributeToLocalStorage = (attributeRow: any) => {
    const keys = getLocalStorageKeys();
    try {
      localStorage.setItem(
        keys.selectedBomAttributeData,
        JSON.stringify(attributeRow)
      );
    } catch (error) {
      console.error("Error saving UBOM BOM Attribute to localStorage:", error);
    }
  };

  //Restore BOM attribute selection from localStorage - Updated to use UBOM state
  const restoreBomAttributeFromLocalStorage = async () => {
    const keys = getLocalStorageKeys();
    const savedAttributeData = localStorage.getItem(
      keys.selectedBomAttributeData
    );

    if (!savedAttributeData || !ubomBomAttributesData?.length) {
      return;
    }

    try {
      const parsedAttributeData = JSON.parse(savedAttributeData);
      const attributeId = parsedAttributeData.ref_id;

      // Check if the saved BOM attribute still exists in current data
      const existingAttribute = ubomBomAttributesData.find(
        (attr: any) => Number(attr.ref_id) === Number(attributeId)
      );

      if (existingAttribute) {
        // Use the fresh data from ubomBomAttributesData, not the stored data
        dispatch(setSelectedUbomBomAttribute(existingAttribute));

        setTimeout(() => {
          scrollToSelectedRow();
        }, 300);
      } else {
        clearBomAttributeFromLocalStorage();
      }
    } catch (error) {
      console.error(
        "Error parsing localStorage UBOM BOM Attribute data:",
        error
      );
      clearBomAttributeFromLocalStorage();
    }
  };

  //Clear BOM attribute from localStorage
  const clearBomAttributeFromLocalStorage = () => {
    const keys = getLocalStorageKeys();
    localStorage.removeItem(keys.selectedBomAttributeData);
  };

  // Restore when ubomBomAttributesData is available and not yet restored
  useEffect(() => {
    if (
      ubomBomAttributesData &&
      ubomBomAttributesData.length > 0 &&
      !hasRestored
    ) {
      const timeoutId = setTimeout(() => {
        restoreBomAttributeFromLocalStorage();
        setHasRestored(true);
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [ubomBomAttributesData, hasRestored]);

  // Scroll to selected row function - Updated to use UBOM state
  const scrollToSelectedRow = () => {
    if (!tableContainerRef.current || !selectedUbomBomAttribute?.ref_id) return;

    const attemptScroll = (attempt = 1, maxAttempts = 5) => {
      setTimeout(() => {
        const selectors = [
          ".font-bold",
          ".border-l-4",
          `[data-attribute-id="${selectedUbomBomAttribute.ref_id}"]`,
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

  //  Refetch BOM attributes function with correct field name and debugging
  const refetchBomAttributes = async (id?: number) => {
    const pid = id ?? selectedUbomBom?.part_dtl_id;

    if (pid === undefined) {
      console.warn("⚠️ No part ID available for refetch");
      return;
    }

    try {
      const attrs = await getBomAttributes(pid).unwrap();

      dispatch(setUbomBomAttributesData(attrs));

      // Also save to localStorage for persistence
      getLocalStorageKeys();
      localStorage.setItem("ubomBomAttributesData", JSON.stringify(attrs));
    } catch (error) {
      console.error("❌ Error refetching UBOM BOM attributes:", error);
    }
  };

  //Auto-refresh after attribute operations with better event handling and debugging
  useEffect(() => {
    const refreshAttributes = async () => {
      if (
        selectedUbomBom?.part_dtl_id !== undefined &&
        isUbomAssemblySelected
      ) {
        await refetchBomAttributes();
      } else {
        console.warn("❌ Conditions not met for UBOM BOM attributes refetch");
      }
    };

    const handler = (e: Event) => {
      const eventDetail = (e as CustomEvent).detail || {};
      const { sourceLevel, targetLevel } = eventDetail;

      // Handle both attribute-specific events and BOM-related events
      if (
        sourceLevel === "attribute" ||
        targetLevel === "attribute" ||
        sourceLevel === "part" ||
        targetLevel === "part" ||
        e.type === "bomAdded" ||
        e.type === "bomUpdated"
      ) {
        refreshAttributes();
      }
    };

    // Enhanced event listeners
    window.addEventListener("bomAdded", handler);
    window.addEventListener("bomUpdated", handler);
    window.addEventListener("attributeOperationComplete", handler);
    window.addEventListener("attributeAdded", handler);
    window.addEventListener("attributeUpdated", handler);
    window.addEventListener("attributeDeleted", handler);
    window.addEventListener("moveOperationComplete", handler);
    window.addEventListener("pasteOperationComplete", handler);

    return () => {
      window.removeEventListener("bomAdded", handler);
      window.removeEventListener("bomUpdated", handler);
      window.removeEventListener("attributeOperationComplete", handler);
      window.removeEventListener("attributeAdded", handler);
      window.removeEventListener("attributeUpdated", handler);
      window.removeEventListener("attributeDeleted", handler);
      window.removeEventListener("moveOperationComplete", handler);
      window.removeEventListener("pasteOperationComplete", handler);
    };
  }, [
    selectedUbomBom,
    isUbomAssemblySelected,
    selectedUbomBomAttribute,
    structure,
  ]);

  // Enhanced selection helper to use UBOM Redux state
  const isSelected = (row: any) => {
    return (
      selectedUbomBomAttribute &&
      Number(row.ref_id) === Number(selectedUbomBomAttribute.ref_id)
    );
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    if (!attributeToDelete) return;

    try {
      const res = await deleteBomAttr({
        part_ref_id: attributeToDelete.ref_id,
      }).unwrap();

      toast.success(res.status || "Attribute deleted successfully");

      // 2. Remove from localStorage (attributes + selected attribute)
      const savedData = JSON.parse(
        localStorage.getItem("ubomBomAttributesData") || "[]"
      );

      const updatedData = savedData.filter(
        (attr: any) => Number(attr.ref_id) !== Number(attributeToDelete.ref_id)
      );
      localStorage.setItem(
        "ubomBomAttributesData",
        JSON.stringify(updatedData)
      );

      // if the deleted attribute was selected, clear it
      const selected = JSON.parse(
        localStorage.getItem("selectedUbomBomAttributeData") || "null"
      );
      if (
        selected &&
        Number(selected.ref_id) === Number(attributeToDelete.ref_id)
      ) {
        localStorage.removeItem("selectedUbomBomAttributeData");
      }

      // 3. Refresh redux state (so UI updates immediately)
      await refetchBomAttributes();
    } catch (error) {
      toast.error("Failed to delete attribute");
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

  const bomAttributeColumns: ColumnDef<any>[] = [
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
            data-attribute-id={row.original.ref_id}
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
      accessorKey: "description",
      header: "Description",
      cell: ({ row }) => {
        const description = row.original.description;
        const isRowSelected = isSelected(row.original);
        return (
          <div className="flex items-center h-10 max-w-xs">
            {description ? (
              <span
                className={`text-xs text-gray-700 line-clamp-2 ${
                  isRowSelected ? "font-bold" : ""
                }`}
              >
                {description}
              </span>
            ) : (
              <span className="text-gray-400 text-xs">-</span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "ref_id",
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
      // Set selected state in Redux with UBOM action
      dispatch(setSelectedUbomBomAttribute(row));

      // ✅ Save to localStorage
      saveBomAttributeToLocalStorage(row);

      // Scroll to clicked row with delay
      setTimeout(() => {
        scrollToSelectedRow();
      }, 100);
    } catch (err) {
      console.error("Error handling UBOM BOM attribute click:", err);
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

    await refetchBomAttributes();

    // Dispatch multiple events to ensure other components are notified
    window.dispatchEvent(
      new CustomEvent("attributeAdded", {
        detail: {
          sourceLevel: "attribute",
          targetLevel: "attribute",
          partId: selectedUbomBom?.part_dtl_id,
          refId: selectedUbomBomAttribute?.ref_id,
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
          title="BOM Attributes"
          isAction={true}
          isOpen={isAddModalOpen}
          onClose={handleModalClose}
          onBomAttributeAdded={handleAttributeAdded}
          onAddClick={handleAddAttribute}
          onEditClick={handleEditAttribute}
        />
      </div>

      <div ref={tableContainerRef} className="h-[85%] overflow-y-auto">
        {isUbomAssemblySelected ? (
          selectedUbomBom !== null ? (
            <div className="w-full h-full">
              {isUbomBomAttributesLoading ? (
                <h1 className="flex justify-center items-center h-full text-sm text-muted-foreground italic">
                  Loading...
                </h1>
              ) : ubomBomAttributesData && ubomBomAttributesData.length > 0 ? (
                <GlobalTable<any>
                  data={ubomBomAttributesData}
                  columns={bomAttributeColumns}
                  onRowClick={handleRowClick}
                />
              ) : (
                <div className="flex justify-center items-center h-full">
                  <p className="text-xs text-muted-foreground mb-4">
                    No attributes found for the selected part
                  </p>
                </div>
              )}
            </div>
          ) : (
            <h1 className="flex justify-center items-center h-full text-xs text-muted-foreground italic">
              No part selected!
            </h1>
          )
        ) : (
          <h1 className="flex justify-center items-center h-full text-xs text-muted-foreground italic">
            No part selected!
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
              attribute "{attributeToDelete?.attribute_name}" and remove it from
              the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setAttributeToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-primary "
            >
              Yes, Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UbomBomAttribute;
