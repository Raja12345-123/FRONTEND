import { useNavigate } from "react-router-dom";
import { ColumnDef } from "@tanstack/react-table";
import GlobalTable from "@/components/core/table";
import { usePostPartsAdvanceSearchMutation } from "@/redux/slice/api/parts/partsApiSlice";
import toast from "react-hot-toast";
import { useLocation } from "react-router-dom";
import { useEffect, useMemo } from "react";
import TablePagination from "@/components/core/table/component/tablePagination";
import { usePagination } from "@/hooks/usePagination";
import { useDispatch, useSelector } from "react-redux";
import {
  setAdvanceSearchCount,
  setHighlightParts,
} from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";

// Dynamic column generator
const generateDynamicColumns = (data: any[]): ColumnDef<any>[] => {
  if (!data || data.length === 0) return [];

  const sample = data[0];

  return Object.keys(sample)
    .filter(
      (key) =>
        sample[key] !== null &&
        sample[key] !== undefined &&
        key !== "search_type"
    )
    .map((key) => ({
      accessorKey: key,
      header:
        key === "identifier"
          ? sample.search_type
              .replace(/_/g, " ")
              .replace(/\b\w/g, (char: string) => char.toUpperCase()) +
            (sample.search_type.toLowerCase().endsWith("_no") ? "" : " No")
          : key
              .replace(/_/g, " ")
              .replace(/\b\w/g, (char) => char.toUpperCase()),
      cell: (info) => info.getValue(),
    }));
};

const PartsFert = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const searchCriteria = location.state?.searchCriteria;

  useEffect(() => {
    dispatch(setHighlightParts([]));
  }, []);
  // Get search state from Redux
  const { downloadAndPrintData, filteredData, isSearchActive, searchQuery } =
    useSelector((state: RootState) => state.parts);

  const [
    postPartsAdvanceSearch,
    { data: advanceSearchResponse, isLoading, error },
  ] = usePostPartsAdvanceSearchMutation();

  // Use the pagination hook
  const { currentPage, limit, handlePageChange, handleLimitChange } =
    usePagination({
      initialPage: 1,
      initialLimit: 10,
      onPageChange: (page, pageLimit) => {
        // Only fetch data if no search is active
        if (!isSearchActive) {
          fetchData(page, pageLimit);
        }
      },
    });

  // ALL useMemo hooks moved to the top, before any conditional returns
  const dataToDisplay = useMemo(() => {
    if (isSearchActive) {
      return filteredData; // Use filtered data regardless of length when search is active
    }
    return advanceSearchResponse?.data || downloadAndPrintData || [];
  }, [
    isSearchActive,
    filteredData,
    advanceSearchResponse?.data,
    downloadAndPrintData,
  ]);

  const totalCount = useMemo(() => {
    if (isSearchActive) {
      return filteredData.length;
    }
    return (
      advanceSearchResponse?.total_count || downloadAndPrintData.length || 0
    );
  }, [
    isSearchActive,
    filteredData.length,
    advanceSearchResponse?.total_count,
    downloadAndPrintData.length,
  ]);

  const paginatedData = useMemo(() => {
    if (!isSearchActive) {
      return dataToDisplay; // Use API pagination
    }

    // Client-side pagination for filtered results
    const startIndex = (currentPage - 1) * limit;
    const endIndex = startIndex + limit;
    return dataToDisplay.slice(startIndex, endIndex);
  }, [dataToDisplay, currentPage, limit, isSearchActive]);

  // Conditional clickable columns based on search criteria type
  const clickableColumns = useMemo(() => {
    const baseClickableColumns = [
      "chassis_no",
      "registration_no",
      "part_no",
      "identifier",
      "assembly_name",
    ];

    // Only add "fert" to clickable columns if searchCriteria.type is not "part"
    if (searchCriteria?.type !== "part") {
      baseClickableColumns.push("fert");
    }

    return baseClickableColumns;
  }, [searchCriteria?.type]);

  // Generate columns
  const columns = useMemo(() => {
    return generateDynamicColumns(paginatedData);
  }, [paginatedData]);

  const fetchData = async (page: number, pageLimit: number) => {
    if (!searchCriteria) {
      toast.error("No search criteria found");
      return;
    }

    try {
      const response = await postPartsAdvanceSearch({
        data: {
          chassis_no: searchCriteria?.chessis || "",
          fert_no: searchCriteria?.fert || "",
          registration_no: searchCriteria?.registration || "",
          division: {
            div_id: Number(searchCriteria?.division) || 0,
            emission_id: Number(searchCriteria?.emission) || 0,
            app_id: Number(searchCriteria?.application) || 0,
            model_id: Number(searchCriteria?.model) || 0,
            fert_id: Number(searchCriteria?.fertList) || 0,
          },
          part_no: searchCriteria?.partNumber || "",
          part_description: searchCriteria?.partDescription || "",
        },
        page: page,
        limit: pageLimit,
      }).unwrap();
      dispatch(setAdvanceSearchCount(response?.total_count));
    } catch (error) {
      console.error("Error:", error);
      // toast.error("Failed to fetch parts data");
    }
  };

  // Helper functions
  const extractFertNumber = (fertString: string): string => {
    if (!fertString) return "";
    const match = fertString.match(/^(\d+)/);
    return match ? match[1] : fertString.trim();
  };

  const extractAssemblyCode = (assemblyString: string): string => {
    if (!assemblyString) return "";
    const match = assemblyString.match(/^([^\s\[]+)/);
    return match ? match[1] : assemblyString.trim();
  };

  // const handleCellClick = async (
  //   rowData: any,
  //   columnId: string,
  //   cellValue: any
  // ) => {
  //   try {
  //     if (columnId === "assembly_name") {
  //       const assemblyCode = extractAssemblyCode(cellValue);
  //       const fertNumber = extractFertNumber(rowData.fert || "");

  //       navigate("/parts/bom/", {
  //         state: {
  //           assemblyRequestBody: {
  //             fert_no: fertNumber,
  //             assembly_code: assemblyCode,
  //             agg_code: rowData.agg_code,
  //           },
  //         },
  //       });
  //       return;
  //     }

  //     if (columnId === "part_no") {
  //       const assemblyCode = extractAssemblyCode(rowData.assembly_name);
  //       const fertNumber = extractFertNumber(rowData.fert || "");

  //       navigate("/parts/bom/", {
  //         state: {
  //           assemblyRequestBody: {
  //             fert_no: fertNumber,
  //             assembly_code: assemblyCode,
  //             agg_code: rowData.agg_code,
  //             part_no: rowData.part_no,
  //           },
  //         },
  //       });
  //       return;
  //     }

  //     let key = rowData.search_type || "fert_no";
  //     let value = rowData.identifier || rowData.fert_no;

  //     navigate("/parts/aggregate", {
  //       state: {
  //         from: location.pathname,
  //         requestBody: { [key]: value },
  //         clickedCell: { columnId, cellValue },
  //       },
  //     });
  //   } catch (error) {
  //     toast.error("Failed to load data");
  //   }
  // };

  // Initial data fetch

  const handleCellClick = async (
    rowData: any,
    columnId: string,
    cellValue: any
  ) => {
    try {
      if (columnId === "assembly_name") {
        const assemblyCode = extractAssemblyCode(cellValue);
        const fertNumber = extractFertNumber(rowData.fert || "");

        navigate("/parts/bom/", {
          state: {
            assemblyRequestBody: {
              fert_no: fertNumber,
              assembly_code: assemblyCode,
              agg_code: rowData.agg_code,
            },
            // Pass the selected cell value as secondValue
            secondValue: cellValue,
          },
        });
        return;
      }

      if (columnId === "part_no") {
        const assemblyCode = extractAssemblyCode(rowData.assembly_name);
        const fertNumber = extractFertNumber(rowData.fert || "");

        navigate("/parts/bom/", {
          state: {
            assemblyRequestBody: {
              fert_no: fertNumber,
              assembly_code: assemblyCode,
              agg_code: rowData.agg_code,
              part_no: rowData.part_no,
            },
            // Pass the selected cell value as secondValue
            secondValue: cellValue,
          },
        });
        return;
      }

      let key = rowData.search_type || "fert_no";
      let value = rowData.identifier || rowData.fert_no;

      navigate("/parts/aggregate", {
        state: {
          from: location.pathname,
          requestBody: { [key]: value },
          clickedCell: { columnId, cellValue },
          // Pass the selected cell value as secondValue
          secondValue: cellValue,
        },
      });
    } catch (error) {
      toast.error("Failed to load data");
    }
  };

  useEffect(() => {
    fetchData(currentPage, limit);
  }, [searchCriteria, postPartsAdvanceSearch]);

  // NOW conditional returns after all hooks
  // Loading state
  if (isLoading) {
    return (
      <div className="h-[50dvh] flex justify-center items-center">
        <h1 className="text-md text-center text-muted-foreground italic">
          Loading...
        </h1>
      </div>
    );
  }

  // Error handling
  if (error) {
    let errorMessage = "An error occurred";

    if (
      typeof error === "object" &&
      error !== null &&
      "data" in error &&
      error.data &&
      typeof error.data === "object" &&
      "detail" in error.data
    ) {
      errorMessage = (error.data as any).detail || "Server error";
    } else if (
      typeof error === "object" &&
      error !== null &&
      "error" in error
    ) {
      errorMessage = (error as any).error || "Network error";
    }

    return (
      <div className="h-[50dvh] flex justify-center items-center">
        <div className="text-center space-y-2">
          <p className="text-md text-muted-foreground italic">{errorMessage}</p>
        </div>
      </div>
    );
  }

  // No data found - Show only error message, no table or pagination
  if (dataToDisplay.length === 0) {
    return (
      <div className="h-[50dvh] flex justify-center items-center">
        <div className="text-center space-y-3">
          <div>
            <h1 className="text-lg font-semibold text-gray-700 mb-2">
              {isSearchActive ? "No matching data found" : "No data available"}
            </h1>
            {isSearchActive ? (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Your search for "
                  <span className="font-medium text-primary">
                    {searchQuery}
                  </span>
                  " didn't return any results.
                </p>
                <p className="text-xs text-muted-foreground">
                  Try adjusting your search criteria or clear the search to see
                  all data.
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No data is currently available to display.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Only show table and pagination when data exists
  return (
    <div className="space-y-4">
      {/* Table - only show when data exists */}
      <div className="border rounded-xl">
        <GlobalTable<any>
          data={paginatedData}
          columns={columns}
          clickableColumns={clickableColumns}
          onCellClick={handleCellClick}
        />
      </div>

      {/* Pagination - only show when data exists */}
      <TablePagination
        currentPage={currentPage}
        totalCount={totalCount}
        limit={limit}
        onPageChange={handlePageChange}
        onLimitChange={handleLimitChange}
        pageSizeOptions={[5, 10, 20, 30, 50]}
        showPageInfo={true}
        showLimitSelector={true}
        className="mt-4"
      />
    </div>
  );
};

export default PartsFert;
