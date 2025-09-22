// // UI Components
// import { Button } from "@/components/ui/button";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Typography } from "@/components/ui/typography";

// // Redux
// import {
//   setModelType,
//   setSegment,
//   setSortBy,
//   setUploadedTime,
// } from "@/redux/slice/state/training/trainingSlice";
// import { RootState } from "@/redux/store/store";
// import { useDispatch, useSelector } from "react-redux";

// const FilterSidebar = () => {
//   const dispatch = useDispatch();
//   const filters = useSelector(
//     (state: RootState) => state.training.filterOptions
//   );

//   // Reset button handler (to be implemented)
//   const handleReset = () => {};

//   // Search button handler (to be implemented)
//   const handleSearch = () => {};

//   const content = (
//     <>
//       <div className=" p-6  space-y-6 ">
//         {/* Filter heading */}
//         <Typography variant={"h5"}>Filter by</Typography>

//         {/* Segment filter */}
//         <div className="w-full h-18">
//           <label className="block text-gray-700 mb-3 text-[14px] font-semibold">
//             Segment
//           </label>
//           <Select
//             value={filters.segment}
//             onValueChange={(value) => dispatch(setSegment(value))}
//           >
//             <SelectTrigger className="w-full min-h-10 rounded-[8px] border-gray-300">
//               <SelectValue
//                 className="text-[14px] font-normal"
//                 placeholder="All Segment"
//               />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all-segment">All Segment</SelectItem>
//               <SelectItem value="segment-1">Segment 1</SelectItem>
//               <SelectItem value="segment-2">Segment 2</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>

//         {/* Model & Type filter */}
//         <div className="w-full h-18">
//           <label className="block text-gray-700 mb-3 text-[14px] font-semibold">
//             Model & Type
//           </label>
//           <Select
//             value={filters.modelType}
//             onValueChange={(value) => dispatch(setModelType(value))}
//           >
//             <SelectTrigger className="w-full min-h-10 rounded-[8px] border-gray-300">
//               <SelectValue placeholder="All" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All</SelectItem>
//               <SelectItem value="model-1">Model 1</SelectItem>
//               <SelectItem value="model-2">Model 2</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>

//         {/* Sort by filter */}
//         <div className="w-full h-18">
//           <label className="block text-gray-700 mb-3 text-[14px] font-semibold">
//             Sort by
//           </label>
//           <Select
//             value={filters.sortBy}
//             onValueChange={(value) => dispatch(setSortBy(value))}
//           >
//             <SelectTrigger className="w-full min-h-10 rounded-[8px] border-gray-300">
//               <SelectValue placeholder="All" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All</SelectItem>
//               <SelectItem value="newest">Newest</SelectItem>
//               <SelectItem value="oldest">Oldest</SelectItem>
//               <SelectItem value="most-viewed">Most Viewed</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>

//         {/* Uploaded Time filter */}
//         <div>
//           <label className="block text-gray-700 mb-3 text-[14px] font-semibold">
//             Uploaded Time
//           </label>
//           <Select
//             value={filters.uploadedTime}
//             onValueChange={(value) => setUploadedTime(value)}
//           >
//             <SelectTrigger className="w-full min-h-10 rounded-[8px] border-gray-300">
//               <SelectValue placeholder="All Time" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all-time">All Time</SelectItem>
//               <SelectItem value="today">Today</SelectItem>
//               <SelectItem value="this-week">This Week</SelectItem>
//               <SelectItem value="this-month">This Month</SelectItem>
//               <SelectItem value="this-year">This Year</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>
//       </div>

//       {/* Buttons container */}
//       <div className="  h-25 flex flex-col gap-2   lg:flex-row items-center justify-center py-3 px-6 lg:gap-6 bg-[#F2F3F4]">
//         {/* Reset button */}
//         <Button
//           variant="outline"
//           className="w-16 lg:w-23 lg:h-12"
//           onClick={handleReset}
//         >
//           Reset
//         </Button>

//         {/* Search button */}
//         <Button className="w-16 lg:w-23 lg:h-12" onClick={handleSearch}>
//           Search
//         </Button>
//       </div>
//     </>
//   );

//   return (
//     <div className="w-[23%] h-[80dvh] shadow-xl flex flex-col justify-between border-gray-200 rounded-[12px]">
//       {content}
//     </div>
//   );
// };

// export default FilterSidebar;

// UI Components
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Typography } from "@/components/ui/typography";

// Redux
import {
  setModelType,
  setSegment,
  setSortBy,
  setUploadedTime,
} from "@/redux/slice/state/training/trainingSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

const FilterSidebar = () => {
  const dispatch = useDispatch();
  const filters = useSelector(
    (state: RootState) => state.training.filterOptions
  );

  // Reset button handler (to be implemented)
  const handleReset = () => {};

  // Search button handler (to be implemented)
  const handleSearch = () => {};

  const content = (
    <>
      <div className="p-6 space-y-6 sm:p-4 sm:space-y-4">
        {/* Filter heading */}
        <div className="md:hidden">
          {" "}
          <Typography variant={"h5"}>Filter by</Typography>
        </div>

        {/* Segment filter */}
        <div className="w-full">
          <label className="block text-gray-700 mb-3 text-[14px] font-semibold">
            Segment
          </label>
          <Select
            value={filters.segment}
            onValueChange={(value) => dispatch(setSegment(value))}
          >
            <SelectTrigger className="w-full min-h-10 rounded-[8px] border-gray-300">
              <SelectValue placeholder="All Segment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-segment">All Segment</SelectItem>
              <SelectItem value="segment-1">Segment 1</SelectItem>
              <SelectItem value="segment-2">Segment 2</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Model & Type filter */}
        <div className="w-full">
          <label className="block text-gray-700 mb-3 text-[14px] font-semibold">
            Model & Type
          </label>
          <Select
            value={filters.modelType}
            onValueChange={(value) => dispatch(setModelType(value))}
          >
            <SelectTrigger className="w-full min-h-10 rounded-[8px] border-gray-300">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="model-1">Model 1</SelectItem>
              <SelectItem value="model-2">Model 2</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Sort by filter */}
        <div className="w-full">
          <label className="block text-gray-700 mb-3 text-[14px] font-semibold">
            Sort by
          </label>
          <Select
            value={filters.sortBy}
            onValueChange={(value) => dispatch(setSortBy(value))}
          >
            <SelectTrigger className="w-full min-h-10 rounded-[8px] border-gray-300">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="oldest">Oldest</SelectItem>
              <SelectItem value="most-viewed">Most Viewed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Uploaded Time filter */}
        <div className="w-full">
          <label className="block text-gray-700 mb-3 text-[14px] font-semibold">
            Uploaded Time
          </label>
          <Select
            value={filters.uploadedTime}
            onValueChange={(value) => setUploadedTime(value)}
          >
            <SelectTrigger className="w-full min-h-10 rounded-[8px] border-gray-300">
              <SelectValue placeholder="All Time" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-time">All Time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="this-week">This Week</SelectItem>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="this-year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Buttons container */}
      <div className="h-auto flex gap-2  items-center justify-center py-3 px-6  bg-[#F2F3F4] sm:px-2 sm:py-2 ">
        <Button variant="outline" className="w-24 h-12" onClick={handleReset}>
          Reset
        </Button>
        <Button className="w-24 h-12" onClick={handleSearch}>
          Search
        </Button>
      </div>
    </>
  );

  return (
    <div className="w-[30%] h-[85vh] shadow-xl flex flex-col justify-between border border-gray-200 rounded-[12px] md:w-full">
      {content}
    </div>
  );
};

export default FilterSidebar;
