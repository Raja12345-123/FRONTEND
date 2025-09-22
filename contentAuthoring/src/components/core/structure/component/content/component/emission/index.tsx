// import { useState } from "react";

// //Assets
// import minus from "@/assets/icons/accordionMinus.svg";
// import plus from "@/assets/icons/accordionPlus.svg";

// //UI Components
// import {
//   Accordion,
//   AccordionItem,
//   AccordionTrigger,
//   AccordionContent,
// } from "@/components/ui/accordion";

// //Components
// import Model from "../model";

// //Types
// import { EmissionProps } from "../../types";

// //Redux
// import { useLazyGetPartsModelQuery } from "@/redux/slice/api/parts/partsApiSlice";

// const Emission = ({ emissions, marketId, isLoading }: EmissionProps) => {
//   const [openEmission, setOpenEmission] = useState<string>(""); // Open accordion state
//   const [models, setModels] = useState<Record<number, any[]>>({}); // Cached models
//   const [selectedAssemblyId, setSelectedAssemblyId] = useState<number | null>(
//     null
//   ); // Selected assembly ID

//   const [fetchModels, { isFetching: isModelFetching }] =
//     useLazyGetPartsModelQuery(); // Fetch models API

//   const handleEmissionToggle = async (val: string | undefined) => {
//     setOpenEmission(val || ""); // Toggle open emission
//     const emissionId = parseInt(val?.split("-")[2] || "0");
//     if (emissionId && !models[emissionId]) {
//       const { data } = await fetchModels(String(emissionId)); // Fetch models if not cached
//       if (data) {
//         setModels((prev) => ({ ...prev, [emissionId]: data })); // Cache models
//       }
//     }
//   };

//   // Loading
//   if (isLoading) {
//     return (
//       <div className="ml-4 text-sm">
//         <p className="text-xs text-gray-600 italics">Loading...</p>{" "}
//       </div>
//     );
//   }

//   // No data
//   if (!emissions.length) {
//     return (
//       <div className="ml-4 text-sm">
//         <p className="text-xs text-gray-600 italics"> No Emissions Found!</p>{" "}
//       </div>
//     );
//   }

//   return (
//     <Accordion type="single" collapsible onValueChange={handleEmissionToggle}>
//       {emissions.map((emission) => {
//         const emissionVal = `emission-${marketId}-${emission.id}`;
//         const isOpen = openEmission === emissionVal;

//         return (
//           <AccordionItem
//             key={emission.id}
//             value={emissionVal}
//             className="border-none ml-4"
//           >
//             <AccordionTrigger className="justify-start items-center gap-2 text-md no-underline hover:no-underline cursor-pointer [&>svg]:hidden m-0 py-2">
//               <img
//                 src={isOpen ? minus : plus}
//                 alt="arrow"
//                 className="w-5 h-5"
//               />
//               {/* Expand/collapse icon */}
//               {emission.emission_name}
//             </AccordionTrigger>
//             <AccordionContent className="p-0 m-0">
//               <Model
//                 models={models[emission.id] || []} // Pass models
//                 emissionId={emission.id}
//                 selectedAssemblyId={selectedAssemblyId}
//                 setSelectedAssemblyId={setSelectedAssemblyId}
//                 isLoading={isModelFetching} // Loading state
//               />
//             </AccordionContent>
//           </AccordionItem>
//         );
//       })}
//     </Accordion>
//   );
// };

// export default Emission;
