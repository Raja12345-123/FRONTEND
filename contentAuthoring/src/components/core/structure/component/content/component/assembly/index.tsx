// import { MouseEvent } from "react";

// //Alert
// import toast from "react-hot-toast";

// //UI Components
// import Menu from "../../../menu";

// //Types
// import { AssemblyProps } from "../../types";

// //Redux
// import { useLazyGetPartsListQuery } from "@/redux/slice/api/parts/partsApiSlice";
// import { setPartsData } from "@/redux/slice/state/parts/partsSlice";
// import { useDispatch } from "react-redux";

// const Assembly = ({
//   assemblies,
//   isLoading,
//   selectedAssemblyId,
//   setSelectedAssemblyId,
// }: AssemblyProps) => {
//   if (isLoading) {
//     return (
//       <div className="ml-7 text-sm">
//         <p className="text-xs text-gray-600 italics">Loading...</p>{" "}
//         {/* Loading state */}
//       </div>
//     );
//   }
//   if (!assemblies.length) {
//     return (
//       <div className="ml-7 text-sm">
//         <p className="text-xs text-gray-600 italics"> No Assemblies Found!</p>{" "}
//         {/* No data */}
//       </div>
//     );
//   }
//   const dispatch = useDispatch();
//   const [triggerGetPartsList] = useLazyGetPartsListQuery(); // Fetch parts list

//   const handleAssemblyClick = async (
//     e: MouseEvent,
//     asm: (typeof assemblies)[0]
//   ) => {
//     e.stopPropagation(); // Prevent event bubbling
//     setSelectedAssemblyId(asm.id); // Set selected assembly
//     // dispatch(setAssemblyInfoId(asm.id)); // Update redux state
//     try {
//       const response = await triggerGetPartsList({
//         assembly_id: asm.id,
//       }).unwrap();
//       if (Array.isArray(response) && response.length > 0) {
//         dispatch(setPartsData(response)); // Set parts data
//       }
//     } catch (error: any) {
//       const errorMessage =
//         error?.data?.detail || "An unexpected error occurred";
//       toast.error(errorMessage); // Show error toast
//     }
//   };

//   return (
//     <ul className="pl-7 m-0 list-none">
//       {assemblies.map((asm) => (
//         <Menu key={asm.id}>
//           <li
//             className={`text-sm/7 text-gray-700 mb-0.5 px-2 w-full cursor-pointer rounded-sm hover:bg-accent ${
//               selectedAssemblyId === asm.id ? "bg-accent font-semibold" : ""
//             }`}
//             onClick={(e) => handleAssemblyClick(e, asm)} // Click handler
//           >
//             {asm.assembly_name}
//           </li>
//         </Menu>
//       ))}
//     </ul>
//   );
// };

// export default Assembly;
