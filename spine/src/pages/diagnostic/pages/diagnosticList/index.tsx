// //Routing
// import { useNavigate } from "react-router-dom";

// //Global Components
// import GlobalTable from "@/components/core/table";
// import ApiLoader from "@/components/core/loader/apiLoader";

// //Icons
// import { ListFilter } from "lucide-react";

// //Table
// import { ColumnDef } from "@tanstack/react-table";

// //UI Components
// import { Button } from "@/components/ui/button";
// import {
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Input } from "@/components/ui/input";
// import { DropdownMenu } from "@radix-ui/react-dropdown-menu";

// //Redux
// import { useGetDiagnosticListQuery } from "@/redux/slice/api/diagnostic/diagnosticApiSlice";

// //Types
// interface DiagnosticData {
//   id: number;
//   dtc_code: string;
//   control_unit: string;
//   component: string;
//   description: string;
// }

// const DiagnosticList = () => {
//   const navigate = useNavigate();

//   // Fetch diagnostic list data
//   const {
//     data: diagnosticListData,
//     isLoading,
//     isError,
//   } = useGetDiagnosticListQuery();

//   // Table columns configuration
//   const diagnosticColumns: ColumnDef<DiagnosticData>[] = [
//     {
//       accessorKey: "id",
//       header: "S.No.",
//       cell: (info) => info.getValue(),
//       filterFn: "equals",
//     },
//     {
//       accessorKey: "dtc_code",
//       header: "DTC Code",
//       cell: (info) => info.getValue(),
//       filterFn: "includesString",
//     },
//     {
//       accessorKey: "control_unit",
//       header: "Control Unit",
//       cell: (info) => info.getValue(),
//       filterFn: "equals",
//     },
//     {
//       accessorKey: "component",
//       header: "Component",
//       cell: (info) => info.getValue(),
//       filterFn: "equals",
//     },
//     {
//       accessorKey: "description",
//       header: "Description",
//       cell: (info) => info.getValue(),
//       filterFn: "equals",
//     },
//   ];

//   // Define only DTC Code column as clickable
//   const clickableColumns = ["dtc_code"];

//   if (isLoading) return <ApiLoader size={20} color="text-primary" />;

//   if (isError || !diagnosticListData)
//     return (
//       <div className="text-gray-500 italic text-center flex items-center justify-center h-[68dvh]">
//         Failed to fetch data.
//       </div>
//     );

//   // Navigate to diagnostic detail page on cell click
//   const handleCellClick = (
//     rowData: DiagnosticData,
//     columnId: string
//     // cellValue: any
//   ) => {
//     // Only navigate when DTC Code is clicked
//     if (columnId === "dtc_code") {
//       navigate(`/diagnostic/${rowData.id}`);
//     }
//   };

//   return (
//     <div className="w-full flex flex-col gap-5 sm:gap-3">
//       {/* Header with diagnostic count and filters */}
//       <div className="w-full flex justify-between items-center sm:flex-col-reverse sm:gap-3">
//         <p className="text-gray-600 text-sm sm:text-xs sm:text-right sm:block sm:w-full">
//           <span>140</span> diagnostic codes available
//         </p>
//         <div className="flex justify-center items-center gap-3 sm:gap-2 sm:flex-row-reverse sm:w-full">
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button className="flex justify-center items-center gap-2">
//                 <ListFilter />
//                 Filter
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent className="relative sm:right-4">
//               <DropdownMenuLabel>My Account</DropdownMenuLabel>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem>Profile</DropdownMenuItem>
//               <DropdownMenuItem>Billing</DropdownMenuItem>
//               <DropdownMenuItem>Team</DropdownMenuItem>
//               <DropdownMenuItem>Subscription</DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//           <Input
//             placeholder="Search With DTC Code"
//             className="border-primary text-sm"
//           />
//         </div>
//       </div>

//       {/* Diagnostic table */}
//       <div className="border rounded-xl">
//         <GlobalTable<DiagnosticData>
//           data={diagnosticListData.diagnostics}
//           columns={diagnosticColumns}
//           clickableColumns={clickableColumns} // Only DTC Code column is clickable
//           onCellClick={handleCellClick} // Changed from onRowClick to onCellClick
//         />
//       </div>
//     </div>
//   );
// };

// export default DiagnosticList;

import { useState, useMemo } from "react";
import { Search, Filter, X, ChevronLeft } from "lucide-react";

// Define proper types
interface DiagnosticData {
  id: number;
  dtcCode: string;
  controlUnit: string;
  component: string;
  description: string;
}

interface FilterState {
  controlUnit: string;
  component: string;
}

const DiagnosticManual = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<FilterState>({
    controlUnit: "",
    component: "",
  });
  const [selectedDTC, setSelectedDTC] = useState<DiagnosticData | null>(null);
  const [showTable, setShowTable] = useState(true);

  // DTC HTML Files mapping by ID
  const dtcHTMLFiles: Record<number, string> = {
    1: "/P200C_85/HTML/P200C_85/Responsive_HTML5/index.html",
    2: "/P226D_09/HTML/P226D_09/Responsive_HTML5/index.html",
    3: "/P0501_1C/HTML/P0501_1C/Responsive_HTML5/index.html",
    4: "/P505EE_F1/HTML/P05EE_F1/Responsive_HTML5/index.html",
    5: "/C1001_12/HTML/C1001_12/Responsive_HTML5/index.html",
    6: "/public/C1001_14/HTML/C1001_14/Responsive_HTML5/index.html",
    7: "/P10CE_97/HTML/P10CE_97/Responsive_HTML5/index.html",
    8: "/P107C_12/HTML/P107C_12/Responsive_HTML5/index.html",
    9: "/P107C_14/HTML/P107C_14/Responsive_HTML5/index.html",
    10: "/P215A_64/HTML/P215A_64/Responsive_HTML5/index.html",
  };

  // Sample diagnostic data with unique IDs for HTML mapping
  const diagnosticData: DiagnosticData[] = [
    {
      id: 1,
      dtcCode: "P200C-85",
      controlUnit: "-",
      component: "T5 Sensor",
      description: "DPF temp (T5) sensor signal plausibility error",
    },
    {
      id: 2,
      dtcCode: "P226D-09",
      controlUnit: "-",
      component: "DP Sensor",
      description: "Low value detected in DP sensor",
    },
    {
      id: 3,
      dtcCode: "P0501-1C",
      controlUnit: "-",
      component: "Vehicle speed sensor",
      description: "Vehicle speed sensor performance error",
    },
    {
      id: 4,
      dtcCode: "P05EE-F1",
      controlUnit: "-",
      component: "Viscous Fan",
      description: "Urea Pump motor Actuation Failure",
    },
    {
      id: 5,
      dtcCode: "C1001-12",
      controlUnit: "-",
      component: "PTO Valve",
      description: "PTO Valve circuit short to battery.",
    },
    {
      id: 6,
      dtcCode: "C1001-14",
      controlUnit: "-",
      component: "PTO SW",
      description: "PTO Valve circuit short to ground or open circuit.",
    },
    {
      id: 7,
      dtcCode: "P10CE-97",
      controlUnit: "-",
      component: "Dosing Module / Ad-blue pump",
      description:
        "Reductant Return No Flow Detected-Component or System Operation Obstructed or Blocked",
    },
    {
      id: 8,
      dtcCode: "P107C-12",
      controlUnit: "-",
      component: "Speed limiter / Range Inhibitor Valve",
      description: "Speed limiter / Range Inhibitor Valve Short to Battery",
    },
    {
      id: 9,
      dtcCode: "P107C-14",
      controlUnit: "-",
      component: "Speed limiter / Range Inhibitor Valve",
      description:
        "Speed limiter / Range Inhibitor Valve Short to Ground or Open Circuit",
    },
    {
      id: 10,
      dtcCode: "P215A-64",
      controlUnit: "-",
      component: "Vehicle Speed Sensor",
      description: "EGR differential pressure sensor circuit range/performance",
    },
  ];

  // Get unique values for filters
  const uniqueControlUnits = [
    ...new Set(diagnosticData.map((item) => item.controlUnit)),
  ];

  const uniqueComponents = [
    ...new Set(diagnosticData.map((item) => item.component)),
  ];

  // Filter and search logic
  const filteredData = useMemo(() => {
    return diagnosticData.filter((item) => {
      const matchesSearch =
        searchTerm === "" ||
        item.dtcCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.controlUnit.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.component.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesControlUnit =
        selectedFilters.controlUnit === "" ||
        item.controlUnit === selectedFilters.controlUnit;

      const matchesComponent =
        selectedFilters.component === "" ||
        item.component === selectedFilters.component;

      return matchesSearch && matchesControlUnit && matchesComponent;
    });
  }, [searchTerm, selectedFilters]);

  const handleDTCClick = (dtcData: DiagnosticData) => {
    setSelectedDTC(dtcData);
    setShowTable(false);
  };

  const handleBackToTable = () => {
    setSelectedDTC(null);
    setShowTable(true);
  };

  const clearFilters = () => {
    setSelectedFilters({ controlUnit: "", component: "" });
    setSearchTerm("");
  };

  // Get HTML URL for DTC by ID
  const getDTCHtmlUrl = (dtcData: DiagnosticData) => {
    return dtcHTMLFiles[dtcData.id] || dtcHTMLFiles[1]; // Fallback to first item if not found
  };

  return (
    <div className="flex flex-col w-full h-screen bg-gray-50">
      {showTable ? (
        /* Table View */
        <div className="flex flex-col gap-5 w-full h-full">
          <div
            className="w-full bg-white flex flex-col gap-5"
            style={{ height: "800px", width: "100%" }}
          >
            {/* Header */}
            <div className="flex-shrink-0">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-600">
                  {filteredData.length} Diagnostic codes Available
                </span>
              </div>

              {/* Search and Filter Bar */}
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search with DTC Code"
                    className="w-full pl-3 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <div className="relative">
                  <button
                    onClick={() => setFilterOpen(!filterOpen)}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500"
                  >
                    <Filter className="w-4 h-4" />
                    Filter
                  </button>

                  {/* Filter Dropdown */}
                  {filterOpen && (
                    <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-medium">Filters</h3>
                          <button
                            onClick={() => setFilterOpen(false)}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Control Unit
                            </label>
                            <select
                              value={selectedFilters.controlUnit}
                              onChange={(e) =>
                                setSelectedFilters({
                                  ...selectedFilters,
                                  controlUnit: e.target.value,
                                })
                              }
                              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">All Control Units</option>
                              {uniqueControlUnits.map((unit) => (
                                <option key={unit} value={unit}>
                                  {unit}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Component
                            </label>
                            <select
                              value={selectedFilters.component}
                              onChange={(e) =>
                                setSelectedFilters({
                                  ...selectedFilters,
                                  component: e.target.value,
                                })
                              }
                              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                            >
                              <option value="">All Components</option>
                              {uniqueComponents.map((component) => (
                                <option key={component} value={component}>
                                  {component}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="flex gap-2 pt-2">
                            <button
                              onClick={clearFilters}
                              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50"
                            >
                              Clear All
                            </button>
                            <button
                              onClick={() => setFilterOpen(false)}
                              className="flex-1 px-3 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
                            >
                              Apply
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Fixed Table Container */}
            <div className="flex-1 overflow-hidden flex flex-col border rounded-2xl">
              <div className="overflow-auto flex-1">
                <table className="w-full">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-40">
                        S.No.
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-42">
                        DTC Code
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-52">
                        Control Unit
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-50">
                        Component
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredData.map((item, index) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {index + 1}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button
                            onClick={() => handleDTCClick(item)}
                            className="text-blue-600 hover:text-blue-800 hover:underline font-medium"
                          >
                            {item.dtcCode}
                          </button>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.controlUnit}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.component}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {item.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full h-full bg-white">
          {/* Navigation Header */}
          <div className="bg-white border-b border-gray-200 p-2 flex items-center gap-4">
            <button
              onClick={handleBackToTable}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 focus:ring-2 focus:ring-red-500"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Table
            </button>
            <div className="flex flex-col">
              <h2 className="text-xl font-bold text-gray-900">
                DTC Code: {selectedDTC?.dtcCode}
              </h2>
              <p className="text-sm text-gray-600">
                {selectedDTC?.component} - {selectedDTC?.description}
              </p>
            </div>
          </div>

          {/* Full Page Iframe */}
          <div className="w-full" style={{ height: "calc(80dvh)" }}>
            {selectedDTC && (
              <iframe
                src={getDTCHtmlUrl(selectedDTC)}
                className="w-full h-full border-none"
                title={`DTC Code ${selectedDTC.dtcCode} Details`}
                onError={(e) => {
                  console.log("Error loading iframe:", e);
                }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DiagnosticManual;
