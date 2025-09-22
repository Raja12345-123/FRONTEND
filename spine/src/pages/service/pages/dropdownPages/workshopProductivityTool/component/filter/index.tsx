// import { useState } from "react";

// //UI Components
// import { Button } from "@/components/ui/button";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Label } from "@/components/ui/label";
// import {
//   Sheet,
//   SheetContent,
//   SheetHeader,
//   SheetTitle,
// } from "@/components/ui/sheet";

// // Filter dropdown options
// const filterOptions = {
//   groupNos: [
//     { value: "21", label: "21" },
//     { value: "43", label: "43" },
//     { value: "61", label: "61" },
//   ],
//   aggregates: [
//     { value: "agg1", label: "Aggregate 1" },
//     { value: "agg2", label: "Aggregate 2" },
//     { value: "agg3", label: "Aggregate 3" },
//   ],
//   aggregateNomenclatures: [
//     { value: "nom1", label: "Nomenclature 1" },
//     { value: "nom2", label: "Nomenclature 2" },
//     { value: "nom3", label: "Nomenclature 3" },
//   ],
//   dealerCategories: [
//     { value: "cat1", label: "Category 1" },
//     { value: "cat2", label: "Category 2" },
//     { value: "cat3", label: "Category 3" },
//   ],
//   categoryNorms: [
//     { value: "norm1", label: "Norm 1" },
//     { value: "norm2", label: "Norm 2" },
//     { value: "norm3", label: "Norm 3" },
//   ],
//   segments: [
//     { value: "LMD", label: "LMD" },
//     { value: "HD", label: "HD" },
//     { value: "seg3", label: "Segment 3" },
//   ],
// };

// interface propsType {
//   open: boolean;
//   setOpen: (value: boolean) => void;
// }

// const Filter = ({ open, setOpen }: propsType) => {
//   const isLoading = false;

//   // Local state for filters
//   const [localFilters, setLocalFilters] = useState({
//     groupNo: "",
//     aggregates: "",
//     aggregateNomenclature: "",
//     dealerCategory: "",
//     categoryNorms: "",
//     segment: "",
//   });

//   // Handle dropdown change
//   const handleChange = (field: string, value: string) => {
//     setLocalFilters({
//       ...localFilters,
//       [field]: value,
//     });
//   };

//   // Reset and close
//   const handleCancel = () => {
//     setLocalFilters({
//       groupNo: "",
//       aggregates: "",
//       aggregateNomenclature: "",
//       dealerCategory: "",
//       categoryNorms: "",
//       segment: "",
//     });
//     setOpen(false);
//   };

//   // Apply selected filters
//   const handleApplyFilter = (e: any) => {
//     e.preventDefault();
//     setOpen(false);
//   };

//   return (
//     <Sheet open={open} onOpenChange={setOpen}>
//       <SheetContent
//         onInteractOutside={(e) => {
//           e.preventDefault();
//           setOpen(false);
//         }}
//         side="right"
//         className="w-[420px] h-[98vh] m-[1vh] rounded-lg z-50 sm:w-auto sm:h-auto"
//       >
//         <SheetHeader>
//           <SheetTitle>Filter</SheetTitle>
//         </SheetHeader>
//         <div className=" h-full flex flex-col justify-between">
//           <div className="flex flex-col justify-between">
//             <div className="p-6">
//               <div className="grid gap-6">
//                 {/* Group No dropdown */}
//                 <div className="grid gap-2">
//                   <Label htmlFor="groupNo">Group No.</Label>
//                   <Select
//                     value={localFilters.groupNo}
//                     onValueChange={(value) => handleChange("groupNo", value)}
//                   >
//                     <SelectTrigger id="groupNo" className="w-full">
//                       <SelectValue placeholder="Select Group No." />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {isLoading ? (
//                         <SelectItem value="loading">Loading...</SelectItem>
//                       ) : (
//                         filterOptions?.groupNos.map((option) => (
//                           <SelectItem key={option.value} value={option.value}>
//                             {option.label}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 {/* Aggregates dropdown */}
//                 <div className="grid gap-2">
//                   <Label htmlFor="aggregates">Aggregates</Label>
//                   <Select
//                     value={localFilters.aggregates}
//                     onValueChange={(value) => handleChange("aggregates", value)}
//                   >
//                     <SelectTrigger id="aggregates" className="w-full h-12">
//                       <SelectValue placeholder="Select Aggregate" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {isLoading ? (
//                         <SelectItem value="loading">Loading...</SelectItem>
//                       ) : (
//                         filterOptions?.aggregates.map((option) => (
//                           <SelectItem key={option.value} value={option.value}>
//                             {option.label}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 {/* Nomenclature dropdown */}
//                 <div className="grid gap-2">
//                   <Label htmlFor="aggregateNomenclature">
//                     Aggregate Nomenclature
//                   </Label>
//                   <Select
//                     value={localFilters.aggregateNomenclature}
//                     onValueChange={(value) =>
//                       handleChange("aggregateNomenclature", value)
//                     }
//                   >
//                     <SelectTrigger
//                       id="aggregateNomenclature"
//                       className="w-full h-12"
//                     >
//                       <SelectValue placeholder="Select Aggregate Nomenclature" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {isLoading ? (
//                         <SelectItem value="loading">Loading...</SelectItem>
//                       ) : (
//                         filterOptions?.aggregateNomenclatures.map((option) => (
//                           <SelectItem key={option.value} value={option.value}>
//                             {option.label}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 {/* Dealer Category dropdown */}
//                 <div className="grid gap-2">
//                   <Label htmlFor="dealerCategory">Dealer Category</Label>
//                   <Select
//                     value={localFilters.dealerCategory}
//                     onValueChange={(value) =>
//                       handleChange("dealerCategory", value)
//                     }
//                   >
//                     <SelectTrigger id="dealerCategory" className="w-full h-12">
//                       <SelectValue placeholder="Select Dealer Category" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {isLoading ? (
//                         <SelectItem value="loading">Loading...</SelectItem>
//                       ) : (
//                         filterOptions?.dealerCategories.map((option) => (
//                           <SelectItem key={option.value} value={option.value}>
//                             {option.label}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 {/* Category Norms dropdown */}
//                 <div className="grid gap-2">
//                   <Label htmlFor="categoryNorms">Category Norms</Label>
//                   <Select
//                     value={localFilters.categoryNorms}
//                     onValueChange={(value) =>
//                       handleChange("categoryNorms", value)
//                     }
//                   >
//                     <SelectTrigger id="categoryNorms" className="w-full h-12">
//                       <SelectValue placeholder="Select Category Norms" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {isLoading ? (
//                         <SelectItem value="loading">Loading...</SelectItem>
//                       ) : (
//                         filterOptions?.categoryNorms.map((option) => (
//                           <SelectItem key={option.value} value={option.value}>
//                             {option.label}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>

//                 {/* Segment dropdown */}
//                 <div className="grid gap-2">
//                   <Label htmlFor="segment">Segment</Label>
//                   <Select
//                     value={localFilters.segment}
//                     onValueChange={(value) => handleChange("segment", value)}
//                   >
//                     <SelectTrigger id="segment" className="w-full h-12">
//                       <SelectValue placeholder="Select Segment" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       {isLoading ? (
//                         <SelectItem value="loading">Loading...</SelectItem>
//                       ) : (
//                         filterOptions?.segments.map((option) => (
//                           <SelectItem key={option.value} value={option.value}>
//                             {option.label}
//                           </SelectItem>
//                         ))
//                       )}
//                     </SelectContent>
//                   </Select>
//                 </div>
//               </div>
//             </div>
//           </div>
//           {/* Footer buttons */}
//           <div className="flex justify-end gap-4 bg-gray-100 py-3 px-6 rounded-b-[12px]">
//             <Button variant="outline" onClick={handleCancel}>
//               Cancel
//             </Button>
//             <Button onClick={handleApplyFilter} className=" text-white">
//               Apply Filter
//             </Button>
//           </div>
//         </div>
//       </SheetContent>
//     </Sheet>
//   );
// };

// export default Filter;

import { useState } from "react";

//UI Components
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

// Filter dropdown options
const filterOptions = {
  groupNos: [
    { value: "21", label: "21" },
    { value: "43", label: "43" },
    { value: "61", label: "61" },
  ],
  aggregates: [
    { value: "agg1", label: "Aggregate 1" },
    { value: "agg2", label: "Aggregate 2" },
    { value: "agg3", label: "Aggregate 3" },
  ],
  aggregateNomenclatures: [
    { value: "nom1", label: "Nomenclature 1" },
    { value: "nom2", label: "Nomenclature 2" },
    { value: "nom3", label: "Nomenclature 3" },
  ],
  dealerCategories: [
    { value: "cat1", label: "Category 1" },
    { value: "cat2", label: "Category 2" },
    { value: "cat3", label: "Category 3" },
  ],
  categoryNorms: [
    { value: "norm1", label: "Norm 1" },
    { value: "norm2", label: "Norm 2" },
    { value: "norm3", label: "Norm 3" },
  ],
  segments: [
    { value: "LMD", label: "LMD" },
    { value: "HD", label: "HD" },
    { value: "seg3", label: "Segment 3" },
  ],
};

interface propsType {
  open: boolean;
  setOpen: (value: boolean) => void;
}

const Filter = ({ open, setOpen }: propsType) => {
  const isLoading = false;

  // Local state for filters
  const [localFilters, setLocalFilters] = useState({
    groupNo: "",
    aggregates: "",
    aggregateNomenclature: "",
    dealerCategory: "",
    categoryNorms: "",
    segment: "",
  });

  // Handle dropdown change
  const handleChange = (field: string, value: string) => {
    setLocalFilters({
      ...localFilters,
      [field]: value,
    });
  };

  // Reset and close
  const handleCancel = () => {
    setLocalFilters({
      groupNo: "",
      aggregates: "",
      aggregateNomenclature: "",
      dealerCategory: "",
      categoryNorms: "",
      segment: "",
    });
    setOpen(false);
  };

  // Apply selected filters
  const handleApplyFilter = (e: any) => {
    e.preventDefault();
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        onInteractOutside={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        side="right"
        className="w-[420px] h-[98vh] m-[1vh] rounded-lg z-50 sm:w-auto sm:h-auto"
      >
        <SheetHeader>
          <SheetTitle>Filter</SheetTitle>
        </SheetHeader>
        <div className=" h-full flex flex-col justify-between">
          <div className="flex flex-col justify-between">
            <div className="p-6">
              <div className="grid gap-6">
                {/* Group No dropdown */}
                <div className="grid gap-2">
                  <Label htmlFor="groupNo">Group No.</Label>
                  <Select
                    value={localFilters.groupNo}
                    onValueChange={(value) => handleChange("groupNo", value)}
                  >
                    <SelectTrigger id="groupNo" className="w-full">
                      <SelectValue placeholder="Select Group No." />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading">Loading...</SelectItem>
                      ) : (
                        filterOptions?.groupNos.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Aggregates dropdown */}
                <div className="grid gap-2">
                  <Label htmlFor="aggregates">Aggregates</Label>
                  <Select
                    value={localFilters.aggregates}
                    onValueChange={(value) => handleChange("aggregates", value)}
                  >
                    <SelectTrigger id="aggregates" className="w-full h-12">
                      <SelectValue placeholder="Select Aggregate" />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading">Loading...</SelectItem>
                      ) : (
                        filterOptions?.aggregates.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Nomenclature dropdown */}
                <div className="grid gap-2">
                  <Label htmlFor="aggregateNomenclature">
                    Aggregate Nomenclature
                  </Label>
                  <Select
                    value={localFilters.aggregateNomenclature}
                    onValueChange={(value) =>
                      handleChange("aggregateNomenclature", value)
                    }
                  >
                    <SelectTrigger
                      id="aggregateNomenclature"
                      className="w-full h-12"
                    >
                      <SelectValue placeholder="Select Aggregate Nomenclature" />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading">Loading...</SelectItem>
                      ) : (
                        filterOptions?.aggregateNomenclatures.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Dealer Category dropdown */}
                <div className="grid gap-2">
                  <Label htmlFor="dealerCategory">Dealer Category</Label>
                  <Select
                    value={localFilters.dealerCategory}
                    onValueChange={(value) =>
                      handleChange("dealerCategory", value)
                    }
                  >
                    <SelectTrigger id="dealerCategory" className="w-full h-12">
                      <SelectValue placeholder="Select Dealer Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading">Loading...</SelectItem>
                      ) : (
                        filterOptions?.dealerCategories.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Category Norms dropdown */}
                <div className="grid gap-2">
                  <Label htmlFor="categoryNorms">Category Norms</Label>
                  <Select
                    value={localFilters.categoryNorms}
                    onValueChange={(value) =>
                      handleChange("categoryNorms", value)
                    }
                  >
                    <SelectTrigger id="categoryNorms" className="w-full h-12">
                      <SelectValue placeholder="Select Category Norms" />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading">Loading...</SelectItem>
                      ) : (
                        filterOptions?.categoryNorms.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Segment dropdown */}
                <div className="grid gap-2">
                  <Label htmlFor="segment">Segment</Label>
                  <Select
                    value={localFilters.segment}
                    onValueChange={(value) => handleChange("segment", value)}
                  >
                    <SelectTrigger id="segment" className="w-full h-12">
                      <SelectValue placeholder="Select Segment" />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoading ? (
                        <SelectItem value="loading">Loading...</SelectItem>
                      ) : (
                        filterOptions?.segments.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
          {/* Footer buttons */}
          <div className="flex justify-end gap-4 bg-gray-100 py-3 px-6 rounded-b-[12px]">
            <Button variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button onClick={handleApplyFilter} className=" text-white">
              Apply Filter
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Filter;
