// import { useLayoutEffect, useRef, useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { RootState } from "@/redux/store/store";

// // Global Components
// import GlobalTable from "@/components/core/table";

// // UI Components
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";

// // Table
// import { CellContext, ColumnDef } from "@tanstack/react-table";

// // Redux
// import { setPrintRefHtml } from "@/redux/slice/state/global/globalSlice";
// import { useDispatch } from "react-redux";

// interface BomProps {
//   callout: string;
//   part_no: string;
//   part_desc: string;
//   qty: number;
//   remarks: string | null;
//   orderQuantity?: number;
//   part_type?: string;
// }

// interface BomComponentProps {
//   bomData: BomProps[];
//   isLoading?: boolean;
//   error?: boolean;
// }

// const Bom = ({
//   bomData,
//   isLoading = false,
//   error = false,
// }: BomComponentProps) => {
//   const dispatch = useDispatch();
//   const printRef = useRef<HTMLDivElement>(null);
//   const tableContainerRef = useRef<HTMLDivElement>(null);
//   const [bomDataState, setBomDataState] = useState<BomProps[]>([]);
//   const prevHighlightPartsRef = useRef<number[]>([]);

//   // Get highlighted parts from Redux
//   const { highlightParts } = useSelector((state: RootState) => state.parts);

//   // Enhanced data loading with proper validation and initialization
//   useEffect(() => {
//     if (bomData && Array.isArray(bomData) && bomData.length > 0) {
//       const initializedData = bomData.map((item) => ({
//         ...item,
//         orderQuantity: item.orderQuantity || 0,
//       }));
//       setBomDataState(initializedData);
//     } else {
//       setBomDataState([]);
//     }
//   }, [bomData]);

//   // Auto-scroll based on highlight state
//   useEffect(() => {
//     if (bomDataState.length > 0 && tableContainerRef.current) {
//       // Check if highlightParts has actually changed
//       const hasChanged =
//         JSON.stringify(prevHighlightPartsRef.current) !==
//         JSON.stringify(highlightParts);

//       if (hasChanged) {
//         // Small delay to ensure table is fully rendered
//         setTimeout(() => {
//           if (highlightParts.length > 0) {
//             // If there are highlighted parts, scroll to the last highlighted part
//             const lastHighlightedCallout =
//               highlightParts[highlightParts.length - 1];

//             // Find the index of this callout in the BOM data
//             const lastHighlightedIndex = bomDataState.findIndex((item) => {
//               const calloutNumber = parseInt(item.callout);
//               return calloutNumber === lastHighlightedCallout;
//             });

//             if (lastHighlightedIndex !== -1) {
//               scrollToRow(lastHighlightedIndex);
//             }
//           } else {
//             // If no parts are highlighted, scroll to the top
//             scrollToTop();
//           }
//         }, 100);

//         // Update the ref to track current state
//         prevHighlightPartsRef.current = [...highlightParts];
//       }
//     }
//   }, [highlightParts, bomDataState]);

//   // Function to scroll to top of the table
//   const scrollToTop = () => {
//     if (!tableContainerRef.current) return;

//     tableContainerRef.current.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   // Function to scroll to specific row
//   const scrollToRow = (rowIndex: number) => {
//     if (!tableContainerRef.current) return;

//     // Find the table row element
//     const tableElement = tableContainerRef.current.querySelector("table");
//     if (!tableElement) return;

//     const tbody = tableElement.querySelector("tbody");
//     if (!tbody) return;

//     const targetRow = tbody.children[rowIndex] as HTMLElement;
//     if (!targetRow) return;

//     // Always scroll to the target row (remove visibility check to ensure it always scrolls)
//     const containerHeight = tableContainerRef.current.clientHeight;
//     const rowHeight = targetRow.offsetHeight;
//     const scrollTop = targetRow.offsetTop - containerHeight / 2 + rowHeight / 2;

//     tableContainerRef.current.scrollTo({
//       top: Math.max(0, scrollTop),
//       behavior: "smooth",
//     });

//     setTimeout(() => {
//       targetRow.style.backgroundColor = "";
//     }, 1500);
//   };

//   // Save updated print DOM
//   useLayoutEffect(() => {
//     if (printRef.current) {
//       dispatch(
//         setPrintRefHtml({
//           key: "bom",
//           html: printRef.current.outerHTML,
//         })
//       );
//     }
//   }, [dispatch, bomDataState]);

//   const handleUpdateOrderQuantity = (rowIndex: number, change: number) => {
//     setBomDataState((prev) => {
//       return prev.map((item, index) => {
//         if (index === rowIndex) {
//           const current = Number(item.orderQuantity) || 0;
//           return {
//             ...item,
//             orderQuantity: Math.max(0, current + change),
//           };
//         }
//         return item;
//       });
//     });
//   };

//   const handleInputChange = (rowIndex: number, value: string) => {
//     if (/^\d*$/.test(value)) {
//       setBomDataState((prev) => {
//         return prev.map((item, index) =>
//           index === rowIndex
//             ? { ...item, orderQuantity: value === "" ? 0 : parseInt(value) }
//             : item
//         );
//       });
//     }
//   };

//   // Helper function to check if a part is highlighted
//   const isPartHighlighted = (callout: string): boolean => {
//     const calloutNumber = parseInt(callout);
//     return highlightParts.includes(calloutNumber);
//   };

//   const bomColumns: ColumnDef<BomProps>[] = [
//     {
//       accessorKey: "callout",
//       header: "Callout",
//       cell: (context: CellContext<BomProps, any>) => {
//         const callout = context.getValue();
//         const isHighlighted = isPartHighlighted(callout);

//         return (
//           <div
//             className={`flex items-center ${
//               isHighlighted
//                 ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
//                 : ""
//             }`}
//           >
//             {callout}
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "part_no",
//       header: "Part No.",
//       cell: (context: CellContext<BomProps, any>) => {
//         const row = context.row.original;
//         const partType = row.part_type;
//         const hasPartType = partType && partType.trim() !== "";
//         const isHighlighted = isPartHighlighted(row.callout);

//         return (
//           <div
//             className={`flex items-center gap-2 ${
//               isHighlighted
//                 ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
//                 : ""
//             }`}
//           >
//             <span>{row.part_no}</span>
//             {hasPartType && (
//               <span className="text-white text-[9px] font-semibold w-7 h-7 rounded-sm flex justify-center items-center bg-blue-500">
//                 OP
//               </span>
//             )}
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "part_desc",
//       header: "Part Description",
//       cell: (context: CellContext<BomProps, any>) => {
//         const value = context.getValue();
//         const row = context.row.original;
//         const isHighlighted = isPartHighlighted(row.callout);

//         return (
//           <div
//             className={`${
//               isHighlighted
//                 ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
//                 : ""
//             }`}
//           >
//             {value}
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "qty",
//       header: "Qty",
//       cell: (context: CellContext<BomProps, any>) => {
//         const value = context.getValue();
//         const row = context.row.original;
//         const isHighlighted = isPartHighlighted(row.callout);

//         return (
//           <div
//             className={`${
//               isHighlighted
//                 ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
//                 : ""
//             }`}
//           >
//             {value}
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "remarks",
//       header: "Remarks",
//       cell: (context: CellContext<BomProps, any>) => {
//         const value = context.getValue();
//         const row = context.row.original;
//         const isHighlighted = isPartHighlighted(row.callout);

//         return (
//           <div
//             className={`${
//               isHighlighted
//                 ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
//                 : ""
//             }`}
//           >
//             {value}
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "orderQuantity",
//       header: "Order Quantity",
//       meta: { disableDashFallback: true },
//       cell: (context: CellContext<BomProps, any>) => {
//         const rowIndex = context.row.index;
//         const value = context.getValue<number>() || 0;
//         const isSelected = context.row.getIsSelected();
//         // const row = context.row.original;

//         return (
//           <div className={`flex `}>
//             <Button
//               className="w-6 h-6 bg-gray-600 hover:bg-gray-700 rounded-sm rounded-tr-none rounded-br-none"
//               size="sm"
//               onClick={() => handleUpdateOrderQuantity(rowIndex, -1)}
//               disabled={!isSelected || value <= 0}
//             >
//               -
//             </Button>
//             <Input
//               type="text"
//               value={typeof value === "number" ? value.toString() : "0"}
//               onChange={(e) => handleInputChange(rowIndex, e.target.value)}
//               disabled={!isSelected}
//               className="bg-gray-200 w-9 h-6 px-1 text-sm text-center rounded-none border-0 outline-none ring-0"
//             />
//             <Button
//               className="w-6 h-6 bg-gray-600 hover:bg-gray-700 rounded-sm rounded-tl-none rounded-bl-none"
//               size="sm"
//               onClick={() => handleUpdateOrderQuantity(rowIndex, 1)}
//               disabled={!isSelected}
//             >
//               +
//             </Button>
//           </div>
//         );
//       },
//     },
//   ];

//   // Handle loading state
//   if (isLoading) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-2"></div>
//           <div>Loading BOM data...</div>
//         </div>
//       </div>
//     );
//   }

//   // Handle error state
//   if (error) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="text-center text-red-600">
//           <div className="text-xl mb-2">⚠️</div>
//           <div>Error loading BOM data</div>
//           <div className="text-sm text-gray-500 mt-1">
//             Please try refreshing the page
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Handle empty data state
//   if (!bomDataState) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="text-center text-gray-500">
//           <div className="text-sm mt-1">Data will appear here once loaded</div>
//         </div>
//       </div>
//     );
//   }

//   if (bomDataState.length === 0) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="text-center text-gray-500">
//           <div className="text-sm mt-1">
//             No BOM data available for this assembly{" "}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full h-full">
//       <div className="w-full h-full overflow-auto" ref={tableContainerRef}>
//         <div ref={printRef}>
//           <GlobalTable<BomProps>
//             data={bomDataState}
//             columns={bomColumns}
//             enableStickyFirstColumn
//             enableRowSelection
//             loading={false}
//             error={false}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Bom;

import { useLayoutEffect, useRef, useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

// Global Components
import GlobalTable from "@/components/core/table";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Table
import { CellContext, ColumnDef } from "@tanstack/react-table";

//Types
import { BomProps, BomComponentProps } from "./types";

// Redux
import { setPrintRefHtml } from "@/redux/slice/state/global/globalSlice";
import { useDispatch } from "react-redux";
import { usePostObSbSpApDetailsMutation } from "@/redux/slice/api/parts/partsApiSlice";

import TagModal from "./component/tagModal";

const Bom = ({
  bomData,
  isLoading = false,
  error = false,
}: BomComponentProps) => {
  const dispatch = useDispatch();

  const printRef = useRef<HTMLDivElement>(null);
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const prevHighlightPartsRef = useRef<number[]>([]);

  const [postObSbSpApDetails] = usePostObSbSpApDetailsMutation();
  const [tagData, setTagData] = useState([]);

  const [bomDataState, setBomDataState] = useState<BomProps[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Get highlighted parts from Redux
  const { highlightParts } = useSelector((state: RootState) => state.parts);

  // Function to determine if a row can be selected - ONLY is_nls = true disables selection
  const getRowCanSelect = (row: BomProps) => {
    return !row.is_nls; // Only disable if is_nls is true
  };

  // Helper function to get tag info based on boolean flags
  const getTagInfo = (row: BomProps) => {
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

  // Helper function to get icon_text based on boolean flags
  const getIconText = (row: BomProps): string => {
    if (row.is_ap) return "ap";
    if (row.is_nls) return "ob";
    if (row.is_sb) return "sb";
    if (row.is_sp) return "sp";
    return "";
  };

  // Function to handle tag click
  const handleTagClick = async (row: BomProps) => {
    try {
      setIsModalOpen(true);
      const iconText = getIconText(row);
      const response = await postObSbSpApDetails({
        part_id: row.prt_dtl_id,
        icon_text: iconText,
      });
      setTagData(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Helper function to check if a part is highlighted
  const isPartHighlighted = (callout: string): boolean => {
    const calloutNumber = parseInt(callout);
    return highlightParts.includes(calloutNumber);
  };

  // Generate complete HTML for printing with pagination
  const generatePrintHTML = () => {
    if (!bomDataState || bomDataState.length === 0) {
      return "";
    }

    const itemsPerPage = 25;
    const totalPages = Math.ceil(bomDataState.length / itemsPerPage);
    let completeHTML = "";

    for (let page = 0; page < totalPages; page++) {
      const startIndex = page * itemsPerPage;
      const endIndex = Math.min(startIndex + itemsPerPage, bomDataState.length);
      const pageData = bomDataState.slice(startIndex, endIndex);

      const tableHTML = `
      <div style="width: 100%; padding: 20px; page-break-after: ${
        page === totalPages - 1 ? "avoid" : "always"
      }; box-sizing: border-box;">
        <div style="margin-bottom: 20px; text-align: center;">
          <h2 style="margin: 0; font-size: 16px; color: #333;">
            BOM Report - Page ${page + 1} of ${totalPages}
          </h2>
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 11px; font-family: Arial, sans-serif; table-layout: fixed;">
          <thead>
            <tr style="background-color: #f5f5f5;">
              <th style="border: 1px solid #ddd; padding: 6px; text-align: left; font-weight: bold; width: 8%;">Callout</th>
              <th style="border: 1px solid #ddd; padding: 6px; text-align: left; font-weight: bold; width: 20%;">Part No.</th>
              <th style="border: 1px solid #ddd; padding: 6px; text-align: left; font-weight: bold; width: 45%;">Part Description</th>
              <th style="border: 1px solid #ddd; padding: 6px; text-align: left; font-weight: bold; width: 7%;">Qty</th>
              <th style="border: 1px solid #ddd; padding: 6px; text-align: left; font-weight: bold; width: 20%;">Remarks</th>
            </tr>
          </thead>
          <tbody>
            ${pageData
              .map((item) => {
                const isHighlighted = isPartHighlighted(item.callout);
                const highlightStyle = isHighlighted
                  ? "background-color: #eff6ff; font-weight: bold; color: #2563eb;"
                  : "";
                const hasPartType =
                  item.part_type && item.part_type.trim() !== "";
                const tagInfo = getTagInfo(item);

                let tagHTML = "";
                if (tagInfo) {
                  tagHTML = `<span style="background-color: ${tagInfo.printColor}; color: white; font-size: 8px; padding: 1px 3px; border-radius: 2px; margin-left: 4px; font-weight: bold;">${tagInfo.text}</span>`;
                } else if (hasPartType) {
                  tagHTML =
                    '<span style="background-color: #3b82f6; color: white; font-size: 8px; padding: 1px 3px; border-radius: 2px; margin-left: 4px; font-weight: bold;">OP</span>';
                }

                return `
                  <tr style="${highlightStyle}">
                    <td style="border: 1px solid #ddd; padding: 6px; word-wrap: break-word;">${
                      item.callout
                    }</td>
                    <td style="border: 1px solid #ddd; padding: 6px; word-wrap: break-word;">
                      ${item.part_no}
                      ${tagHTML}
                    </td>
                    <td style="border: 1px solid #ddd; padding: 6px; word-wrap: break-word;">${
                      item.part_desc
                    }</td>
                    <td style="border: 1px solid #ddd; padding: 6px; word-wrap: break-word;">${
                      item.qty
                    }</td>
                    <td style="border: 1px solid #ddd; padding: 6px; word-wrap: break-word;">${
                      item.remarks || "-"
                    }</td>
                  </tr>
                `;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    `;
      completeHTML += tableHTML;
    }

    return completeHTML;
  };

  // Enhanced data loading with proper validation and initialization
  useEffect(() => {
    if (bomData && Array.isArray(bomData) && bomData.length > 0) {
      const initializedData = bomData.map((item) => {
        return {
          ...item,
          // Only replace part_no with "NLS" if is_nls is true
          part_no: item.is_nls ? "NLS" : item.part_no,
          orderQuantity: item.orderQuantity || 0,
        };
      });
      setBomDataState(initializedData);
    } else {
      setBomDataState([]);
    }
  }, [bomData]);

  // Auto-scroll based on highlight state
  useEffect(() => {
    if (bomDataState.length > 0 && tableContainerRef.current) {
      // Check if highlightParts has actually changed
      const hasChanged =
        JSON.stringify(prevHighlightPartsRef.current) !==
        JSON.stringify(highlightParts);

      if (hasChanged) {
        // Small delay to ensure table is fully rendered
        setTimeout(() => {
          if (highlightParts.length > 0) {
            // If there are highlighted parts, scroll to the last highlighted part
            const lastHighlightedCallout =
              highlightParts[highlightParts.length - 1];

            // Find the index of this callout in the BOM data
            const lastHighlightedIndex = bomDataState.findIndex((item) => {
              const calloutNumber = parseInt(item.callout);
              return calloutNumber === lastHighlightedCallout;
            });

            if (lastHighlightedIndex !== -1) {
              scrollToRow(lastHighlightedIndex);
            }
          } else {
            // If no parts are highlighted, scroll to the top
            scrollToTop();
          }
        }, 100);

        // Update the ref to track current state
        prevHighlightPartsRef.current = [...highlightParts];
      }
    }
  }, [highlightParts, bomDataState]);

  // Function to scroll to top of the table
  const scrollToTop = () => {
    if (!tableContainerRef.current) return;

    tableContainerRef.current.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Function to scroll to specific row
  const scrollToRow = (rowIndex: number) => {
    if (!tableContainerRef.current) return;

    // Find the table row element
    const tableElement = tableContainerRef.current.querySelector("table");
    if (!tableElement) return;

    const tbody = tableElement.querySelector("tbody");
    if (!tbody) return;

    const targetRow = tbody.children[rowIndex] as HTMLElement;
    if (!targetRow) return;

    // Always scroll to the target row (remove visibility check to ensure it always scrolls)
    const containerHeight = tableContainerRef.current.clientHeight;
    const rowHeight = targetRow.offsetHeight;
    const scrollTop = targetRow.offsetTop - containerHeight / 2 + rowHeight / 2;

    tableContainerRef.current.scrollTo({
      top: Math.max(0, scrollTop),
      behavior: "smooth",
    });

    setTimeout(() => {
      targetRow.style.backgroundColor = "";
    }, 1500);
  };

  // Save updated print DOM - Updated to generate complete HTML
  useLayoutEffect(() => {
    const printHTML = generatePrintHTML();
    dispatch(
      setPrintRefHtml({
        key: "bom",
        html: printHTML,
      })
    );
  }, [dispatch, bomDataState, highlightParts]);

  const handleUpdateOrderQuantity = (rowIndex: number, change: number) => {
    setBomDataState((prev) => {
      return prev.map((item, index) => {
        if (index === rowIndex) {
          const current = Number(item.orderQuantity) || 0;
          return {
            ...item,
            orderQuantity: Math.max(0, current + change),
          };
        }
        return item;
      });
    });
  };

  const handleInputChange = (rowIndex: number, value: string) => {
    if (/^\d*$/.test(value)) {
      setBomDataState((prev) => {
        return prev.map((item, index) =>
          index === rowIndex
            ? { ...item, orderQuantity: value === "" ? 0 : parseInt(value) }
            : item
        );
      });
    }
  };

  const bomColumns: ColumnDef<BomProps>[] = [
    {
      accessorKey: "callout",
      header: "Callout",
      cell: (context: CellContext<BomProps, any>) => {
        const callout = context.getValue();
        const isHighlighted = isPartHighlighted(callout);

        return (
          <div
            className={`flex items-center ${
              isHighlighted
                ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
                : ""
            }`}
          >
            {callout}
          </div>
        );
      },
    },
    {
      accessorKey: "part_no",
      header: "Part No.",
      cell: (context: CellContext<BomProps, any>) => {
        const row = context.row.original;
        const isHighlighted = isPartHighlighted(row.callout);
        const tagInfo = getTagInfo(row);

        return (
          <div
            className={`flex items-center gap-2 ${
              isHighlighted
                ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
                : ""
            }`}
          >
            <span>{row.part_no}</span>
            {tagInfo && (
              <span
                className={`text-white text-[8px] font-bold w-6 h-6 rounded-sm flex justify-center items-center cursor-pointer hover:opacity-80 transition-opacity ${tagInfo.bgColor}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleTagClick(row);
                }}
                title={`Click to see ${tagInfo.text} details`}
              >
                {tagInfo.text}
              </span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "part_desc",
      header: "Part Description",
      cell: (context: CellContext<BomProps, any>) => {
        const value = context.getValue();
        const row = context.row.original;
        const isHighlighted = isPartHighlighted(row.callout);

        return (
          <div
            className={`${
              isHighlighted
                ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
                : ""
            }`}
          >
            {value}
          </div>
        );
      },
    },
    {
      accessorKey: "qty",
      header: "Qty",
      cell: (context: CellContext<BomProps, any>) => {
        const value = context.getValue();
        const row = context.row.original;
        const isHighlighted = isPartHighlighted(row.callout);

        return (
          <div
            className={`${
              isHighlighted
                ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
                : ""
            }`}
          >
            {value}
          </div>
        );
      },
    },
    {
      accessorKey: "remarks",
      header: "Remarks",
      cell: (context: CellContext<BomProps, any>) => {
        const value = context.getValue();
        const row = context.row.original;
        const isHighlighted = isPartHighlighted(row.callout);

        return (
          <div
            className={`${
              isHighlighted
                ? "font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded"
                : ""
            }`}
          >
            {value}
          </div>
        );
      },
    },
    {
      accessorKey: "orderQuantity",
      header: "Order Quantity",
      meta: { disableDashFallback: true },
      cell: (context: CellContext<BomProps, any>) => {
        const rowIndex = context.row.index;
        const value = context.getValue<number>() || 0;
        const isSelected = context.row.getIsSelected();

        return (
          <div className={`flex `}>
            <Button
              className="w-6 h-6 bg-gray-600 hover:bg-gray-700 rounded-sm rounded-tr-none rounded-br-none"
              size="sm"
              onClick={() => handleUpdateOrderQuantity(rowIndex, -1)}
              disabled={!isSelected || value <= 0}
            >
              -
            </Button>
            <Input
              type="text"
              value={typeof value === "number" ? value.toString() : "0"}
              onChange={(e) => handleInputChange(rowIndex, e.target.value)}
              disabled={!isSelected}
              className="bg-gray-200 w-9 h-6 px-1 text-sm text-center rounded-none border-0 outline-none ring-0"
            />
            <Button
              className="w-6 h-6 bg-gray-600 hover:bg-gray-700 rounded-sm rounded-tl-none rounded-bl-none"
              size="sm"
              onClick={() => handleUpdateOrderQuantity(rowIndex, 1)}
              disabled={!isSelected}
            >
              +
            </Button>
          </div>
        );
      },
    },
  ];

  // Handle loading state
  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-2"></div>
          <div>Loading BOM data...</div>
        </div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center text-red-600">
          <div className="text-xl mb-2">⚠️</div>
          <div>Error loading BOM data</div>
          <div className="text-sm text-gray-500 mt-1">
            Please try refreshing the page
          </div>
        </div>
      </div>
    );
  }

  // Handle empty data state
  if (!bomDataState) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center text-gray-500">
          <div className="text-sm mt-1">Data will appear here once loaded</div>
        </div>
      </div>
    );
  }

  if (bomDataState.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="text-center text-gray-500">
          <div className="text-sm mt-1">
            No BOM data available for this assembly{" "}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <div className="w-full h-full overflow-auto" ref={tableContainerRef}>
        <div ref={printRef}>
          <GlobalTable<BomProps>
            data={bomDataState}
            columns={bomColumns}
            enableStickyFirstColumn
            enableRowSelection
            getRowCanSelect={getRowCanSelect}
            loading={false}
            error={false}
          />
        </div>

        <TagModal
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          tagData={tagData}
        />
      </div>
    </div>
  );
};

export default Bom;
