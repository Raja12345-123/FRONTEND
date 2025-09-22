import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ApiLoader from "@/components/core/loader/apiLoader";
import {
  setSelectedAssembly,
  setCurrentAssemblyIndex,
  setIsNavigationLoading,
  navigateToPreviousAssembly,
  navigateToNextAssembly,
} from "@/redux/slice/state/parts/navigationSlice";
import { RootState } from "@/redux/store/store";

interface AssemblyNavigationProps {
  onAssemblyChange: (assembly: any) => Promise<void>;
  selectedTab: string;
  currentRequestRef: React.MutableRefObject<AbortController | null>;
}

const AssemblyNavigation = ({
  onAssemblyChange,
  selectedTab,
  currentRequestRef,
}: AssemblyNavigationProps) => {
  const dispatch = useDispatch();

  const {
    allAssemblies,
    selectedAggregate,
    currentAssemblyIndex,
    isNavigationLoading,
  } = useSelector((state: RootState) => state.navigation);

  // Build BOM request body helper
  const buildBomRequestBody = useCallback(
    (assemblyCode: string) => {
      if (!selectedAggregate) return null;

      return selectedTab === "aggregate"
        ? { fert_no: selectedAggregate.fert_no, assembly_code: assemblyCode }
        : {
            [selectedAggregate.search_type]: selectedAggregate.identifier,
            assembly_code: assemblyCode,
          };
    },
    [selectedAggregate, selectedTab]
  );

  // Generic assembly navigation handler
  const handleAssemblyNavigation = useCallback(
    async (direction: "previous" | "next") => {
      const isPrevious = direction === "previous";
      const newIndex = isPrevious
        ? currentAssemblyIndex - 1
        : currentAssemblyIndex + 1;

      const isAtBoundary = isPrevious
        ? currentAssemblyIndex <= 0
        : currentAssemblyIndex >= allAssemblies.length - 1;

      if (isAtBoundary || isNavigationLoading) {
        const boundaryMessage = isPrevious ? "first" : "last";
        toast.error(`Already at the ${boundaryMessage} assembly`);
        return;
      }

      dispatch(setIsNavigationLoading(true));

      try {
        // Cancel any ongoing requests
        if (currentRequestRef.current) {
          currentRequestRef.current.abort();
        }

        // Reset assembly index first
        dispatch(setCurrentAssemblyIndex(-1));

        // Navigate to new assembly
        const navigationAction = isPrevious
          ? navigateToPreviousAssembly
          : navigateToNextAssembly;
        dispatch(navigationAction());

        // Get the new assembly
        const newAssembly = allAssemblies[newIndex];
        if (!newAssembly) {
          toast.error("Assembly not found");
          return;
        }

        // Set the new assembly
        dispatch(setSelectedAssembly(newAssembly));

        // Find and set the correct index
        const assemblyIndex = allAssemblies.findIndex(
          (a: any) => a.assembly_name === newAssembly.assembly_name
        );
        dispatch(setCurrentAssemblyIndex(assemblyIndex));

        // Build BOM request and call parent handler
        const assembly_code = newAssembly.assembly_name.split("[")[0].trim();
        const bomRequestBody = buildBomRequestBody(assembly_code);

        if (bomRequestBody) {
          await onAssemblyChange(bomRequestBody);
        }
      } catch (error) {
        console.error(`Failed to navigate to ${direction} assembly:`, error);
        toast.error(`Failed to navigate to ${direction} assembly`);
      } finally {
        dispatch(setIsNavigationLoading(false));
      }
    },
    [
      currentAssemblyIndex,
      allAssemblies,
      isNavigationLoading,
      dispatch,
      currentRequestRef,
      buildBomRequestBody,
      onAssemblyChange,
    ]
  );

  const handlePreviousAssembly = useCallback(
    () => handleAssemblyNavigation("previous"),
    [handleAssemblyNavigation]
  );

  const handleNextAssembly = useCallback(
    () => handleAssemblyNavigation("next"),
    [handleAssemblyNavigation]
  );

  const navigationStates = {
    isPreviousDisabled: currentAssemblyIndex <= 0 || isNavigationLoading,
    isNextDisabled:
      currentAssemblyIndex >= allAssemblies.length - 1 || isNavigationLoading,
  };

  return (
    <>
      {/* Previous Assembly */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            className="bg-primary !px-2 py-3 rounded-sm"
            onClick={handlePreviousAssembly}
            disabled={navigationStates.isPreviousDisabled}
          >
            {isNavigationLoading ? (
              <ApiLoader size={16} color="white" />
            ) : (
              <ChevronLeft className="text-white" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>
            Previous Assembly ({currentAssemblyIndex + 1}/{allAssemblies.length}
            )
          </p>
        </TooltipContent>
      </Tooltip>

      {/* Next Assembly */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            className="bg-primary !px-2 py-3 rounded-sm"
            onClick={handleNextAssembly}
            disabled={navigationStates.isNextDisabled}
          >
            {isNavigationLoading ? (
              <ApiLoader size={16} color="white" />
            ) : (
              <ChevronRight className="text-white" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>
            Next Assembly ({currentAssemblyIndex + 1}/{allAssemblies.length})
          </p>
        </TooltipContent>
      </Tooltip>
    </>
  );
};

export default AssemblyNavigation;
