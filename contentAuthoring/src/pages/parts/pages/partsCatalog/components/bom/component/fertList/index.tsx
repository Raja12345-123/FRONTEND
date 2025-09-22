// import { useEffect, useRef, useState } from "react";

// //Global Components
// import GlobalTable from "@/components/core/table";

// //Components
// import Header from "../../../../../../components/header";

// //Table
// import { ColumnDef } from "@tanstack/react-table";

// //Redux
// import {
//   useDeleteBomPartMutation,
//   useLazyGetBomAttributesQuery,
//   usePostPartsBomDetailsMutation,
//   usePostUbomPartsMutation,
// } from "@/redux/slice/api/parts/partsApiSlice";
// import {
//   setBomAttributesData,
//   setBomData,
//   setSelectedBom,
// } from "@/redux/slice/state/parts/partsSlice";
// import { RootState } from "@/redux/store/store";
// import { useDispatch, useSelector } from "react-redux";
// import { Button } from "@/components/ui/button";
// import { Trash2 } from "lucide-react";
// import toast from "react-hot-toast";

// const FertListBom = () => {
//   const dispatch = useDispatch();
//   const { bomData, structure, selectedBom } = useSelector(
//     (state: RootState) => state.parts
//   );
//   const structureTab = "bom";

//   const tableContainerRef = useRef<HTMLDivElement>(null);
//   const [hasRestored, setHasRestored] = useState(false);

//   //Api Calls
//   const [getBomAttributes] = useLazyGetBomAttributesQuery();
//   const [postPartsBomDetails] = usePostPartsBomDetailsMutation();
//   const [postUbomParts] = usePostUbomPartsMutation();

//   const [deleteBom] = useDeleteBomPartMutation();

//   //localStorage keys
//   const getLocalStorageKeys = () => ({
//     selectedBomData: "selectedBomData",
//     bomAttributesData: "bomAttributesData",
//   });

//   // Save only complete BOM object to localStorage
//   const saveBomToLocalStorage = (bomRow: any, attributes?: any) => {
//     const keys = getLocalStorageKeys();
//     try {
//       localStorage.setItem(keys.selectedBomData, JSON.stringify(bomRow));
//       if (attributes) {
//         localStorage.setItem(
//           keys.bomAttributesData,
//           JSON.stringify(attributes)
//         );
//       }
//     } catch (error) {
//       console.error("Error saving BOM to localStorage:", error);
//     }
//   };

//   //Restore BOM selection from localStorage
//   const restoreBomFromLocalStorage = async () => {
//     const keys = getLocalStorageKeys();
//     const savedBomData = localStorage.getItem(keys.selectedBomData);
//     const savedAttributesData = localStorage.getItem(keys.bomAttributesData);

//     if (!savedBomData || !bomData?.length) {
//       return;
//     }

//     try {
//       const parsedBomData = JSON.parse(savedBomData);
//       const bomId = parsedBomData.prt_dtl_id;

//       // Check if the saved BOM still exists in current data
//       const existingBom = bomData.find(
//         (bom: any) => Number(bom.prt_dtl_id) === Number(bomId)
//       );

//       if (existingBom) {
//         // Use the fresh data from bomData, not the stored data
//         dispatch(setSelectedBom(existingBom));

//         // Restore attributes if available, otherwise fetch fresh
//         if (savedAttributesData) {
//           try {
//             const parsedAttributes = JSON.parse(savedAttributesData);
//             dispatch(setBomAttributesData(parsedAttributes));
//           } catch (error) {
//             console.error("Error parsing saved attributes:", error);
//             await refetchBomAttributes(bomId);
//           }
//         } else {
//           await refetchBomAttributes(bomId);
//         }

//         setTimeout(() => {
//           scrollToSelectedRow();
//         }, 300);
//       } else {
//         // BOM no longer exists, clear localStorage
//         clearBomFromLocalStorage();
//       }
//     } catch (error) {
//       console.error("Error parsing localStorage BOM data:", error);
//       clearBomFromLocalStorage();
//     }
//   };

//   //Clear BOM from localStorage
//   const clearBomFromLocalStorage = () => {
//     const keys = getLocalStorageKeys();
//     localStorage.removeItem(keys.selectedBomData);
//     localStorage.removeItem(keys.bomAttributesData);
//   };

//   //Only restore when bomData is available and not yet restored
//   useEffect(() => {
//     if (bomData && bomData.length > 0 && !hasRestored) {
//       const timeoutId = setTimeout(() => {
//         restoreBomFromLocalStorage();
//         setHasRestored(true);
//       }, 100); // Small delay to ensure DOM is ready

//       return () => clearTimeout(timeoutId);
//     }
//   }, [bomData, hasRestored]);

//   //Refetch BOM data based on structure
//   const refetchBomData = async () => {
//     if (structure.assembly?.assembly_id) {
//       const res = await postUbomParts({
//         structure_id: structure.assembly.assembly_id,
//       }).unwrap();
//       dispatch(setBomData(res));
//       return;
//     }

//     if (structure.fert?.fert_no && structure.assembly?.assembly_name) {
//       const assembly_code = structure.assembly.assembly_name
//         .split("[")[0]
//         .trim();
//       const res = await postPartsBomDetails({
//         fert_no: String(structure.fert.fert_no),
//         assembly_code,
//       }).unwrap();
//       dispatch(setBomData(res.data.parts));
//     }
//   };

//   //Refetch BOM Attribute data based on structure
//   const refetchBomAttributes = async (id?: number) => {
//     const pid = id ?? selectedBom?.prt_dtl_id;
//     if (pid === undefined) return;
//     const attrs = await getBomAttributes(pid).unwrap();
//     dispatch(setBomAttributesData(attrs));

//     const keys = getLocalStorageKeys();
//     localStorage.setItem(keys.bomAttributesData, JSON.stringify(attrs));
//     return attrs;
//   };

//   const scrollToSelectedRow = () => {
//     if (!tableContainerRef.current || !selectedBom?.prt_dtl_id) return;

//     const attemptScroll = (attempt = 1, maxAttempts = 5) => {
//       setTimeout(() => {
//         const selectors = [
//           ".font-bold",
//           ".border-l-4",
//           `[data-part-id="${selectedBom.prt_dtl_id}"]`,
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

//   useEffect(() => {
//     const refresh = async () => {
//       await refetchBomData();
//       if (selectedBom !== undefined) await refetchBomAttributes();
//     };

//     const handler = (e: Event) => {
//       const { sourceLevel, targetLevel } = (e as CustomEvent).detail;
//       if (sourceLevel === "part" || targetLevel === "part") refresh();
//     };

//     window.addEventListener("moveOperationComplete", handler);
//     window.addEventListener("pasteOperationComplete", handler);
//     return () => {
//       window.removeEventListener("moveOperationComplete", handler);
//       window.removeEventListener("pasteOperationComplete", handler);
//     };
//   }, [selectedBom, structureTab, structure]);

//   const isSelected = (row: any) => {
//     return (
//       selectedBom && Number(row.prt_dtl_id) === Number(selectedBom.prt_dtl_id)
//     );
//   };

//   const bomColumns: ColumnDef<any>[] = [
//     {
//       accessorKey: "callout",
//       header: "Callout",
//       cell: ({ row }) => {
//         const field = "prt_dtl_id";
//         return (
//           <div
//             className={`flex gap-2 p-1  ${
//               isSelected(row.original)
//                 ? " font-bold  border-l-4 border-primary"
//                 : ""
//             }`}
//             data-part-id={row.original[field]}
//           >
//             {row.original.callout || "-"}
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "part_no",
//       header: "Part No.",
//       cell: ({ row }) => {
//         const sel = isSelected(row.original);
//         const tag = row.original.tag;
//         return (
//           <div className={`flex gap-2 p-1 ${sel ? "font-bold" : ""}`}>
//             {row.original.part_no || "-"}
//             {tag?.name?.trim() && (
//               <span
//                 className="text-white text-[10px] font-semibold px-2 py-0.5 rounded-sm"
//                 style={{ backgroundColor: tag.color || "#999" }}
//               >
//                 {tag.name}
//               </span>
//             )}
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "part_desc",
//       header: "Part Description",
//       cell: ({ row }) => (
//         <span
//           className={`block p-1 ${isSelected(row.original) ? "font-bold" : ""}`}
//         >
//           {row.original.part_desc || "-"}
//         </span>
//       ),
//     },
//     {
//       accessorKey: "qty",
//       header: "Qty",
//       cell: ({ row }) => (
//         <span
//           className={`block p-1 ${isSelected(row.original) ? "font-bold" : ""}`}
//         >
//           {row.original.qty ?? "-"}
//         </span>
//       ),
//     },
//     {
//       accessorKey: "remarks",
//       header: "Remarks",
//       cell: ({ row }) => (
//         <div className="flex">
//           <span
//             className={`block p-1 ${
//               isSelected(row.original) ? "font-bold" : ""
//             }`}
//           >
//             {row.original.remarks || "-"}
//           </span>
//         </div>
//       ),
//     },
//     {
//       accessorKey: "callout",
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
//                   const res = await deleteBom({
//                     prt_dtl_id: row.original.prt_dtl_id,
//                   }).unwrap();

//                   // ✅ Remove from Redux bomData
//                   const updatedData = bomData.filter(
//                     (bom: any) =>
//                       Number(bom.prt_dtl_id) !== Number(row.original.prt_dtl_id)
//                   );
//                   dispatch(setBomData(updatedData));

//                   toast.success(res.status || "Deleted successfully");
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

//   const handleRowClick = async (row: any) => {
//     const partId = row.prt_dtl_id;

//     try {
//       const attrs = await getBomAttributes(partId).unwrap();
//       dispatch(setSelectedBom(row));
//       dispatch(setBomAttributesData(attrs));

//       saveBomToLocalStorage(row, attrs);

//       setTimeout(() => {
//         scrollToSelectedRow();
//       }, 100);
//     } catch (err) {
//       console.error("Error fetching BOM attributes:", err);
//     }
//   };

//   return (
//     <div className="h-full flex flex-col border-b">
//       <div className="sticky top-0 z-8 h-12 border-b flex items-center">
//         <Header title="BOM" />
//       </div>

//       <div ref={tableContainerRef} className="h-[85%] overflow-y-auto">
//         {bomData ? (
//           <div className="w-full h-full">
//             {bomData.length > 0 ? (
//               <GlobalTable<any>
//                 data={bomData}
//                 columns={bomColumns}
//                 onRowClick={handleRowClick}
//               />
//             ) : (
//               <div className="flex justify-center items-center h-full">
//                 <p className="text-xs text-muted-foreground mb-4">
//                   No Parts found for the selected assembly
//                 </p>
//               </div>
//             )}
//           </div>
//         ) : (
//           <h1 className="flex items-center justify-center h-full text-xs text-muted-foreground italic">
//             No assembly selected!
//           </h1>
//         )}
//       </div>
//     </div>
//   );
// };

// export default FertListBom;

import { useEffect, useRef, useState } from "react";

//Global Components
import GlobalTable from "@/components/core/table";

//Components
import Header from "../../../../../../components/header";

//Table
import { ColumnDef } from "@tanstack/react-table";

//Redux
import {
  useDeleteBomPartMutation,
  useLazyGetBomAttributesQuery,
  usePostPartsBomDetailsMutation,
  usePostUbomPartsMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import {
  setBomAttributesData,
  setBomData,
  setSelectedBom,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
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

const FertListBom = () => {
  const dispatch = useDispatch();
  const { bomData, structure, selectedBom } = useSelector(
    (state: RootState) => state.parts
  );
  const structureTab = "bom";

  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [hasRestored, setHasRestored] = useState(false);

  // Add state for delete confirmation dialog
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [bomToDelete, setBomToDelete] = useState<any>(null);

  //Api Calls
  const [getBomAttributes] = useLazyGetBomAttributesQuery();
  const [postPartsBomDetails] = usePostPartsBomDetailsMutation();
  const [postUbomParts] = usePostUbomPartsMutation();

  const [deleteBom] = useDeleteBomPartMutation();

  // Helper function to get tag info based on boolean flags
  const getTagInfo = (row: any) => {
    if (row.is_nls)
      return { text: "OB", bgColor: "bg-yellow-400", printColor: "#eab308" };
    if (row.is_sp)
      return { text: "SP", bgColor: "bg-green-400", printColor: "#4ade80" };
    if (row.is_ap)
      return { text: "AP", bgColor: "bg-sky-400", printColor: "#38bdf8" };
    if (row.is_sb)
      return { text: "SB", bgColor: "bg-red-400", printColor: "#ef4444" };
    return null;
  };

  // Function to handle tag click
  const handleTagClick = async (row: any) => {
    console.log(row);
  };

  //localStorage keys
  const getLocalStorageKeys = () => ({
    selectedBomData: "selectedBomData",
    bomAttributesData: "bomAttributesData",
  });

  // Save only complete BOM object to localStorage
  const saveBomToLocalStorage = (bomRow: any, attributes?: any) => {
    const keys = getLocalStorageKeys();
    try {
      localStorage.setItem(keys.selectedBomData, JSON.stringify(bomRow));
      if (attributes) {
        localStorage.setItem(
          keys.bomAttributesData,
          JSON.stringify(attributes)
        );
      }
    } catch (error) {
      console.error("Error saving BOM to localStorage:", error);
    }
  };

  //Restore BOM selection from localStorage
  const restoreBomFromLocalStorage = async () => {
    const keys = getLocalStorageKeys();
    const savedBomData = localStorage.getItem(keys.selectedBomData);
    const savedAttributesData = localStorage.getItem(keys.bomAttributesData);

    if (!savedBomData || !bomData?.length) {
      return;
    }

    try {
      const parsedBomData = JSON.parse(savedBomData);
      const bomId = parsedBomData.prt_dtl_id;

      // Check if the saved BOM still exists in current data
      const existingBom = bomData.find(
        (bom: any) => Number(bom.prt_dtl_id) === Number(bomId)
      );

      if (existingBom) {
        // Use the fresh data from bomData, not the stored data
        dispatch(setSelectedBom(existingBom));

        // Restore attributes if available, otherwise fetch fresh
        if (savedAttributesData) {
          try {
            const parsedAttributes = JSON.parse(savedAttributesData);
            dispatch(setBomAttributesData(parsedAttributes));
          } catch (error) {
            console.error("Error parsing saved attributes:", error);
            await refetchBomAttributes(bomId);
          }
        } else {
          await refetchBomAttributes(bomId);
        }

        setTimeout(() => {
          scrollToSelectedRow();
        }, 300);
      } else {
        // BOM no longer exists, clear localStorage
        clearBomFromLocalStorage();
      }
    } catch (error) {
      console.error("Error parsing localStorage BOM data:", error);
      clearBomFromLocalStorage();
    }
  };

  //Clear BOM from localStorage
  const clearBomFromLocalStorage = () => {
    const keys = getLocalStorageKeys();
    localStorage.removeItem(keys.selectedBomData);
    localStorage.removeItem(keys.bomAttributesData);
  };

  //Only restore when bomData is available and not yet restored
  useEffect(() => {
    if (bomData && bomData.length > 0 && !hasRestored) {
      const timeoutId = setTimeout(() => {
        restoreBomFromLocalStorage();
        setHasRestored(true);
      }, 100); // Small delay to ensure DOM is ready

      return () => clearTimeout(timeoutId);
    }
  }, [bomData, hasRestored]);

  //Refetch BOM data based on structure
  const refetchBomData = async () => {
    if (structure.assembly?.assembly_id) {
      const res = await postUbomParts({
        structure_id: structure.assembly.assembly_id,
      }).unwrap();
      dispatch(setBomData(res));
      return;
    }

    if (structure.fert?.fert_no && structure.assembly?.assembly_name) {
      const assembly_code = structure.assembly.assembly_name
        .split("[")[0]
        .trim();
      const res = await postPartsBomDetails({
        fert_no: String(structure.fert.fert_no),
        assembly_code,
      }).unwrap();
      dispatch(setBomData(res.data.parts));
    }
  };

  //Refetch BOM Attribute data based on structure
  const refetchBomAttributes = async (id?: number) => {
    const pid = id ?? selectedBom?.prt_dtl_id;
    if (pid === undefined) return;
    const attrs = await getBomAttributes(pid).unwrap();
    dispatch(setBomAttributesData(attrs));

    const keys = getLocalStorageKeys();
    localStorage.setItem(keys.bomAttributesData, JSON.stringify(attrs));
    return attrs;
  };

  const scrollToSelectedRow = () => {
    if (!tableContainerRef.current || !selectedBom?.prt_dtl_id) return;

    const attemptScroll = (attempt = 1, maxAttempts = 5) => {
      setTimeout(() => {
        const selectors = [
          ".font-bold",
          ".border-l-4",
          `[data-part-id="${selectedBom.prt_dtl_id}"]`,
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

  useEffect(() => {
    const refresh = async () => {
      await refetchBomData();
      if (selectedBom !== undefined) await refetchBomAttributes();
    };

    const handler = (e: Event) => {
      const { sourceLevel, targetLevel } = (e as CustomEvent).detail;
      if (sourceLevel === "part" || targetLevel === "part") refresh();
    };

    window.addEventListener("moveOperationComplete", handler);
    window.addEventListener("pasteOperationComplete", handler);
    return () => {
      window.removeEventListener("moveOperationComplete", handler);
      window.removeEventListener("pasteOperationComplete", handler);
    };
  }, [selectedBom, structureTab, structure]);

  const isSelected = (row: any) => {
    return (
      selectedBom && Number(row.prt_dtl_id) === Number(selectedBom.prt_dtl_id)
    );
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    if (!bomToDelete) return;

    try {
      const res = await deleteBom({
        prt_dtl_id: bomToDelete.prt_dtl_id,
      }).unwrap();

      // ✅ Remove from Redux bomData
      const updatedData = bomData.filter(
        (bom: any) => Number(bom.prt_dtl_id) !== Number(bomToDelete.prt_dtl_id)
      );
      dispatch(setBomData(updatedData));

      toast.success(res.status || "BOM part deleted successfully");
    } catch (error) {
      toast.error("Failed to delete BOM part");
      console.log(error);
    } finally {
      // Close dialog and reset state
      setIsDeleteDialogOpen(false);
      setBomToDelete(null);
    }
  };

  // Handle delete button click (show confirmation)
  const handleDeleteClick = (e: React.MouseEvent, row: any) => {
    e.stopPropagation();
    setBomToDelete(row);
    setIsDeleteDialogOpen(true);
  };

  const bomColumns: ColumnDef<any>[] = [
    {
      accessorKey: "callout",
      header: "Callout",
      cell: ({ row }) => {
        const field = "prt_dtl_id";
        return (
          <div
            className={`flex items-center h-10 ${
              isSelected(row.original)
                ? "font-bold border-l-4 border-primary pl-2"
                : "pl-1"
            }`}
            data-part-id={row.original[field]}
          >
            <span
              className={`text-sm ${
                isSelected(row.original) ? "font-bold" : ""
              }`}
            >
              {row.original.callout || "-"}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "part_no",
      header: "Part No.",
      cell: ({ row }) => {
        const sel = isSelected(row.original);
        const tag = row.original.tag;
        const tagInfo = getTagInfo(row.original);
        const displayPartNo = row.original.part_no;

        return (
          <div className={`flex items-center h-10 gap-2`}>
            <span className={`text-sm ${sel ? "font-bold" : ""}`}>
              {displayPartNo}
            </span>
            {tagInfo && (
              <span
                className={`text-white text-[8px] font-bold w-5 h-5 rounded-sm flex justify-center items-center cursor-pointer hover:opacity-80 transition-opacity ${tagInfo.bgColor}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleTagClick(row.original);
                }}
                title={`Click to see ${tagInfo.text} details`}
              >
                {tagInfo.text}
              </span>
            )}
            {tag?.name?.trim() && !tagInfo && (
              <span
                className="text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-sm"
                style={{ backgroundColor: tag.color || "#999" }}
              >
                {tag.name}
              </span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "part_desc",
      header: "Part Description",
      cell: ({ row }) => (
        <div className="flex items-center h-10">
          <span
            className={`text-sm ${isSelected(row.original) ? "font-bold" : ""}`}
          >
            {row.original.part_desc || "-"}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "qty",
      header: "Qty",
      cell: ({ row }) => (
        <div className="flex items-center h-10">
          <span
            className={`text-sm ${isSelected(row.original) ? "font-bold" : ""}`}
          >
            {row.original.qty ?? "-"}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "remarks",
      header: "Remarks",
      cell: ({ row }) => (
        <div className="flex items-center h-10">
          <span
            className={`text-sm ${isSelected(row.original) ? "font-bold" : ""}`}
          >
            {row.original.remarks || "-"}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "callout",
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

  const handleRowClick = async (row: any) => {
    const partId = row.prt_dtl_id;

    try {
      const attrs = await getBomAttributes(partId).unwrap();
      dispatch(setSelectedBom(row));
      dispatch(setBomAttributesData(attrs));

      saveBomToLocalStorage(row, attrs);

      setTimeout(() => {
        scrollToSelectedRow();
      }, 100);
    } catch (err) {
      console.error("Error fetching BOM attributes:", err);
    }
  };

  return (
    <div className="h-full flex flex-col border-b">
      <div className="sticky top-0 z-8 h-12 border-b flex items-center">
        <Header title="BOM" />
      </div>

      <div ref={tableContainerRef} className="h-[85%] overflow-y-auto">
        {bomData ? (
          <div className="w-full h-full">
            {bomData.length > 0 ? (
              <GlobalTable<any>
                data={bomData}
                columns={bomColumns}
                onRowClick={handleRowClick}
              />
            ) : (
              <div className="flex justify-center items-center h-full">
                <p className="text-xs text-muted-foreground mb-4">
                  No Parts found for the selected assembly
                </p>
              </div>
            )}
          </div>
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
        <AlertDialogContent className="!w-[50vw] sm:!w-[80vw]">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the BOM
              part "{bomToDelete?.part_no}" (Callout: {bomToDelete?.callout})
              and remove it from the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setBomToDelete(null)}>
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

export default FertListBom;
