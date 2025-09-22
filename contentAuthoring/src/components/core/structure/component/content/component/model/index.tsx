// import { useState } from "react";

// //UI Components
// import {
//   Accordion,
//   AccordionItem,
//   AccordionTrigger,
//   AccordionContent,
// } from "@/components/ui/accordion";

// //Assets
// import minus from "@/assets/icons/accordionMinus.svg";
// import plus from "@/assets/icons/accordionPlus.svg";

// //Components
// // import Aggregate from "../aggregate";

// //Types
// import { ModelProps } from "../../types";

// //Redux
// // import { useLazyGetPartsAggregateQuery } from "@/redux/slice/api/parts/partsApiSlice";

// const Model = ({
//   models,
//   emissionId,
// }: // selectedAssemblyId,
// // setSelectedAssemblyId,
// // isLoading,
// ModelProps) => {
//   const [openModel, setOpenModel] = useState<string>(""); // Open accordion state
//   // const [aggregates, setAggregates] = useState<Record<number, any[]>>({}); // Cached aggregates

//   // const [fetchAggregates, { isFetching: isAggregateFetching }] =
//   //   useLazyGetPartsAggregateQuery(); // Fetch aggregates API

//   const handleModelToggle = async (val: string | undefined) => {
//     setOpenModel(val || ""); // Toggle open model
//     // const modelId = parseInt(val?.split("-")[2] || "0");
//     // if (modelId && !aggregates[modelId]) {
//     //   // const { data } = await fetchAggregates(String(modelId)); // Fetch if not cached
//     //   // if (data) {
//     //   //   setAggregates((prev) => ({ ...prev, [modelId]: data })); // Cache aggregates
//     //   // }
//     // }
//   };

//   // Loading
//   // if (isLoading) {
//   //   return (
//   //     <div className="ml-6 text-sm">
//   //       <p className="text-xs text-gray-600 italics">Loading...</p>{" "}
//   //     </div>
//   //   );
//   // }

//   // No data
//   // if (!models.length) {
//   //   return (
//   //     <div className="ml-6 text-sm">
//   //       <p className="text-xs text-gray-600 italics"> No Models Found!</p>{" "}
//   //     </div>
//   //   );
//   // }

//   return (
//     <Accordion type="single" collapsible onValueChange={handleModelToggle}>
//       {models.map((model: any) => {
//         const modelVal = `model-${emissionId}-${model.id}`;
//         const isOpen = openModel === modelVal;

//         return (
//           <AccordionItem
//             key={model.id}
//             value={modelVal}
//             className="border-none ml-6 w-full"
//           >
//             <AccordionTrigger className="justify-start items-center gap-2 text-sm no-underline hover:no-underline cursor-pointer [&>svg]:hidden m-0 py-2 w-full">
//               <img
//                 src={isOpen ? minus : plus}
//                 alt="arrow"
//                 className="w-4 h-4"
//               />
//               {/* Expand/collapse icon */}
//               {model.model_no}
//             </AccordionTrigger>
//             <AccordionContent className="p-0 m-0">
//               {/* <Aggregate
//                 aggregates={aggregates[model.id] || []} // Pass aggregates
//                 modelId={model.id}
//                 // isLoading={isAggregateFetching} // Loading state
//                 selectedAssemblyId={selectedAssemblyId}
//                 setSelectedAssemblyId={setSelectedAssemblyId}
//               /> */}
//             </AccordionContent>
//           </AccordionItem>
//         );
//       })}
//     </Accordion>
//   );
// };

// export default Model;
