// import { useState, useEffect } from "react";

// // Icons
// import { CircleMinus, CirclePlus } from "lucide-react";

// // UI Components
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";
// import { Button } from "@/components/ui/button";

// // Global Components
// import Menu from "../../menu";

// // Components
// import CreateStructure from "../../menu/component/createStructure";
// import Edit from "../../menu/component/edit";
// import Sort from "../../menu/component/sort";
// import Assembly from "../assembly";

// // Redux
// import {
//   setOperationByLevel,
//   setStructure,
//   setSelectedItem,
//   setSelectedLevel,
//   setEnableDisableOptions,
//   setBomData,
//   setStructureAttributesData,
//   setBomAttributesData,
//   setSelectedBom,
//   setSelectedStructureAttribute,
//   setSelectedBomAttribute,
//   setIsAssemblySelected,
//   setGlbUrl,
//   setSvgUrl,
// } from "@/redux/slice/state/parts/partsSlice";
// import { RootState } from "@/redux/store/store";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   usePostPartsAssemblyListMutation,
//   usePostPartsSortMutation,
//   usePostPartsAggregateListMutation, // ADD: Import for refetching aggregate data
// } from "@/redux/slice/api/parts/partsApiSlice";
// import toast from "react-hot-toast";

// // Types
// import { OperationFlags } from "@/redux/slice/state/parts/types";

// //Utils
// import {
//   scrollToDeepestSelection,
//   scrollToSelectedItem,
// } from "@/utils/scrollToSelected";

// // Level-specific operations
// const allowedAggregateOperations: (keyof OperationFlags)[] = [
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
// ];

// const defaultEnabledOps: (keyof OperationFlags)[] = [
//   "isEditable",
//   "isSortable",
//   "isBulkUpload",
//   "isBulkDownload",
//   "isCreateStructure",
//   "isCut",
//   "isCopy",
// ];

// const Aggregate = ({ initialAggregateData }: { initialAggregateData: any }) => {
//   const dispatch = useDispatch();
//   const {
//     operationsByLevel,
//     selectedItem,
//     structure,
//     enabledOperationsByLevel,
//   } = useSelector((state: RootState) => state.parts);

//   const [
//     postPartsAssemblyList,
//     {
//       data: assemblyData,
//       isLoading: isAssemblyLoading,
//       isError: isAssemblyError,
//     },
//   ] = usePostPartsAssemblyListMutation();

//   // Added sorting API mutation
//   const [postPartsSort] = usePostPartsSortMutation();

//   // ADD: Aggregate refetch mutation
//   const [postPartsAggregateList] = usePostPartsAggregateListMutation();

//   const aggregateOps = operationsByLevel.aggregate;
//   const isEditable = aggregateOps?.isEditable;
//   const isSortable = aggregateOps?.isSortable ?? false;
//   // const isCut = aggregateOps?.isCut;

//   const enabledAggregateOperations =
//     enabledOperationsByLevel.aggregate?.length > 0
//       ? enabledOperationsByLevel.aggregate
//       : defaultEnabledOps;

//   // Initialize state from localStorage
//   const [openAggregate, setOpenAggregate] = useState<string>(() => {
//     return localStorage.getItem("openAggregate") || "";
//   });

//   const [aggregateData, setAggregateData] = useState(
//     initialAggregateData || []
//   );
//   const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

//   // ADD: Function to refetch aggregate data
//   const refetchAggregateData = async () => {
//     if (structure.fert?.fert_no) {
//       try {
//         const result = await postPartsAggregateList({
//           fert_no: String(structure.fert.fert_no),
//         }).unwrap();
//         return result;
//       } catch (error) {
//         console.error("❌ Error refetching aggregate data:", error);
//         throw error;
//       }
//     }
//   };

//   //Listen for both move and paste operation completion to refetch data
//   useEffect(() => {
//     const handleMoveComplete = async (event: Event) => {
//       const customEvent = event as CustomEvent;
//       const { sourceLevel, targetLevel } = customEvent.detail;

//       // If the move involved aggregate level, refetch both aggregate and assembly data
//       if (sourceLevel === "aggregate" || targetLevel === "aggregate") {
//         try {
//           // Refetch aggregate data first to get updated aggregates list
//           await refetchAggregateData();

//           // Then refetch assembly data if we have an open aggregate
//           if (structure.aggregate?.agg_code) {
//             await refetchAssemblyData();
//           }
//         } catch (error) {
//           console.error("❌ Error during data refresh after move:", error);
//         }
//       }
//     };

//     // ADD: Listen for paste operation completion
//     const handlePasteComplete = async (event: Event) => {
//       const customEvent = event as CustomEvent;
//       const { sourceLevel, targetLevel } = customEvent.detail;

//       // If the paste involved aggregate level, refetch both aggregate and assembly data
//       if (sourceLevel === "aggregate" || targetLevel === "aggregate") {
//         try {
//           // Refetch aggregate data first to get updated aggregates list
//           await refetchAggregateData();

//           // Then refetch assembly data if we have an open aggregate
//           if (structure.aggregate?.agg_code) {
//             await refetchAssemblyData();
//           }
//         } catch (error) {
//           console.error("❌ Error during data refresh after paste:", error);
//         }
//       }
//     };

//     window.addEventListener("moveOperationComplete", handleMoveComplete);
//     window.addEventListener("pasteOperationComplete", handlePasteComplete);

//     return () => {
//       window.removeEventListener("moveOperationComplete", handleMoveComplete);
//       window.removeEventListener("pasteOperationComplete", handlePasteComplete);
//     };
//   }, [structure.aggregate?.agg_code, structure.fert?.fert_no]);

//   // Effect to manage aggregate level operations when cut/copy state changes
//   useEffect(() => {
//     if (aggregateOps?.isCut) {
//       // When cut is active, enable only move operations
//       dispatch(
//         setEnableDisableOptions({
//           level: "aggregate",
//           baseEnabled: ["isMove"],
//         })
//       );
//     } else if (aggregateOps?.isCopy) {
//       // When copy is active, enable only paste operations
//       dispatch(
//         setEnableDisableOptions({
//           level: "aggregate",
//           baseEnabled: ["isPaste"],
//         })
//       );
//     } else {
//       // When neither cut nor copy is active, restore default operations
//       dispatch(
//         setEnableDisableOptions({
//           level: "aggregate",
//           baseEnabled: defaultEnabledOps,
//         })
//       );
//     }
//   }, [aggregateOps?.isCut, aggregateOps?.isCopy, dispatch]);

//   const isAnyOperationActive = Object.values(operationsByLevel).some(
//     (levelOps) =>
//       Object.entries(levelOps).some(
//         ([opKey, opValue]) =>
//           opValue === true &&
//           !["isCut", "isCopy", "isMove", "isPaste"].includes(opKey)
//       )
//   );

//   // Function to clear all child-level data
//   const clearChildStoredData = () => {
//     // Aggregate level
//     localStorage.removeItem("openAggregate");
//     localStorage.removeItem("aggregateStructure");
//     localStorage.removeItem("selectedAggregateItem");

//     // Assembly level
//     localStorage.removeItem("assemblyStructure");
//     localStorage.removeItem("selectedAssemblyData");
//     localStorage.removeItem("selectedAssemblyId");

//     localStorage.removeItem("bomAttributesData");
//     localStorage.removeItem("selectedBomData");
//     localStorage.removeItem("selectedStructureAttributeData");
//     localStorage.removeItem("selectedBomAttributeData");

//     //States
//     dispatch(setBomData(null));
//     dispatch(setStructureAttributesData(null));
//     dispatch(setBomAttributesData(null));
//     dispatch(setSelectedBom(null));
//     dispatch(setSelectedStructureAttribute(null));
//     dispatch(setSelectedBomAttribute(null));
//     dispatch(setIsAssemblySelected(false));
//     dispatch(setGlbUrl(null));
//     dispatch(setSvgUrl(null));
//   };

//   // Function to refetch assembly data with enhanced error handling
//   const refetchAssemblyData = async () => {
//     if (structure.fert?.fert_no && structure.aggregate?.agg_code) {
//       try {
//         const result = await postPartsAssemblyList({
//           fert_no: String(structure.fert.fert_no),
//           agg_code: String(structure.aggregate.agg_code),
//         }).unwrap();
//         return result;
//       } catch (error) {
//         throw error;
//       }
//     } else {
//       console.warn("⚠️ Missing fert_no or agg_code for assembly refetch");
//     }
//   };

//   // Update local aggregateData after edit to reflect changes immediately
//   const updateLocalAggregateData = (updatedAggregate: any) => {
//     setAggregateData((prevData: any[]) =>
//       prevData.map((aggregate: any) =>
//         aggregate.agg_code === updatedAggregate.agg_code
//           ? updatedAggregate
//           : aggregate
//       )
//     );
//   };

//   // Enhanced success callback for Edit component
//   const handleEditSuccess = async (updatedAggregate: any) => {
//     // Update local aggregateData FIRST
//     updateLocalAggregateData(updatedAggregate);

//     // Create the updated structure
//     const updatedStructure = {
//       ...structure,
//       aggregate: updatedAggregate,
//     };

//     localStorage.setItem(
//       "selectedAggregateItem",
//       JSON.stringify(updatedAggregate)
//     );
//     localStorage.setItem(
//       "aggregateStructure",
//       JSON.stringify(updatedStructure)
//     );

//     // Add a small delay before refetching to ensure localStorage persists
//     setTimeout(async () => {
//       await refetchAssemblyData();
//     }, 100);
//   };

//   // Update aggregateData when initialAggregateData changes
//   useEffect(() => {
//     if (initialAggregateData) {
//       setAggregateData(initialAggregateData);
//     }
//   }, [initialAggregateData]);

//   // Restore aggregate state and assembly data on component mount
//   useEffect(() => {
//     const restoreFromLocalStorage = async () => {
//       const savedOpenAggregate = localStorage.getItem("openAggregate");
//       const savedAggregateStructure =
//         localStorage.getItem("aggregateStructure");
//       const savedSelectedAggregate = localStorage.getItem(
//         "selectedAggregateItem"
//       );

//       if (
//         savedOpenAggregate &&
//         savedAggregateStructure &&
//         savedSelectedAggregate &&
//         aggregateData?.length > 0
//       ) {
//         try {
//           const parsedStructure = JSON.parse(savedAggregateStructure);
//           const parsedSelectedItem = JSON.parse(savedSelectedAggregate);

//           // Verify that the saved aggregate still exists in current data
//           const id = Number(savedOpenAggregate.replace("aggregate-", ""));
//           const existingAggregate = aggregateData.find(
//             (a: any) => a.agg_id === id // ✅ CORRECT: comparing agg_id with agg_id
//           );

//           if (existingAggregate) {
//             // Restore Redux state
//             dispatch(setStructure(parsedStructure));
//             dispatch(setSelectedItem(parsedSelectedItem));
//             dispatch(setSelectedLevel("aggregate"));

//             // Restore assembly data if aggregate is open
//             if (structure.fert?.fert_no) {
//               await postPartsAssemblyList({
//                 fert_no: String(structure.fert.fert_no),
//                 agg_code: String(existingAggregate.agg_code),
//               });
//             }

//             // Add scroll after data is loaded
//             setTimeout(() => {
//               scrollToDeepestSelection();
//             }, 100);
//           } else {
//             // Clear localStorage if aggregate no longer exists
//             clearChildStoredData();
//             setOpenAggregate("");
//           }
//         } catch (error) {
//           // Clear all child data if there's an error
//           clearChildStoredData();
//           setOpenAggregate("");
//         }
//       }
//     };

//     if (aggregateData && aggregateData.length > 0) {
//       restoreFromLocalStorage();
//     }
//   }, [aggregateData, dispatch, postPartsAssemblyList, structure.fert?.fert_no]);

//   // UPDATED: Accordion toggle with level-specific cut operation check
//   const handleAccordionToggle = async (val?: string) => {
//     try {
//       if (isAnyOperationActive) return;

//       const newOpenAggregate = val || "";

//       if (!isEditable) {
//         setOpenAggregate(newOpenAggregate);
//       }

//       // Update localStorage
//       localStorage.setItem("openAggregate", newOpenAggregate);

//       if (val) {
//         const id = Number(val.replace("aggregate-", ""));
//         const selectedAggregate = aggregateData.find(
//           (a: any) => a.agg_id === id
//         );

//         if (selectedAggregate) {
//           const newStructure = {
//             ...structure,
//             aggregate: { ...selectedAggregate },
//           };

//           dispatch(setSelectedItem(selectedAggregate));
//           dispatch(setSelectedLevel("aggregate"));
//           dispatch(setStructure(newStructure));

//           // Save to localStorage
//           localStorage.setItem(
//             "aggregateStructure",
//             JSON.stringify(newStructure)
//           );
//           localStorage.setItem(
//             "selectedAggregateItem",
//             JSON.stringify(selectedAggregate)
//           );
//         }

//         await postPartsAssemblyList({
//           fert_no: String(structure.fert.fert_no),
//           agg_code: String(selectedAggregate?.agg_code),
//         });

//         // Add scroll after opening accordion
//         setTimeout(() => {
//           scrollToSelectedItem("aggregate");
//         }, 100);
//       } else {
//         const resetStructure = {
//           ...structure,
//           aggregate: {},
//           assembly: {},
//         };

//         dispatch(setSelectedItem(null));
//         dispatch(setSelectedLevel("fert"));
//         dispatch(setStructure(resetStructure));

//         // Clear ALL child-level  data
//         clearChildStoredData();
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleSortDragStart = (e: React.DragEvent, index: number) => {
//     console.log(e);
//     setDraggedIndex(index);
//   };

//   const handleSortDragOver = (e: React.DragEvent, targetIndex: number) => {
//     e.preventDefault();
//     if (draggedIndex === null || draggedIndex === targetIndex) return;

//     const updated = [...aggregateData];
//     const [draggedItem] = updated.splice(draggedIndex, 1);
//     updated.splice(targetIndex, 0, draggedItem);
//     setAggregateData(updated);
//     setDraggedIndex(targetIndex);
//   };

//   const handleSortDrop = () => {
//     setDraggedIndex(null);
//   };

//   //Handle sort save functionality with automatic refetch
//   const handleSortSave = async () => {
//     try {
//       // Create sort_order array based on current aggregateData order (index + 1)
//       const sortOrder = aggregateData.map((_: any, index: number) => index + 1);

//       const payload = {
//         sort_order: sortOrder,
//         data: {
//           level: "aggregate",
//         },
//       };

//       await postPartsSort(payload).unwrap();
//       toast.success("Aggregate order saved successfully!");

//       // Turn off sortable mode
//       dispatch(
//         setOperationByLevel({
//           level: "aggregate",
//           operation: "isSortable",
//           value: false,
//         })
//       );

//       // ADDED: Automatic refetch after sorting (like in edit functionality)
//       setTimeout(async () => {
//         try {
//           // Refetch the current level data to get the updated sort order from server
//           if (structure.fert?.fert_no) {
//             await postPartsAssemblyList({
//               fert_no: String(structure.fert.fert_no),
//               agg_code: String(structure.aggregate?.agg_code),
//             });
//           }
//         } catch (error) {
//           console.log("❌ Error refetching data after sorting:", error);
//         }
//       }, 100);
//     } catch (error) {
//       console.error("Error saving aggregate sort order:", error);
//       toast.error("Failed to save aggregate order");
//     }
//   };

//   return (
//     <div className="relative">
//       <Accordion
//         type="single"
//         collapsible
//         onValueChange={handleAccordionToggle}
//         value={openAggregate}
//       >
//         {aggregateData?.map((aggregate: any, idx: any) => {
//           const val = `aggregate-${aggregate.agg_id}`;
//           const isOpen = openAggregate === val;
//           const isSel = selectedItem?.agg_id === aggregate.agg_id;

//           return (
//             <AccordionItem
//               key={aggregate.agg_id}
//               value={val}
//               className="border-none"
//             >
//               <Menu
//                 selectedItem={aggregate}
//                 allowedOperations={allowedAggregateOperations}
//                 enabledOperations={enabledAggregateOperations}
//                 level="aggregate"
//               >
//                 <Sort
//                   index={idx}
//                   isSortable={isSortable}
//                   onDragStart={handleSortDragStart}
//                   onDragOver={handleSortDragOver}
//                   onDrop={handleSortDrop}
//                   className={`px-3 rounded-sm hover:bg-accent ${
//                     isSortable ? "cursor-move" : "cursor-pointer"
//                   }`}
//                   onContextMenu={() => {
//                     dispatch(setSelectedItem(aggregate));
//                     dispatch(setSelectedLevel("aggregate"));
//                     dispatch(
//                       setStructure({
//                         ...structure,
//                         aggregate: { ...aggregate },
//                       })
//                     );
//                   }}
//                 >
//                   {isEditable && isSel ? (
//                     <div className="flex items-center gap-2 py-1.5">
//                       <Edit
//                         isSelected={isSel}
//                         item={aggregate}
//                         labelKey="aggregate_name"
//                         iconBefore=""
//                         onSuccess={handleEditSuccess}
//                       />
//                     </div>
//                   ) : isAnyOperationActive ||
//                     operationsByLevel.aggregate?.isCut === true ? (
//                     // When operations are active, show a disabled version
//                     <div className="flex justify-start items-center gap-2 text-md py-1.5 opacity-85 cursor-not-allowed">
//                       {isOpen ? (
//                         <CircleMinus className="w-[18px] text-secondary" />
//                       ) : (
//                         <CirclePlus className="w-[18px] text-gray-800" />
//                       )}
//                       <p
//                         className={`text-md ${
//                           isOpen ? "font-bold" : "font-normal"
//                         }`}
//                       >
//                         {aggregate.aggregate_name?.toUpperCase()}
//                       </p>
//                     </div>
//                   ) : (
//                     // When operations are not active, show the normal accordion trigger
//                     <AccordionTrigger
//                       value={val}
//                       className="justify-start items-center gap-2 text-md no-underline hover:no-underline [&>svg:last-child]:hidden m-0 py-1.5 cursor-pointer"
//                     >
//                       {isOpen ? (
//                         <CircleMinus className="w-[18px] text-secondary" />
//                       ) : (
//                         <CirclePlus className="w-[18px] text-gray-800" />
//                       )}
//                       <p
//                         className={`text-md ${
//                           isOpen ? "font-bold" : "font-normal"
//                         }`}
//                       >
//                         {aggregate.aggregate_name?.toUpperCase()}
//                       </p>
//                     </AccordionTrigger>
//                   )}
//                 </Sort>
//               </Menu>

//               <AccordionContent className="p-0 m-0">
//                 {isAssemblyLoading ? (
//                   <h1 className="text-muted text sm italic ml-5 mb-2">
//                     Loading...
//                   </h1>
//                 ) : isAssemblyError || assemblyData?.data?.length === 0 ? (
//                   <h1 className="text-muted-foreground text sm italic ml-5 mb-2">
//                     No assembly available!
//                   </h1>
//                 ) : (
//                   <Assembly initialAssemblyData={assemblyData?.data || []} />
//                 )}
//               </AccordionContent>
//             </AccordionItem>
//           );
//         })}
//       </Accordion>

//       {/* UPDATED: Changed onClick handler to call handleSortSave */}
//       {isSortable && (
//         <div className="pl-7 my-2">
//           <Button
//             // variant="link"
//             size="sm"
//             className="text-xs px-2 py-0"
//             onClick={handleSortSave}
//           >
//             Save
//           </Button>
//         </div>
//       )}

//       <CreateStructure onSuccess={refetchAssemblyData} />
//     </div>
//   );
// };

// export default Aggregate;

import { useState, useEffect } from "react";

// Icons
import { CircleMinus, CirclePlus } from "lucide-react";

// UI Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

// Global Components
import Menu from "../../menu";

// Components
import CreateStructure from "../../menu/component/createStructure";
import Edit from "../../menu/component/edit";
import Sort from "../../menu/component/sort";
import Assembly from "../assembly";

// Redux
import {
  setOperationByLevel,
  setStructure,
  setSelectedItem,
  setSelectedLevel,
  setEnableDisableOptions,
  setBomData,
  setStructureAttributesData,
  setBomAttributesData,
  setSelectedBom,
  setSelectedStructureAttribute,
  setSelectedBomAttribute,
  setIsAssemblySelected,
  setGlbUrl,
  setSvgUrl,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import {
  usePostPartsAssemblyListMutation,
  usePostPartsSortMutation,
  usePostPartsAggregateListMutation,
} from "@/redux/slice/api/parts/partsApiSlice";
import toast from "react-hot-toast";

// Types
import { OperationFlags } from "@/redux/slice/state/parts/types";

//Utils
import {
  scrollToDeepestSelection,
  scrollToSelectedItem,
} from "@/utils/scrollToSelected";

// Level-specific operations
const allowedAggregateOperations: (keyof OperationFlags)[] = [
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
];

const defaultEnabledOps: (keyof OperationFlags)[] = [
  "isEditable",
  "isSortable",
  "isBulkUpload",
  "isBulkDownload",
  "isCreateStructure",
  "isCut",
  "isCopy",
];

const Aggregate = ({ initialAggregateData }: { initialAggregateData: any }) => {
  const dispatch = useDispatch();
  const {
    operationsByLevel,
    selectedItem,
    structure,
    enabledOperationsByLevel,
  } = useSelector((state: RootState) => state.parts);

  const [
    postPartsAssemblyList,
    {
      data: assemblyData,
      isLoading: isAssemblyLoading,
      isError: isAssemblyError,
    },
  ] = usePostPartsAssemblyListMutation();

  // Added sorting API mutation
  const [postPartsSort] = usePostPartsSortMutation();

  // ADD: Aggregate refetch mutation
  const [postPartsAggregateList] = usePostPartsAggregateListMutation();

  const aggregateOps = operationsByLevel.aggregate;
  const isEditable = aggregateOps?.isEditable;
  const isSortable = aggregateOps?.isSortable ?? false;

  const enabledAggregateOperations =
    enabledOperationsByLevel.aggregate?.length > 0
      ? enabledOperationsByLevel.aggregate
      : defaultEnabledOps;

  // Initialize state from localStorage
  const [openAggregate, setOpenAggregate] = useState<string>(() => {
    return localStorage.getItem("openAggregate") || "";
  });

  const [aggregateData, setAggregateData] = useState(
    initialAggregateData || []
  );
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // ADD: State to track original data before sorting
  const [originalAggregateData, setOriginalAggregateData] = useState<any[]>([]);

  // ADD: Function to refetch aggregate data
  const refetchAggregateData = async () => {
    if (structure.fert?.fert_no) {
      try {
        const result = await postPartsAggregateList({
          fert_no: String(structure.fert.fert_no),
        }).unwrap();
        return result;
      } catch (error) {
        console.error("❌ Error refetching aggregate data:", error);
        throw error;
      }
    }
  };

  //Listen for both move and paste operation completion to refetch data
  useEffect(() => {
    const handleMoveComplete = async (event: Event) => {
      const customEvent = event as CustomEvent;
      const { sourceLevel, targetLevel } = customEvent.detail;

      // If the move involved aggregate level, refetch both aggregate and assembly data
      if (sourceLevel === "aggregate" || targetLevel === "aggregate") {
        try {
          // Refetch aggregate data first to get updated aggregates list
          await refetchAggregateData();

          // Then refetch assembly data if we have an open aggregate
          if (structure.aggregate?.agg_code) {
            await refetchAssemblyData();
          }
        } catch (error) {
          console.error("❌ Error during data refresh after move:", error);
        }
      }
    };

    // ADD: Listen for paste operation completion
    const handlePasteComplete = async (event: Event) => {
      const customEvent = event as CustomEvent;
      const { sourceLevel, targetLevel } = customEvent.detail;

      // If the paste involved aggregate level, refetch both aggregate and assembly data
      if (sourceLevel === "aggregate" || targetLevel === "aggregate") {
        try {
          // Refetch aggregate data first to get updated aggregates list
          await refetchAggregateData();

          // Then refetch assembly data if we have an open aggregate
          if (structure.aggregate?.agg_code) {
            await refetchAssemblyData();
          }
        } catch (error) {
          console.error("❌ Error during data refresh after paste:", error);
        }
      }
    };

    window.addEventListener("moveOperationComplete", handleMoveComplete);
    window.addEventListener("pasteOperationComplete", handlePasteComplete);

    return () => {
      window.removeEventListener("moveOperationComplete", handleMoveComplete);
      window.removeEventListener("pasteOperationComplete", handlePasteComplete);
    };
  }, [structure.aggregate?.agg_code, structure.fert?.fert_no]);

  // Effect to manage aggregate level operations when cut/copy state changes
  useEffect(() => {
    if (aggregateOps?.isCut) {
      // When cut is active, enable only move operations
      dispatch(
        setEnableDisableOptions({
          level: "aggregate",
          baseEnabled: ["isMove"],
        })
      );
    } else if (aggregateOps?.isCopy) {
      // When copy is active, enable only paste operations
      dispatch(
        setEnableDisableOptions({
          level: "aggregate",
          baseEnabled: ["isPaste"],
        })
      );
    } else {
      // When neither cut nor copy is active, restore default operations
      dispatch(
        setEnableDisableOptions({
          level: "aggregate",
          baseEnabled: defaultEnabledOps,
        })
      );
    }
  }, [aggregateOps?.isCut, aggregateOps?.isCopy, dispatch]);

  // ADD: Effect to handle original data storage when sorting starts/stops
  useEffect(() => {
    if (isSortable && originalAggregateData.length === 0) {
      // Store original data when sorting starts
      setOriginalAggregateData([...aggregateData]);
    } else if (!isSortable) {
      // Clear original data when sorting is disabled
      setOriginalAggregateData([]);
    }
  }, [isSortable, aggregateData]);

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true &&
          !["isCut", "isCopy", "isMove", "isPaste"].includes(opKey)
      )
  );

  // Function to clear all child-level data
  const clearChildStoredData = () => {
    // Aggregate level
    localStorage.removeItem("openAggregate");
    localStorage.removeItem("aggregateStructure");
    localStorage.removeItem("selectedAggregateItem");

    // Assembly level
    localStorage.removeItem("assemblyStructure");
    localStorage.removeItem("selectedAssemblyData");
    localStorage.removeItem("selectedAssemblyId");

    localStorage.removeItem("bomAttributesData");
    localStorage.removeItem("selectedBomData");
    localStorage.removeItem("selectedStructureAttributeData");
    localStorage.removeItem("selectedBomAttributeData");

    //States
    dispatch(setBomData(null));
    dispatch(setStructureAttributesData(null));
    dispatch(setBomAttributesData(null));
    dispatch(setSelectedBom(null));
    dispatch(setSelectedStructureAttribute(null));
    dispatch(setSelectedBomAttribute(null));
    dispatch(setIsAssemblySelected(false));
    dispatch(setGlbUrl(null));
    dispatch(setSvgUrl(null));
  };

  // Function to refetch assembly data with enhanced error handling
  const refetchAssemblyData = async () => {
    if (structure.fert?.fert_no && structure.aggregate?.agg_code) {
      try {
        const result = await postPartsAssemblyList({
          fert_no: String(structure.fert.fert_no),
          agg_code: String(structure.aggregate.agg_code),
        }).unwrap();
        return result;
      } catch (error) {
        throw error;
      }
    } else {
      console.warn("⚠️ Missing fert_no or agg_code for assembly refetch");
    }
  };

  // Update local aggregateData after edit to reflect changes immediately
  const updateLocalAggregateData = (updatedAggregate: any) => {
    setAggregateData((prevData: any[]) =>
      prevData.map((aggregate: any) =>
        aggregate.agg_code === updatedAggregate.agg_code
          ? updatedAggregate
          : aggregate
      )
    );
  };

  // Enhanced success callback for Edit component
  const handleEditSuccess = async (updatedAggregate: any) => {
    // Update local aggregateData FIRST
    updateLocalAggregateData(updatedAggregate);

    // Create the updated structure
    const updatedStructure = {
      ...structure,
      aggregate: updatedAggregate,
    };

    localStorage.setItem(
      "selectedAggregateItem",
      JSON.stringify(updatedAggregate)
    );
    localStorage.setItem(
      "aggregateStructure",
      JSON.stringify(updatedStructure)
    );

    // Add a small delay before refetching to ensure localStorage persists
    setTimeout(async () => {
      await refetchAssemblyData();
    }, 100);
  };

  // Update aggregateData when initialAggregateData changes
  useEffect(() => {
    if (initialAggregateData) {
      setAggregateData(initialAggregateData);
    }
  }, [initialAggregateData]);

  // Restore aggregate state and assembly data on component mount
  useEffect(() => {
    const restoreFromLocalStorage = async () => {
      const savedOpenAggregate = localStorage.getItem("openAggregate");
      const savedAggregateStructure =
        localStorage.getItem("aggregateStructure");
      const savedSelectedAggregate = localStorage.getItem(
        "selectedAggregateItem"
      );

      if (
        savedOpenAggregate &&
        savedAggregateStructure &&
        savedSelectedAggregate &&
        aggregateData?.length > 0
      ) {
        try {
          const parsedStructure = JSON.parse(savedAggregateStructure);
          const parsedSelectedItem = JSON.parse(savedSelectedAggregate);

          // Verify that the saved aggregate still exists in current data
          const id = Number(savedOpenAggregate.replace("aggregate-", ""));
          const existingAggregate = aggregateData.find(
            (a: any) => a.agg_id === id // ✅ CORRECT: comparing agg_id with agg_id
          );

          if (existingAggregate) {
            // Restore Redux state
            dispatch(setStructure(parsedStructure));
            dispatch(setSelectedItem(parsedSelectedItem));
            dispatch(setSelectedLevel("aggregate"));

            // Restore assembly data if aggregate is open
            if (structure.fert?.fert_no) {
              await postPartsAssemblyList({
                fert_no: String(structure.fert.fert_no),
                agg_code: String(existingAggregate.agg_code),
              });
            }

            // Add scroll after data is loaded
            setTimeout(() => {
              scrollToDeepestSelection();
            }, 100);
          } else {
            // Clear localStorage if aggregate no longer exists
            clearChildStoredData();
            setOpenAggregate("");
          }
        } catch (error) {
          // Clear all child data if there's an error
          clearChildStoredData();
          setOpenAggregate("");
        }
      }
    };

    if (aggregateData && aggregateData.length > 0) {
      restoreFromLocalStorage();
    }
  }, [aggregateData, dispatch, postPartsAssemblyList, structure.fert?.fert_no]);

  // UPDATED: Accordion toggle with level-specific cut operation check
  const handleAccordionToggle = async (val?: string) => {
    try {
      if (isAnyOperationActive) return;

      const newOpenAggregate = val || "";

      if (!isEditable) {
        setOpenAggregate(newOpenAggregate);
      }

      // Update localStorage
      localStorage.setItem("openAggregate", newOpenAggregate);

      if (val) {
        const id = Number(val.replace("aggregate-", ""));
        const selectedAggregate = aggregateData.find(
          (a: any) => a.agg_id === id
        );

        if (selectedAggregate) {
          const newStructure = {
            ...structure,
            aggregate: { ...selectedAggregate },
          };

          dispatch(setSelectedItem(selectedAggregate));
          dispatch(setSelectedLevel("aggregate"));
          dispatch(setStructure(newStructure));

          // Save to localStorage
          localStorage.setItem(
            "aggregateStructure",
            JSON.stringify(newStructure)
          );
          localStorage.setItem(
            "selectedAggregateItem",
            JSON.stringify(selectedAggregate)
          );
        }

        await postPartsAssemblyList({
          fert_no: String(structure.fert.fert_no),
          agg_code: String(selectedAggregate?.agg_code),
        });

        // Add scroll after opening accordion
        setTimeout(() => {
          scrollToSelectedItem("aggregate");
        }, 100);
      } else {
        const resetStructure = {
          ...structure,
          aggregate: {},
          assembly: {},
        };

        dispatch(setSelectedItem(null));
        dispatch(setSelectedLevel("fert"));
        dispatch(setStructure(resetStructure));

        // Clear ALL child-level  data
        clearChildStoredData();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSortDragStart = (e: React.DragEvent, index: number) => {
    console.log(e);
    setDraggedIndex(index);
  };

  const handleSortDragOver = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const updated = [...aggregateData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setAggregateData(updated);
    setDraggedIndex(targetIndex);
  };

  const handleSortDrop = () => {
    setDraggedIndex(null);
  };

  //Handle sort save functionality with automatic refetch
  const handleSortSave = async () => {
    try {
      // Create sort_order array based on current aggregateData order (index + 1)
      const sortOrder = aggregateData.map((_: any, index: number) => index + 1);

      const payload = {
        sort_order: sortOrder,
        data: {
          level: "aggregate",
        },
      };

      await postPartsSort(payload).unwrap();
      toast.success("Aggregate order saved successfully!");

      // Turn off sortable mode
      dispatch(
        setOperationByLevel({
          level: "aggregate",
          operation: "isSortable",
          value: false,
        })
      );

      // Clear original data after successful save
      setOriginalAggregateData([]);

      // ADDED: Automatic refetch after sorting (like in edit functionality)
      setTimeout(async () => {
        try {
          // Refetch the current level data to get the updated sort order from server
          if (structure.fert?.fert_no) {
            await postPartsAssemblyList({
              fert_no: String(structure.fert.fert_no),
              agg_code: String(structure.aggregate?.agg_code),
            });
          }
        } catch (error) {
          console.log("Error refetching data after sorting:", error);
        }
      }, 100);
    } catch (error) {
      console.error("Error saving aggregate sort order:", error);
      toast.error("Failed to save aggregate order");
    }
  };

  // ADD: Handle sort cancel functionality
  const handleSortCancel = () => {
    // Revert to original data
    setAggregateData([...originalAggregateData]);
    setDraggedIndex(null);

    // Turn off sortable mode
    dispatch(
      setOperationByLevel({
        level: "aggregate",
        operation: "isSortable",
        value: false,
      })
    );

    // Clear original data
    setOriginalAggregateData([]);
  };

  return (
    <div className="relative">
      <Accordion
        type="single"
        collapsible
        onValueChange={handleAccordionToggle}
        value={openAggregate}
      >
        {aggregateData?.map((aggregate: any, idx: any) => {
          const val = `aggregate-${aggregate.agg_id}`;
          const isOpen = openAggregate === val;
          const isSel = selectedItem?.agg_id === aggregate.agg_id;

          return (
            <AccordionItem
              key={aggregate.agg_id}
              value={val}
              className="border-none"
            >
              <Menu
                selectedItem={aggregate}
                allowedOperations={allowedAggregateOperations}
                enabledOperations={enabledAggregateOperations}
                level="aggregate"
              >
                <Sort
                  index={idx}
                  isSortable={isSortable}
                  onDragStart={handleSortDragStart}
                  onDragOver={handleSortDragOver}
                  onDrop={handleSortDrop}
                  className={`px-3 rounded-sm hover:bg-accent ${
                    isSortable ? "cursor-move" : "cursor-pointer"
                  }`}
                  onContextMenu={() => {
                    dispatch(setSelectedItem(aggregate));
                    dispatch(setSelectedLevel("aggregate"));
                    dispatch(
                      setStructure({
                        ...structure,
                        aggregate: { ...aggregate },
                      })
                    );
                  }}
                >
                  {isEditable && isSel ? (
                    <div className="flex items-center gap-2 py-1.5">
                      <Edit
                        isSelected={isSel}
                        item={aggregate}
                        labelKey="aggregate_name"
                        iconBefore=""
                        onSuccess={handleEditSuccess}
                      />
                    </div>
                  ) : isAnyOperationActive ||
                    operationsByLevel.aggregate?.isCut === true ? (
                    // When operations are active, show a disabled version
                    <div className="flex justify-start items-center gap-2 text-md py-1.5 opacity-85 cursor-not-allowed">
                      {isOpen ? (
                        <CircleMinus className="w-[18px] text-secondary" />
                      ) : (
                        <CirclePlus className="w-[18px] text-gray-800" />
                      )}
                      <p
                        className={`text-md ${
                          isOpen ? "font-bold" : "font-normal"
                        }`}
                      >
                        {aggregate.aggregate_name?.toUpperCase()}
                      </p>
                    </div>
                  ) : (
                    // When operations are not active, show the normal accordion trigger
                    <AccordionTrigger
                      value={val}
                      className="justify-start items-center gap-2 text-md no-underline hover:no-underline [&>svg:last-child]:hidden m-0 py-1.5 cursor-pointer"
                    >
                      {isOpen ? (
                        <CircleMinus className="w-[18px] text-secondary" />
                      ) : (
                        <CirclePlus className="w-[18px] text-gray-800" />
                      )}
                      <p
                        className={`text-md ${
                          isOpen ? "font-bold" : "font-normal"
                        }`}
                      >
                        {aggregate.aggregate_name?.toUpperCase()}
                      </p>
                    </AccordionTrigger>
                  )}
                </Sort>
              </Menu>

              <AccordionContent className="p-0 m-0">
                {isAssemblyLoading ? (
                  <h1 className="text-muted text sm italic ml-5 mb-2">
                    Loading...
                  </h1>
                ) : isAssemblyError || assemblyData?.data?.length === 0 ? (
                  <h1 className="text-muted-foreground text sm italic ml-5 mb-2">
                    No assembly available!
                  </h1>
                ) : (
                  <Assembly initialAssemblyData={assemblyData?.data || []} />
                )}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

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

      <CreateStructure onSuccess={refetchAssemblyData} />
    </div>
  );
};

export default Aggregate;
