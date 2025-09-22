// //Global Components
// import GlobalTable from "@/components/core/table";

// //Components
// import Header from "../../../../../../components/header";

// //Table
// import { ColumnDef } from "@tanstack/react-table";

// //Redux
// import { useSelector, useDispatch } from "react-redux";
// import { RootState } from "@/redux/store/store";
// import {
//   useDeleteBomAttributeMutation,
//   useLazyGetBomAttributesQuery,
// } from "@/redux/slice/api/parts/partsApiSlice";
// import {
//   setBomAttributesData,
//   setSelectedBomAttribute,
// } from "@/redux/slice/state/parts/partsSlice";

// //React
// import { useEffect, useState, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import { Trash2 } from "lucide-react";
// import toast from "react-hot-toast";

// const FertListBomAttribute = () => {
//   const dispatch = useDispatch();

//   const tableContainerRef = useRef<HTMLDivElement>(null);
//   const [hasRestored, setHasRestored] = useState(false);

//   const {
//     bomAttributesData,
//     isBomAttributesLoading,
//     selectedBom,
//     selectedBomAttribute,
//     isAssemblySelected,
//     structure,
//   } = useSelector((state: RootState) => state.parts);

//   // API Call
//   const [getBomAttributes] = useLazyGetBomAttributesQuery();
//   const [deleteBomAttr] = useDeleteBomAttributeMutation();

//   //localStorage keys helper
//   const getLocalStorageKeys = () => ({
//     selectedBomAttributeData: "selectedBomAttributeData",
//   });

//   //Save BOM attribute selection to localStorage
//   const saveBomAttributeToLocalStorage = (attributeRow: any) => {
//     const keys = getLocalStorageKeys();
//     try {
//       localStorage.setItem(
//         keys.selectedBomAttributeData,
//         JSON.stringify(attributeRow)
//       );
//     } catch (error) {
//       console.error("Error saving BOM Attribute to localStorage:", error);
//     }
//   };

//   //Restore BOM attribute selection from localStorage
//   const restoreBomAttributeFromLocalStorage = async () => {
//     const keys = getLocalStorageKeys();
//     const savedAttributeData = localStorage.getItem(
//       keys.selectedBomAttributeData
//     );

//     if (!savedAttributeData || !bomAttributesData?.length) {
//       console.log("Cannot restore: missing data");
//       return;
//     }

//     try {
//       const parsedAttributeData = JSON.parse(savedAttributeData);
//       const attributeId = parsedAttributeData.ref_id;

//       // Check if the saved BOM attribute still exists in current data
//       const existingAttribute = bomAttributesData.find(
//         (attr: any) => Number(attr.ref_id) === Number(attributeId)
//       );

//       if (existingAttribute) {
//         // Use the fresh data from bomAttributesData, not the stored data
//         dispatch(setSelectedBomAttribute(existingAttribute));

//         setTimeout(() => {
//           scrollToSelectedRow();
//         }, 300);
//       } else {
//         // Attribute no longer exists, clear localStorage
//         clearBomAttributeFromLocalStorage();
//       }
//     } catch (error) {
//       clearBomAttributeFromLocalStorage();
//     }
//   };

//   //Clear BOM attribute from localStorage
//   const clearBomAttributeFromLocalStorage = () => {
//     const keys = getLocalStorageKeys();
//     localStorage.removeItem(keys.selectedBomAttributeData);
//   };

//   //Restore when bomAttributesData is available
//   useEffect(() => {
//     if (bomAttributesData && bomAttributesData.length > 0 && !hasRestored) {
//       const timeoutId = setTimeout(() => {
//         restoreBomAttributeFromLocalStorage();
//         setHasRestored(true);
//       }, 100);

//       return () => clearTimeout(timeoutId);
//     }
//   }, [bomAttributesData, hasRestored]);

//   //Scroll to selected row function
//   const scrollToSelectedRow = () => {
//     if (!tableContainerRef.current || !selectedBomAttribute?.ref_id) return;

//     const attemptScroll = (attempt = 1, maxAttempts = 5) => {
//       setTimeout(() => {
//         const selectors = [
//           ".font-bold",
//           ".border-l-4",
//           `[data-attribute-id="${selectedBomAttribute.ref_id}"]`,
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

//   // Refetch BOM attributes function
//   const refetchBomAttributes = async (id?: number) => {
//     const pid = id ?? selectedBom?.prt_dtl_id;
//     if (pid === undefined) return;

//     try {
//       const attrs = await getBomAttributes(pid).unwrap();
//       dispatch(setBomAttributesData(attrs));
//     } catch (error) {
//       console.error("Error refetching BOM attributes:", error);
//     }
//   };

//   // Auto-refresh after attribute operations
//   useEffect(() => {
//     const refreshAttributes = async () => {
//       if (selectedBom?.prt_dtl_id !== undefined && isAssemblySelected) {
//         await refetchBomAttributes();
//       }
//     };

//     const handler = (e: Event) => {
//       const { sourceLevel, targetLevel } = (e as CustomEvent).detail;
//       if (sourceLevel === "attribute" || targetLevel === "attribute") {
//         refreshAttributes();
//       }
//     };

//     window.addEventListener("attributeOperationComplete", handler);
//     window.addEventListener("attributeAdded", handler);
//     window.addEventListener("attributeUpdated", handler);
//     window.addEventListener("attributeDeleted", handler);

//     return () => {
//       window.removeEventListener("attributeOperationComplete", handler);
//       window.removeEventListener("attributeAdded", handler);
//       window.removeEventListener("attributeUpdated", handler);
//       window.removeEventListener("attributeDeleted", handler);
//     };
//   }, [selectedBom, isAssemblySelected, selectedBomAttribute, structure]);

//   // Enhanced selection helper to use Redux state
//   const isSelected = (row: any) => {
//     return (
//       selectedBomAttribute &&
//       Number(row.ref_id) === Number(selectedBomAttribute.ref_id)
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
//             data-attribute-id={row.original.ref_id} // ✅ Added data attribute for scrolling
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
//                     part_ref_id: row.original.part_ref_id,
//                   }).unwrap();
//                   // ✅ Update Redux state
//                   const updatedAttributes = bomAttributesData.filter(
//                     (attr: any) =>
//                       Number(attr.part_ref_id) !==
//                       Number(row.original.part_ref_id)
//                   );
//                   dispatch(setBomAttributesData(updatedAttributes));
//                   toast.success(res.status || "Attribute deleted successfully");
//                 } catch (error) {
//                   toast.error("Failed to delete attribute");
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

//   // ✅ Enhanced row click handler with localStorage persistence
//   const handleRowClick = async (row: any) => {
//     try {
//       // Set selected state in Redux
//       dispatch(setSelectedBomAttribute(row));

//       // ✅ Save to localStorage
//       saveBomAttributeToLocalStorage(row);

//       // Scroll to clicked row with delay
//       setTimeout(() => {
//         scrollToSelectedRow();
//       }, 100);
//     } catch (err) {
//       console.error("Error handling BOM attribute click:", err);
//     }
//   };

//   return (
//     <div className="h-full flex flex-col border-b">
//       <div className="sticky top-0 z-8 h-12 border-b flex items-center">
//         <Header title="BOM Attributes" />
//       </div>

//       <div ref={tableContainerRef} className="h-[85%] overflow-y-auto">
//         {isAssemblySelected ? (
//           selectedBom !== null ? (
//             <div className="w-full h-full">
//               {isBomAttributesLoading ? (
//                 <h1 className="flex justify-center items-center h-full text-sm text-muted-foreground italic">
//                   Loading...
//                 </h1>
//               ) : bomAttributesData && bomAttributesData.length > 0 ? (
//                 <GlobalTable<any>
//                   data={bomAttributesData}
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

// export default FertListBomAttribute;

//Global Components
import GlobalTable from "@/components/core/table";

//Components
import Header from "../../../../../../components/header";

//Table
import { ColumnDef } from "@tanstack/react-table";

//Redux
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store/store";
import {
  useDeleteBomAttributeMutation,
  useLazyGetBomAttributesQuery,
} from "@/redux/slice/api/parts/partsApiSlice";
import {
  setBomAttributesData,
  setSelectedBomAttribute,
} from "@/redux/slice/state/parts/partsSlice";

//React
import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";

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

const FertListBomAttribute = () => {
  const dispatch = useDispatch();

  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [hasRestored, setHasRestored] = useState(false);

  // Add state for delete confirmation dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [attributeToDelete, setAttributeToDelete] = useState<any>(null);

  const {
    bomAttributesData,
    isBomAttributesLoading,
    selectedBom,
    selectedBomAttribute,
    isAssemblySelected,
    structure,
  } = useSelector((state: RootState) => state.parts);

  // API Call
  const [getBomAttributes] = useLazyGetBomAttributesQuery();
  const [deleteBomAttr] = useDeleteBomAttributeMutation();

  //localStorage keys helper
  const getLocalStorageKeys = () => ({
    selectedBomAttributeData: "selectedBomAttributeData",
  });

  //Save BOM attribute selection to localStorage
  const saveBomAttributeToLocalStorage = (attributeRow: any) => {
    const keys = getLocalStorageKeys();
    try {
      localStorage.setItem(
        keys.selectedBomAttributeData,
        JSON.stringify(attributeRow)
      );
    } catch (error) {
      console.error("Error saving BOM Attribute to localStorage:", error);
    }
  };

  //Restore BOM attribute selection from localStorage
  const restoreBomAttributeFromLocalStorage = async () => {
    const keys = getLocalStorageKeys();
    const savedAttributeData = localStorage.getItem(
      keys.selectedBomAttributeData
    );

    if (!savedAttributeData || !bomAttributesData?.length) {
      console.log("Cannot restore: missing data");
      return;
    }

    try {
      const parsedAttributeData = JSON.parse(savedAttributeData);
      const attributeId = parsedAttributeData.ref_id;

      // Check if the saved BOM attribute still exists in current data
      const existingAttribute = bomAttributesData.find(
        (attr: any) => Number(attr.ref_id) === Number(attributeId)
      );

      if (existingAttribute) {
        // Use the fresh data from bomAttributesData, not the stored data
        dispatch(setSelectedBomAttribute(existingAttribute));

        setTimeout(() => {
          scrollToSelectedRow();
        }, 300);
      } else {
        // Attribute no longer exists, clear localStorage
        clearBomAttributeFromLocalStorage();
      }
    } catch (error) {
      clearBomAttributeFromLocalStorage();
    }
  };

  //Clear BOM attribute from localStorage
  const clearBomAttributeFromLocalStorage = () => {
    const keys = getLocalStorageKeys();
    localStorage.removeItem(keys.selectedBomAttributeData);
  };

  //Restore when bomAttributesData is available
  useEffect(() => {
    if (bomAttributesData && bomAttributesData.length > 0 && !hasRestored) {
      const timeoutId = setTimeout(() => {
        restoreBomAttributeFromLocalStorage();
        setHasRestored(true);
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [bomAttributesData, hasRestored]);

  //Scroll to selected row function
  const scrollToSelectedRow = () => {
    if (!tableContainerRef.current || !selectedBomAttribute?.ref_id) return;

    const attemptScroll = (attempt = 1, maxAttempts = 5) => {
      setTimeout(() => {
        const selectors = [
          ".font-bold",
          ".border-l-4",
          `[data-attribute-id="${selectedBomAttribute.ref_id}"]`,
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

  // Refetch BOM attributes function
  const refetchBomAttributes = async (id?: number) => {
    const pid = id ?? selectedBom?.prt_dtl_id;
    if (pid === undefined) return;

    try {
      const attrs = await getBomAttributes(pid).unwrap();
      dispatch(setBomAttributesData(attrs));
    } catch (error) {
      console.error("Error refetching BOM attributes:", error);
    }
  };

  // Auto-refresh after attribute operations
  useEffect(() => {
    const refreshAttributes = async () => {
      if (selectedBom?.prt_dtl_id !== undefined && isAssemblySelected) {
        await refetchBomAttributes();
      }
    };

    const handler = (e: Event) => {
      const { sourceLevel, targetLevel } = (e as CustomEvent).detail;
      if (sourceLevel === "attribute" || targetLevel === "attribute") {
        refreshAttributes();
      }
    };

    window.addEventListener("attributeOperationComplete", handler);
    window.addEventListener("attributeAdded", handler);
    window.addEventListener("attributeUpdated", handler);
    window.addEventListener("attributeDeleted", handler);

    return () => {
      window.removeEventListener("attributeOperationComplete", handler);
      window.removeEventListener("attributeAdded", handler);
      window.removeEventListener("attributeUpdated", handler);
      window.removeEventListener("attributeDeleted", handler);
    };
  }, [selectedBom, isAssemblySelected, selectedBomAttribute, structure]);

  // Enhanced selection helper to use Redux state
  const isSelected = (row: any) => {
    return (
      selectedBomAttribute &&
      Number(row.ref_id) === Number(selectedBomAttribute.ref_id)
    );
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    if (!attributeToDelete) return;

    try {
      const res = await deleteBomAttr({
        part_ref_id: attributeToDelete.part_ref_id,
      }).unwrap();

      // ✅ Update Redux state
      const updatedAttributes = bomAttributesData.filter(
        (attr: any) =>
          Number(attr.part_ref_id) !== Number(attributeToDelete.part_ref_id)
      );
      dispatch(setBomAttributesData(updatedAttributes));

      toast.success(res.status || "Attribute deleted successfully");
    } catch (error) {
      toast.error("Failed to delete attribute");
      console.log(error);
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

  // ✅ Enhanced row click handler with localStorage persistence
  const handleRowClick = async (row: any) => {
    try {
      // Set selected state in Redux
      dispatch(setSelectedBomAttribute(row));

      // ✅ Save to localStorage
      saveBomAttributeToLocalStorage(row);

      // Scroll to clicked row with delay
      setTimeout(() => {
        scrollToSelectedRow();
      }, 100);
    } catch (err) {
      console.error("Error handling BOM attribute click:", err);
    }
  };

  return (
    <div className="h-full flex flex-col border-b">
      <div className="sticky top-0 z-8 h-12 border-b flex items-center">
        <Header title="BOM Attributes" />
      </div>

      <div ref={tableContainerRef} className="h-[85%] overflow-y-auto">
        {isAssemblySelected ? (
          selectedBom !== null ? (
            <div className="w-full h-full">
              {isBomAttributesLoading ? (
                <h1 className="flex justify-center items-center h-full text-sm text-muted-foreground italic">
                  Loading...
                </h1>
              ) : bomAttributesData && bomAttributesData.length > 0 ? (
                <GlobalTable<any>
                  data={bomAttributesData}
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

export default FertListBomAttribute;
