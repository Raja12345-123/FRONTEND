// import { useState } from "react";

// //UI Components
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";

// //Global Components
// import GlobalTable from "@/components/core/table";

// //Components
// import Filter from "./component/filter";

// //Icons
// import { ListFilter, Search } from "lucide-react";

// //Table
// import { ColumnDef } from "@tanstack/react-table";

// //Types
// interface DataType {
//   SNo: string;
//   Group: string;
//   Aggregates: string;
//   AggregateNomenclature: string;
//   ToolPartNo: string;
//   ToolDescription: string;
//   Purpose: string;
//   DealerCategory: string;
//   CategoryNorms: string;
//   Segment: string;
//   ImageUrl: string;
// }

// const rowData: DataType[] = [
//   {
//     SNo: "1",
//     Group: "21",
//     Aggregates: "Engine",
//     AggregateNomenclature: "E483, E683, E494, E684",
//     ToolPartNo: "153801",
//     ToolDescription: "Bypass filter puller",
//     Purpose: "Removal & installation Spin type filter wrench",
//     DealerCategory: "3S, EASC, ESS & ERSS",
//     CategoryNorms: "Mandatory",
//     Segment: "LMD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   },
//   {
//     SNo: "2",
//     Group: "21",
//     Aggregates: "Engine",
//     AggregateNomenclature: "VE20E, VE20B",
//     ToolPartNo: "ST0002061",
//     ToolDescription: "Back Pressure measuring tool",
//     Purpose: "Measure back pressure while muffler gets chock",
//     DealerCategory: "3S, EASC, ESS & ERSS",
//     CategoryNorms: "Mandatory",
//     Segment: "HD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   },
//   {
//     SNo: "3",
//     Group: "43",
//     Aggregates: "Transmission",
//     AggregateNomenclature: "ET30 S5, ET35 S5",
//     ToolPartNo: "153463",
//     ToolDescription: "Bearing puller & installer",
//     Purpose: "Bearing puller and installer (ET30S5)",
//     DealerCategory: "3S, EASC & ESS",
//     CategoryNorms: "Mandatory",
//     Segment: "LMD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   },
//   {
//     SNo: "4",
//     Group: "61",
//     Aggregates: "Front Axle",
//     AggregateNomenclature: "",
//     ToolPartNo: "ST12525S",
//     ToolDescription: "Hub Puller",
//     Purpose: "Removal of front wheel hub",
//     DealerCategory: "3S, EASC, ESS & ERSS",
//     CategoryNorms: "Mandatory",
//     Segment: "HD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   },
//   {
//     SNo: "5",
//     Group: "61",
//     Aggregates: "Front Axle",
//     AggregateNomenclature: "",
//     ToolPartNo: "153030",
//     ToolDescription: "Bolt & Nut Kingpin Puller",
//     Purpose: "Removal of kingpin & nut part of wheel front axle",
//     DealerCategory: "3S, EASC, ESS & ERSS",
//     CategoryNorms: "Mandatory",
//     Segment: "LMD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   },
//   {
//     SNo: "6",
//     Group: "61",
//     Aggregates: "Front Axle",
//     AggregateNomenclature: "",
//     ToolPartNo: "ST12526S",
//     ToolDescription: "Bush remove and installer",
//     Purpose: "Installation of kingpin bush",
//     DealerCategory: "3S & EASC",
//     CategoryNorms: "Mandatory",
//     Segment: "HD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   },
//   {
//     SNo: "7",
//     Group: "61",
//     Aggregates: "Front Axle",
//     AggregateNomenclature: "",
//     ToolPartNo: "32605",
//     ToolDescription: "Oil seal Installer",
//     Purpose: "Installation of front hub inner oil seal",
//     DealerCategory: "3S, EASC, ESS & ERSS",
//     CategoryNorms: "Mandatory",
//     Segment: "LMD & HD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   },
//   {
//     SNo: "8",
//     Group: "61",
//     Aggregates: "Front Axle",
//     AggregateNomenclature: "",
//     ToolPartNo: "ST0000055",
//     ToolDescription: "Installer Sub Assy Seal & Spacer",
//     Purpose: "For Sub Assy of Seal & Spacer (Inner & Outer)",
//     DealerCategory: "3S & EASC",
//     CategoryNorms: "Mandatory",
//     Segment: "LMD & HD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   },
//   {
//     SNo: "9",
//     Group: "61",
//     Aggregates: "Front Axle",
//     AggregateNomenclature: "",
//     ToolPartNo: "ST0000056",
//     ToolDescription: "Sub Assy Spacer",
//     Purpose: "For Sub Assy of Seal & Spacer (Inner & Outer)",
//     DealerCategory: "3S & EASC",
//     CategoryNorms: "Mandatory",
//     Segment: "LMD & HD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   },
//   {
//     SNo: "10",
//     Group: "61",
//     Aggregates: "Front Axle",
//     AggregateNomenclature: "",
//     ToolPartNo: "ST0000057",
//     ToolDescription: "Sub Assy Spacer",
//     Purpose: "For Sub Assy of Seal & Spacer (Inner & Outer)",
//     DealerCategory: "3S & EASC",
//     CategoryNorms: "Mandatory",
//     Segment: "LMD & HD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   },
//   ...Array.from({ length: 30 }, (_, i) => ({
//     SNo: `${i + 11}`,
//     Group: Math.random() > 0.5 ? "61" : Math.random() > 0.5 ? "21" : "43",
//     Aggregates:
//       Math.random() > 0.6
//         ? "Front Axle"
//         : Math.random() > 0.5
//         ? "Engine"
//         : "Transmission",
//     AggregateNomenclature: Math.random() > 0.5 ? "Sample Nomenclature" : "",
//     ToolPartNo: `TP${10000 + i}`,
//     ToolDescription: `Tool ${i + 11}`,
//     Purpose: `Purpose for tool ${i + 11}`,
//     DealerCategory: Math.random() > 0.5 ? "3S & EASC" : "3S, EASC, ESS & ERSS",
//     CategoryNorms: "Mandatory",
//     Segment:
//       Math.random() > 0.3 ? "LMD & HD" : Math.random() > 0.5 ? "LMD" : "HD",
//     ImageUrl: "/placeholder.svg?height=50&width=50",
//   })),
// ];

// const columnsData: ColumnDef<DataType>[] = [
//   {
//     accessorKey: "SNo",
//     header: "S.No.",
//     cell: (info) => info.getValue(),
//     filterFn: "equals",
//   },
//   {
//     accessorKey: "Group",
//     header: "Fert No.",
//     cell: (info) => info.getValue(),
//     filterFn: "includesString",
//   },
//   {
//     accessorKey: "Aggregates",
//     header: "Aggregates",
//     cell: (info) => info.getValue(),
//     filterFn: "includesString",
//   },
//   {
//     accessorKey: "AggregateNomenclature",
//     header: "Aggregate Nomeclature",
//     cell: (info) => info.getValue(),
//     filterFn: "equals",
//   },
//   {
//     accessorKey: "ToolPartNo",
//     header: "Tool Part No",
//     cell: (info) => info.getValue(),
//     filterFn: "equals",
//   },
//   {
//     accessorKey: "ToolDescription",
//     header: "Tool Description",
//     cell: (info) => info.getValue(),
//     filterFn: "equals",
//   },
//   {
//     accessorKey: "Purpose",
//     header: "Purpose",
//     cell: (info) => info.getValue(),
//     filterFn: "equals",
//   },
//   {
//     accessorKey: "DealerCategory",
//     header: "Dealer Category",
//     cell: (info) => info.getValue(),
//     filterFn: "equals",
//   },
//   {
//     accessorKey: "CategoryNorms",
//     header: "CategoryNorms",
//     cell: (info) => info.getValue(),
//     filterFn: "equals",
//   },
//   {
//     accessorKey: "Segment",
//     header: "Segment",
//     cell: (info) => info.getValue(),
//     filterFn: "equals",
//   },
//   {
//     accessorKey: "Image",
//     header: "Image",
//     cell: (info) => info.getValue(),
//     filterFn: "equals",
//   },
//   {
//     accessorKey: "HowToUse?",
//     header: "HowToUse?",
//     cell: (info) => info.getValue(),
//     filterFn: "equals",
//   },
// ];

// const WorkshopProductivityTool = () => {
//   const [open, setOpen] = useState(false);
//   const [searchTerm, setSearchTerm] = useState("");

//   const handleFilter = (e: any) => {
//     e.preventDefault();
//     setOpen(!open);
//   };

//   const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setSearchTerm(e.target.value.toLowerCase());
//   };

//   const filteredData = rowData.filter((row) =>
//     Object.values(row).some(
//       (value) =>
//         typeof value === "string" && value.toLowerCase().includes(searchTerm)
//     )
//   );

//   return (
//     <div className="space-y-6">
//       <div className="flex justify-between items-center">
//         <p className="text-sm font-medium text-gray-500">
//           {filteredData.length} Search Result Found
//         </p>
//         <div className="flex h-full gap-6">
//           <Button onClick={handleFilter} className="h-full w-26 py-3 px-4">
//             <ListFilter className="mr-2" />
//             Filter
//           </Button>

//           <div className="relative">
//             <Input
//               className="h-full w-80 border border-gray-400 shadow-sm"
//               placeholder="Search"
//               onChange={handleSearch}
//             />
//             <Search className="text-primary absolute top-[50%] translate-y-[-50%] right-2 z-5" />
//           </div>
//         </div>
//       </div>

//       <div className="border rounded-xl">
//         <GlobalTable<DataType>
//           data={filteredData}
//           columns={columnsData}
//           enablePagination
//         />
//       </div>

//       <Filter open={open} setOpen={setOpen} />
//     </div>
//   );
// };

// export default WorkshopProductivityTool;

import { useState } from "react";

//UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

//Global Components
import GlobalTable from "@/components/core/table";

//Components
import Filter from "./component/filter";

//Icons
import { ListFilter, Search } from "lucide-react";

//Table
import { ColumnDef } from "@tanstack/react-table";

//Types
interface DataType {
  SNo: string;
  Group: string;
  Aggregates: string;
  AggregateNomenclature: string;
  ToolPartNo: string;
  ToolDescription: string;
  Purpose: string;
  DealerCategory: string;
  CategoryNorms: string;
  Segment: string;
  ImageUrl: string;
}

const rowData: DataType[] = [
  {
    SNo: "1",
    Group: "21",
    Aggregates: "Engine",
    AggregateNomenclature: "E483, E683, E494, E684",
    ToolPartNo: "153801",
    ToolDescription: "Bypass filter puller",
    Purpose: "Removal & installation Spin type filter wrench",
    DealerCategory: "3S, EASC, ESS & ERSS",
    CategoryNorms: "Mandatory",
    Segment: "LMD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  },
  {
    SNo: "2",
    Group: "21",
    Aggregates: "Engine",
    AggregateNomenclature: "VE20E, VE20B",
    ToolPartNo: "ST0002061",
    ToolDescription: "Back Pressure measuring tool",
    Purpose: "Measure back pressure while muffler gets chock",
    DealerCategory: "3S, EASC, ESS & ERSS",
    CategoryNorms: "Mandatory",
    Segment: "HD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  },
  {
    SNo: "3",
    Group: "43",
    Aggregates: "Transmission",
    AggregateNomenclature: "ET30 S5, ET35 S5",
    ToolPartNo: "153463",
    ToolDescription: "Bearing puller & installer",
    Purpose: "Bearing puller and installer (ET30S5)",
    DealerCategory: "3S, EASC & ESS",
    CategoryNorms: "Mandatory",
    Segment: "LMD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  },
  {
    SNo: "4",
    Group: "61",
    Aggregates: "Front Axle",
    AggregateNomenclature: "",
    ToolPartNo: "ST12525S",
    ToolDescription: "Hub Puller",
    Purpose: "Removal of front wheel hub",
    DealerCategory: "3S, EASC, ESS & ERSS",
    CategoryNorms: "Mandatory",
    Segment: "HD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  },
  {
    SNo: "5",
    Group: "61",
    Aggregates: "Front Axle",
    AggregateNomenclature: "",
    ToolPartNo: "153030",
    ToolDescription: "Bolt & Nut Kingpin Puller",
    Purpose: "Removal of kingpin & nut part of wheel front axle",
    DealerCategory: "3S, EASC, ESS & ERSS",
    CategoryNorms: "Mandatory",
    Segment: "LMD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  },
  {
    SNo: "6",
    Group: "61",
    Aggregates: "Front Axle",
    AggregateNomenclature: "",
    ToolPartNo: "ST12526S",
    ToolDescription: "Bush remove and installer",
    Purpose: "Installation of kingpin bush",
    DealerCategory: "3S & EASC",
    CategoryNorms: "Mandatory",
    Segment: "HD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  },
  {
    SNo: "7",
    Group: "61",
    Aggregates: "Front Axle",
    AggregateNomenclature: "",
    ToolPartNo: "32605",
    ToolDescription: "Oil seal Installer",
    Purpose: "Installation of front hub inner oil seal",
    DealerCategory: "3S, EASC, ESS & ERSS",
    CategoryNorms: "Mandatory",
    Segment: "LMD & HD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  },
  {
    SNo: "8",
    Group: "61",
    Aggregates: "Front Axle",
    AggregateNomenclature: "",
    ToolPartNo: "ST0000055",
    ToolDescription: "Installer Sub Assy Seal & Spacer",
    Purpose: "For Sub Assy of Seal & Spacer (Inner & Outer)",
    DealerCategory: "3S & EASC",
    CategoryNorms: "Mandatory",
    Segment: "LMD & HD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  },
  {
    SNo: "9",
    Group: "61",
    Aggregates: "Front Axle",
    AggregateNomenclature: "",
    ToolPartNo: "ST0000056",
    ToolDescription: "Sub Assy Spacer",
    Purpose: "For Sub Assy of Seal & Spacer (Inner & Outer)",
    DealerCategory: "3S & EASC",
    CategoryNorms: "Mandatory",
    Segment: "LMD & HD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  },
  {
    SNo: "10",
    Group: "61",
    Aggregates: "Front Axle",
    AggregateNomenclature: "",
    ToolPartNo: "ST0000057",
    ToolDescription: "Sub Assy Spacer",
    Purpose: "For Sub Assy of Seal & Spacer (Inner & Outer)",
    DealerCategory: "3S & EASC",
    CategoryNorms: "Mandatory",
    Segment: "LMD & HD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  },
  ...Array.from({ length: 30 }, (_, i) => ({
    SNo: `${i + 11}`,
    Group: Math.random() > 0.5 ? "61" : Math.random() > 0.5 ? "21" : "43",
    Aggregates:
      Math.random() > 0.6
        ? "Front Axle"
        : Math.random() > 0.5
        ? "Engine"
        : "Transmission",
    AggregateNomenclature: Math.random() > 0.5 ? "Sample Nomenclature" : "",
    ToolPartNo: `TP${10000 + i}`,
    ToolDescription: `Tool ${i + 11}`,
    Purpose: `Purpose for tool ${i + 11}`,
    DealerCategory: Math.random() > 0.5 ? "3S & EASC" : "3S, EASC, ESS & ERSS",
    CategoryNorms: "Mandatory",
    Segment:
      Math.random() > 0.3 ? "LMD & HD" : Math.random() > 0.5 ? "LMD" : "HD",
    ImageUrl: "/placeholder.svg?height=50&width=50",
  })),
];

const columnsData: ColumnDef<DataType>[] = [
  {
    accessorKey: "SNo",
    header: "S.No.",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "Group",
    header: "Fert No.",
    cell: (info) => info.getValue(),
    filterFn: "includesString",
  },
  {
    accessorKey: "Aggregates",
    header: "Aggregates",
    cell: (info) => info.getValue(),
    filterFn: "includesString",
  },
  {
    accessorKey: "AggregateNomenclature",
    header: "Aggregate Nomeclature",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "ToolPartNo",
    header: "Tool Part No",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "ToolDescription",
    header: "Tool Description",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "Purpose",
    header: "Purpose",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "DealerCategory",
    header: "Dealer Category",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "CategoryNorms",
    header: "CategoryNorms",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "Segment",
    header: "Segment",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "Image",
    header: "Image",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
  {
    accessorKey: "HowToUse?",
    header: "HowToUse?",
    cell: (info) => info.getValue(),
    filterFn: "equals",
  },
];

const WorkshopProductivityTool = () => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleFilter = (e: any) => {
    e.preventDefault();
    setOpen(!open);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const filteredData = rowData.filter((row) =>
    Object.values(row).some(
      (value) =>
        typeof value === "string" && value.toLowerCase().includes(searchTerm)
    )
  );

  return (
    <div className="space-y-6  md:space-y-5 sm:space-y-4">
      <div className="flex justify-between sm:flex-col-reverse">
        <p className="text-sm font-medium text-gray-500 md:font-normal  sm:text-xs  sm:text-right sm:block sm:mt-4">
          {filteredData.length} Search Result Found
        </p>
        <div className="flex h-full gap-6 md:gap-5 sm:gap-2  sm:flex-row-reverse sm:w-full">
          <Button onClick={handleFilter} className="h-12 w-26 py-3 px-4">
            <ListFilter className="mr-2 md:text-xs" />
            Filter
          </Button>

          <div className="relative w-full h-full">
            <Input
              className="h-12 w-80 border border-gray-400 shadow-sm sm:h-12 sm:w-full"
              placeholder="Search"
              onChange={handleSearch}
            />
            <Search className="text-primary absolute top-[50%] translate-y-[-50%] right-2 z-5" />
          </div>
        </div>
      </div>

      <div className="border rounded-xl">
        <GlobalTable<DataType> data={filteredData} columns={columnsData} />
      </div>

      <Filter open={open} setOpen={setOpen} />
    </div>
  );
};

export default WorkshopProductivityTool;
