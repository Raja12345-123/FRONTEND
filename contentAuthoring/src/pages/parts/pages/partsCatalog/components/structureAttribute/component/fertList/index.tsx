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
//   setBomAttributesData,
//   setSelectedStructureAttribute,
// } from "@/redux/slice/state/parts/partsSlice";

// //React
// import { useState, useEffect, useRef } from "react";
// import { Button } from "@/components/ui/button";
// import { Trash2 } from "lucide-react";
// import { useDeleteStructureAttributeMutation } from "@/redux/slice/api/parts/partsApiSlice";
// import toast from "react-hot-toast";

// const FertListStructureAttribute = () => {
//   const dispatch = useDispatch();

//   // Add ref for the table container
//   const tableContainerRef = useRef<HTMLDivElement>(null);
//   const [hasRestored, setHasRestored] = useState(false);

//   const {
//     structureAttributesData,
//     isStructureAttributesLoading,
//     selectedStructureAttribute,
//     isAssemblySelected,
//     structure,
//   } = useSelector((state: RootState) => state.parts);

//   const [deleteStructureAttribute] = useDeleteStructureAttributeMutation();

//   // Get structure ID from the structure state
//   const selectedStructureId = structure?.assembly?.assembly_id || 0;

//   // ✅ localStorage keys helper
//   const getLocalStorageKeys = () => ({
//     selectedStructureAttributeData: "selectedStructureAttributeData",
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
//         "💾 Structure Attribute saved to localStorage:",
//         attributeRow.attribute_name
//       );
//     } catch (error) {
//       console.error("Error saving Structure Attribute to localStorage:", error);
//     }
//   };

//   // ✅ Restore structure attribute selection from localStorage
//   const restoreStructureAttributeFromLocalStorage = async () => {
//     const keys = getLocalStorageKeys();
//     const savedAttributeData = localStorage.getItem(
//       keys.selectedStructureAttributeData
//     );

//     console.log(
//       "🔄 Attempting to restore Structure Attribute from localStorage:",
//       {
//         hasSavedAttribute: !!savedAttributeData,
//         hasAttributeData: !!structureAttributesData?.length,
//       }
//     );

//     if (!savedAttributeData || !structureAttributesData?.length) {
//       console.log("❌ Cannot restore: missing data");
//       return;
//     }

//     try {
//       const parsedAttributeData = JSON.parse(savedAttributeData);
//       const attributeId = parsedAttributeData.ref_pk_id;

//       // Check if the saved structure attribute still exists in current data
//       const existingAttribute = structureAttributesData.find(
//         (attr: any) => Number(attr.ref_pk_id) === Number(attributeId)
//       );

//       if (existingAttribute) {
//         // Use the fresh data from structureAttributesData, not the stored data
//         dispatch(setSelectedStructureAttribute(existingAttribute));

//         setTimeout(() => {
//           scrollToSelectedRow();
//         }, 300);

//         console.log(
//           "✅ Structure Attribute selection restored from localStorage"
//         );
//       } else {
//         // Attribute no longer exists, clear localStorage
//         clearStructureAttributeFromLocalStorage();
//         console.log("🧹 Cleared invalid Structure Attribute from localStorage");
//       }
//     } catch (error) {
//       console.error(
//         "Error parsing localStorage Structure Attribute data:",
//         error
//       );
//       clearStructureAttributeFromLocalStorage();
//     }
//   };

//   // ✅ Clear structure attribute from localStorage
//   const clearStructureAttributeFromLocalStorage = () => {
//     const keys = getLocalStorageKeys();
//     localStorage.removeItem(keys.selectedStructureAttributeData);
//     console.log("🧹 Cleared Structure Attribute from localStorage");
//   };

//   // ✅ Restore when structureAttributesData is available and not yet restored
//   useEffect(() => {
//     if (
//       structureAttributesData &&
//       structureAttributesData.length > 0 &&
//       !hasRestored
//     ) {
//       const timeoutId = setTimeout(() => {
//         restoreStructureAttributeFromLocalStorage();
//         setHasRestored(true);
//       }, 100);

//       return () => clearTimeout(timeoutId);
//     }
//   }, [structureAttributesData, hasRestored]);

//   // ✅ Scroll to selected row function
//   const scrollToSelectedRow = () => {
//     if (!tableContainerRef.current || !selectedStructureAttribute?.ref_pk_id)
//       return;

//     const attemptScroll = (attempt = 1, maxAttempts = 5) => {
//       setTimeout(() => {
//         const selectors = [
//           ".font-bold",
//           ".border-l-4",
//           `[data-attribute-id="${selectedStructureAttribute.ref_pk_id}"]`,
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

//   // Enhanced selection helper to use Redux state - USING ref_pk_id
//   const isSelected = (row: any) => {
//     return (
//       selectedStructureAttribute &&
//       Number(row.ref_pk_id) === Number(selectedStructureAttribute.ref_pk_id)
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
//             data-attribute-id={row.original.ref_pk_id} // ✅ Added data attribute for scrolling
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
//       accessorKey: "file_name",
//       header: "File Name",
//       cell: ({ row }) => {
//         const isRowSelected = isSelected(row.original);
//         return (
//           <span className={`block p-1 ${isRowSelected ? "font-bold" : ""}`}>
//             {row.original.file_name ?? "-"}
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
//           <div className="flex">
//             <span className={`block p-1 ${isRowSelected ? "font-bold" : ""}`}>
//               {row.original.entity_level || "-"}
//             </span>
//           </div>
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
//                 const selectedAssemblyData = JSON.parse(
//                   localStorage.getItem("selectedAssemblyData") || "null"
//                 );
//                 console.log(selectedAssemblyData);
//                 try {
//                   const res = await deleteStructureAttribute({
//                     context: "fert",
//                     id_1: selectedAssemblyData.assembly_id, //structure id
//                     id_2: row.original.ref_pk_id, // ref id
//                     cascade: true,
//                   }).unwrap();

//                   const updatedData = structureAttributesData.filter(
//                     (attr: any) =>
//                       Number(attr.ref_pk_id) !== Number(row.original.ref_pk_id)
//                   );

//                   dispatch(setBomAttributesData(updatedData));

//                   toast.success(
//                     res.status || "Structure Attribute deleted successfully"
//                   );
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
//       // Update Redux state
//       dispatch(setSelectedStructureAttribute(row));

//       // ✅ Save to localStorage
//       saveStructureAttributeToLocalStorage(row);

//       // Scroll to clicked row with delay
//       setTimeout(() => {
//         scrollToSelectedRow();
//       }, 100);
//     } catch (err) {
//       console.error("Error handling structure attribute click:", err);
//     }
//   };

//   return (
//     <div className="h-full flex flex-col border-b">
//       <div className="sticky top-0 z-8 h-12 border-b flex items-center">
//         <Header title="Structure Attributes" />
//       </div>

//       <div ref={tableContainerRef} className="h-[85%] overflow-y-auto">
//         {isAssemblySelected ? (
//           selectedStructureId !== 0 ? (
//             <div className="w-full h-full">
//               {isStructureAttributesLoading ? (
//                 <h1 className="flex items-center justify-center h-full text-sm text-muted-foreground italic">
//                   Loading…
//                 </h1>
//               ) : structureAttributesData &&
//                 structureAttributesData.length > 0 ? (
//                 <GlobalTable<any>
//                   data={structureAttributesData}
//                   columns={structureAttributeColumns}
//                   onRowClick={handleRowClick}
//                 />
//               ) : (
//                 <div className="flex justify-center items-center h-full">
//                   <p className="text-xs text-muted-foreground mb-4">
//                     No attributes found for the selected assembly
//                   </p>
//                 </div>
//               )}
//             </div>
//           ) : (
//             <h1 className="flex items-center justify-center h-full text-xs text-muted-foreground italic">
//               No assembly selected!
//             </h1>
//           )
//         ) : (
//           <h1 className="flex items-center justify-center h-full text-xs text-muted-foreground italic">
//             No assembly selected!
//           </h1>
//         )}
//       </div>
//     </div>
//   );
// };

// export default FertListStructureAttribute;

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
  setBomAttributesData,
  setSelectedStructureAttribute,
  // setStructureAttributesData,
} from "@/redux/slice/state/parts/partsSlice";

//React
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useDeleteStructureAttributeMutation } from "@/redux/slice/api/parts/partsApiSlice";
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

const FertListStructureAttribute = () => {
  const dispatch = useDispatch();

  // Add ref for the table container
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [hasRestored, setHasRestored] = useState(false);

  // Add state for delete confirmation dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [attributeToDelete, setAttributeToDelete] = useState<any>(null);

  const {
    structureAttributesData,
    isStructureAttributesLoading,
    selectedStructureAttribute,
    isAssemblySelected,
    structure,
  } = useSelector((state: RootState) => state.parts);

  const [deleteStructureAttribute] = useDeleteStructureAttributeMutation();

  // Get structure ID from the structure state
  const selectedStructureId = structure?.assembly?.assembly_id || 0;

  //localStorage keys helper
  const getLocalStorageKeys = () => ({
    selectedStructureAttributeData: "selectedStructureAttributeData",
  });

  //Save structure attribute selection to localStorage
  const saveStructureAttributeToLocalStorage = (attributeRow: any) => {
    const keys = getLocalStorageKeys();
    try {
      localStorage.setItem(
        keys.selectedStructureAttributeData,
        JSON.stringify(attributeRow)
      );
    } catch (error) {
      console.error("Error saving Structure Attribute to localStorage:", error);
    }
  };

  //Restore structure attribute selection from localStorage
  const restoreStructureAttributeFromLocalStorage = async () => {
    const keys = getLocalStorageKeys();
    const savedAttributeData = localStorage.getItem(
      keys.selectedStructureAttributeData
    );

    if (!savedAttributeData || !structureAttributesData?.length) {
      return;
    }

    try {
      const parsedAttributeData = JSON.parse(savedAttributeData);
      const attributeId = parsedAttributeData.ref_pk_id;

      // Check if the saved structure attribute still exists in current data
      const existingAttribute = structureAttributesData.find(
        (attr: any) => Number(attr.ref_pk_id) === Number(attributeId)
      );

      if (existingAttribute) {
        // Use the fresh data from structureAttributesData, not the stored data
        dispatch(setSelectedStructureAttribute(existingAttribute));

        setTimeout(() => {
          scrollToSelectedRow();
        }, 300);
      } else {
        // Attribute no longer exists, clear localStorage
        clearStructureAttributeFromLocalStorage();
      }
    } catch (error) {
      console.error(
        "Error parsing localStorage Structure Attribute data:",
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

  //Restore when structureAttributesData is available and not yet restored
  useEffect(() => {
    if (
      structureAttributesData &&
      structureAttributesData.length > 0 &&
      !hasRestored
    ) {
      const timeoutId = setTimeout(() => {
        restoreStructureAttributeFromLocalStorage();
        setHasRestored(true);
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [structureAttributesData, hasRestored]);

  // ✅ Scroll to selected row function
  const scrollToSelectedRow = () => {
    if (!tableContainerRef.current || !selectedStructureAttribute?.ref_pk_id)
      return;

    const attemptScroll = (attempt = 1, maxAttempts = 5) => {
      setTimeout(() => {
        const selectors = [
          ".font-bold",
          ".border-l-4",
          `[data-attribute-id="${selectedStructureAttribute.ref_pk_id}"]`,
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

  // Enhanced selection helper to use Redux state - USING ref_pk_id
  const isSelected = (row: any) => {
    return (
      selectedStructureAttribute &&
      Number(row.ref_pk_id) === Number(selectedStructureAttribute.ref_pk_id)
    );
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    if (!attributeToDelete) return;

    const selectedAssemblyData = JSON.parse(
      localStorage.getItem("selectedAssemblyData") || "null"
    );

    try {
      const res = await deleteStructureAttribute({
        context: "fert",
        id_1: selectedAssemblyData.assembly_id, //structure id
        id_2: attributeToDelete.ref_pk_id, // ref id
        cascade: true,
      }).unwrap();

      const updatedData = structureAttributesData.filter(
        (attr: any) =>
          Number(attr.ref_pk_id) !== Number(attributeToDelete.ref_pk_id)
      );

      dispatch(setBomAttributesData(updatedData));

      toast.success(res.status || "Structure Attribute deleted successfully");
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
      accessorKey: "file_name",
      header: "File Name",
      cell: ({ row }) => {
        const isRowSelected = isSelected(row.original);
        return (
          <div className="flex items-center h-10">
            <span className={`text-sm ${isRowSelected ? "font-bold" : ""}`}>
              {row.original.file_name ?? "-"}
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

  // ✅ Enhanced row click handler with localStorage persistence
  const handleRowClick = async (row: any) => {
    try {
      // Update Redux state
      dispatch(setSelectedStructureAttribute(row));

      // ✅ Save to localStorage
      saveStructureAttributeToLocalStorage(row);

      // Scroll to clicked row with delay
      setTimeout(() => {
        scrollToSelectedRow();
      }, 100);
    } catch (err) {
      console.error("Error handling structure attribute click:", err);
    }
  };

  return (
    <div className="h-full flex flex-col border-b">
      <div className="sticky top-0 z-8 h-12 border-b flex items-center">
        <Header title="Structure Attributes" />
      </div>

      <div ref={tableContainerRef} className="h-[85%] overflow-y-auto">
        {isAssemblySelected ? (
          selectedStructureId !== 0 ? (
            <div className="w-full h-full">
              {isStructureAttributesLoading ? (
                <h1 className="flex items-center justify-center h-full text-sm text-muted-foreground italic">
                  Loading…
                </h1>
              ) : structureAttributesData &&
                structureAttributesData.length > 0 ? (
                <GlobalTable<any>
                  data={structureAttributesData}
                  columns={structureAttributeColumns}
                  onRowClick={handleRowClick}
                />
              ) : (
                <div className="flex justify-center items-center h-full">
                  <p className="text-xs text-muted-foreground mb-4">
                    No attributes found for the selected assembly
                  </p>
                </div>
              )}
            </div>
          ) : (
            <h1 className="flex items-center justify-center h-full text-xs text-muted-foreground italic">
              No assembly selected!
            </h1>
          )
        ) : (
          <h1 className="flex items-center justify-center h-full text-xs text-muted-foreground italic">
            No assembly selected!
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

export default FertListStructureAttribute;
