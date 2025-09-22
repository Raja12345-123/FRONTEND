// import { useState } from "react";

// //UI Components
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";

// //Assets
// import minus from "@/assets/icons/accordionMinus.svg";
// import plus from "@/assets/icons/accordionPlus.svg";

// //Components
// import Assembly from "../assembly";

// //Types
// import { AggregateProps } from "../../types";

// //Redux
// import { useLazyGetPartsAssemblyQuery } from "@/redux/slice/api/parts/partsApiSlice";

// const Aggregate = ({
//   aggregates,
//   isLoading,
//   selectedAssemblyId,
//   setSelectedAssemblyId,
// }: AggregateProps) => {
//   const [openAggregate, setOpenAggregate] = useState<string>(""); // Open accordion state
//   const [assemblies, setAssemblies] = useState<Record<number, any[]>>({}); // Cached assemblies

//   const [fetchAssemblies, { isFetching: isAssemblyFetching }] =
//     useLazyGetPartsAssemblyQuery(); // Fetch assemblies API

//   const handleAggregateToggle = async (val: string | undefined) => {
//     const aggVal = val || "";
//     setOpenAggregate(aggVal); // Toggle accordion open state
//     const aggregateId = parseInt(aggVal);
//     if (aggregateId && !assemblies[aggregateId]) {
//       const { data } = await fetchAssemblies(String(aggregateId)); // Fetch if not cached
//       if (data) {
//         setAssemblies((prev) => ({ ...prev, [aggregateId]: data })); // Cache data
//       }
//     }
//   };

//   // Loading state
//   if (isLoading) {
//     return (
//       <div className="ml-7 text-sm">
//         <p className="text-xs text-gray-600 italics">Loading...</p>
//       </div>
//     );
//   }

//   // No Data
//   if (!aggregates.length) {
//     return (
//       <div className="ml-7 text-sm">
//         <p className="text-xs text-gray-600 italics">No Aggregates Found!</p>
//       </div>
//     );
//   }

//   return (
//     <Accordion
//       type="single"
//       collapsible
//       value={openAggregate}
//       onValueChange={handleAggregateToggle} // Accordion toggle handler
//     >
//       {aggregates.map((agg: any) => {
//         const aggVal = agg.id.toString();
//         const isOpen = openAggregate === aggVal;

//         return (
//           <AccordionItem
//             key={agg.id}
//             value={aggVal}
//             className="border-none ml-7"
//           >
//             <AccordionTrigger className="justify-start items-center gap-2 text-sm no-underline hover:no-underline cursor-pointer [&>svg]:hidden m-0 py-2">
//               <img
//                 src={isOpen ? minus : plus}
//                 alt="arrow"
//                 className="w-4 h-4"
//               />{" "}
//               {/* Expand/collapse icon */}
//               {agg.aggregate_name}
//             </AccordionTrigger>
//             <AccordionContent className="p-0 m-0">
//               <Assembly
//                 assemblies={assemblies[agg.id] || []} // Pass assemblies
//                 isLoading={isAssemblyFetching} // Loading state
//                 selectedAssemblyId={selectedAssemblyId}
//                 setSelectedAssemblyId={setSelectedAssemblyId}
//               />
//             </AccordionContent>
//           </AccordionItem>
//         );
//       })}
//     </Accordion>
//   );
// };

// export default Aggregate;
