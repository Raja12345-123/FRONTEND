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
// import Emission from "../emission";

// //Redux
// import {
//   useGetPartsMarketQuery,
//   useLazyGetPartsEmissionQuery,
// } from "@/redux/slice/api/parts/partsApiSlice";

// const Market = () => {
//   const [openMarket, setOpenMarket] = useState<string>(""); // Open accordion state
//   const [emissions, setEmissions] = useState<Record<number, any[]>>({}); // Cached emissions
//   const { data: marketData = [], isLoading: isMarketDataLoading } =
//     useGetPartsMarketQuery(); // Fetch markets

//   const [fetchEmissions, { isFetching: isEmissionFetching }] =
//     useLazyGetPartsEmissionQuery(); // Fetch emissions

//   const handleMarketToggle = async (val: string | undefined) => {
//     setOpenMarket(val || ""); // Toggle open market
//     const marketId = parseInt(val?.split("-")[1] || "0");
//     if (marketId && !emissions[marketId]) {
//       const { data } = await fetchEmissions(String(marketId)); // Fetch if not cached
//       if (data) setEmissions((prev) => ({ ...prev, [marketId]: data })); // Cache emissions
//     }
//   };

//   // Loading
//   if (isMarketDataLoading)
//     return (
//       <div className="px-2">
//         <p className="text-xs text-gray-600 italics">Loading...</p>{" "}
//       </div>
//     );
//   // No data
//   if (!marketData.length)
//     return (
//       <div className="px-2">
//         <p className="text-xs text-gray-600 italics">No Markets Found!</p>{" "}
//       </div>
//     );

//   return (
//     <Accordion type="single" collapsible onValueChange={handleMarketToggle}>
//       {marketData.map((market) => {
//         const marketVal = `market-${market.id}`;
//         const isOpen = openMarket === marketVal;

//         return (
//           <AccordionItem
//             key={market.id}
//             value={marketVal}
//             className="border-none"
//           >
//             <AccordionTrigger className="justify-start items-center gap-2 text-md no-underline hover:no-underline cursor-pointer [&>svg]:hidden m-0 py-2">
//               <img
//                 src={isOpen ? minus : plus}
//                 alt="arrow"
//                 className="w-5 h-5"
//               />
//               {/* Expand/collapse icon */}
//               {market.market_place_name}
//             </AccordionTrigger>
//             <AccordionContent className="p-0 m-0 ml-3">
//               <Emission
//                 emissions={emissions[market.id] || []} // Pass emissions
//                 isLoading={isEmissionFetching} // Loading state
//                 marketId={market.id}
//               />
//             </AccordionContent>
//           </AccordionItem>
//         );
//       })}
//     </Accordion>
//   );
// };

// export default Market;
