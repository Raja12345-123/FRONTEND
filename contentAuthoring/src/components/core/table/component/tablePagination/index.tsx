//Routing
import { Link } from "react-router";

//UI Components
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

//Icons
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

//Types
import { TablePaginationProps } from "../../types";

const TablePagination = <T,>({ table }: TablePaginationProps<T>) => {
  return (
    <div className=" border-t-0 border-1 p-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center w-[400px]">
          <div className="text-[#040711] mr-5 lg:text-sm md:text-xs sm:text-xs text-xs">
            {table.getState().pagination.pageIndex *
              table.getState().pagination.pageSize +
              1}
            -
            {Math.min(
              (table.getState().pagination.pageIndex + 1) *
                table.getState().pagination.pageSize,
              table.getPrePaginationRowModel().rows.length
            )}{" "}
            of {table.getPrePaginationRowModel().rows.length} items{" "}
            {/* Item range */}
          </div>

          <div className="flex items-center gap-2">
            <span className="lg:text-sm md:text-xs sm:text-xs text-xs text-[#4E4F54]">
              Items per page:
            </span>
            <Select
              value={table.getState().pagination.pageSize.toString()}
              onValueChange={(value) => table.setPageSize(Number(value))} // Change page size
            >
              <SelectTrigger className="border-primary w-[70px] lg:text-sm md:text-xs sm:text-xs text-xs">
                <SelectValue placeholder="Theme" />
              </SelectTrigger>
              <SelectContent>
                {[5, 10, 20, 50].map((pageSize) => (
                  <SelectItem
                    className="cursor-pointer data-[state=checked]:bg-[#d9303e]  data-[highlighted]:bg-gray-200 data-[highlighted]:text-black data-[state=checked]:text-white"
                    key={pageSize}
                    value={pageSize.toString()}
                  >
                    {pageSize} {/* Page size option */}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Pagination className="!justify-end">
          <PaginationContent>
            <PaginationItem>
              <Button
                className="w-[25px]"
                variant="outline"
                onClick={() => table.previousPage()} // Previous page
                disabled={!table.getCanPreviousPage()}
              >
                <Link to="#">
                  <ChevronLeftIcon className="" /> {/* Prev icon */}
                </Link>
              </Button>
            </PaginationItem>
            {Array.from({ length: table.getPageCount() }, (_, index) => (
              <PaginationItem key={index}>
                <PaginationLink
                  href="#"
                  isActive={table.getState().pagination.pageIndex === index}
                  onClick={() => table.setPageIndex(index)} // Set page
                >
                  {index + 1} {/* Page number */}
                </PaginationLink>
              </PaginationItem>
            ))}
            {table.getPageCount() > 3 && (
              <PaginationItem>
                <PaginationEllipsis className="" /> {/* Ellipsis */}
              </PaginationItem>
            )}
            <PaginationItem>
              <Button
                className="w-[25px]"
                variant="outline"
                onClick={() => table.nextPage()} // Next page
                disabled={!table.getCanNextPage()}
              >
                <Link to="#">
                  <ChevronRightIcon /> {/* Next icon */}
                </Link>
              </Button>
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};

export default TablePagination;
