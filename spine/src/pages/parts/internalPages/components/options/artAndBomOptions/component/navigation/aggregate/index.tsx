// components/AggregateNavigation.tsx
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ChevronsLeft, ChevronsRight } from "lucide-react";
import ApiLoader from "@/components/core/loader/apiLoader";
import {
  setSelectedAssembly,
  setBomData,
  setCurrentAssemblyIndex,
  setIsNavigationLoading,
  navigateToPreviousAggregate,
  navigateToNextAggregate,
  clearUrls,
} from "@/redux/slice/state/parts/navigationSlice";
import { setCanvasReset } from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";

interface AggregateNavigationProps {
  onAggregateChange: (aggregate: any) => Promise<void>;
  currentRequestRef: React.MutableRefObject<AbortController | null>;
}

const AggregateNavigation = ({
  onAggregateChange,
  currentRequestRef,
}: AggregateNavigationProps) => {
  const dispatch = useDispatch();

  const { allAggregates, currentAggregateIndex, isNavigationLoading } =
    useSelector((state: RootState) => state.navigation);

  // Clear navigation state helper
  const clearNavigationState = useCallback(() => {
    if (currentRequestRef.current) {
      currentRequestRef.current.abort();
    }
    dispatch(setSelectedAssembly(null));
    dispatch(setBomData([]));
    dispatch(clearUrls());
    dispatch(setCanvasReset());
  }, [dispatch, currentRequestRef]);

  // Generic aggregate navigation handler
  const handleAggregateNavigation = useCallback(
    async (direction: "previous" | "next") => {
      const isPrevious = direction === "previous";
      const newIndex = isPrevious
        ? currentAggregateIndex - 1
        : currentAggregateIndex + 1;

      const isAtBoundary = isPrevious
        ? currentAggregateIndex <= 0
        : currentAggregateIndex >= allAggregates.length - 1;

      if (isAtBoundary || isNavigationLoading) {
        const boundaryMessage = isPrevious ? "first" : "last";
        toast.error(`Already at the ${boundaryMessage} aggregate`);
        return;
      }

      dispatch(setIsNavigationLoading(true));

      try {
        clearNavigationState();
        dispatch(setCurrentAssemblyIndex(-1));

        const navigationAction = isPrevious
          ? navigateToPreviousAggregate
          : navigateToNextAggregate;
        dispatch(navigationAction());

        const newAggregate = allAggregates[newIndex];
        await onAggregateChange(newAggregate);
      } catch (error) {
        console.error(`Failed to navigate to ${direction} aggregate:`, error);
        toast.error(`Failed to navigate to ${direction} aggregate`);
      } finally {
        dispatch(setIsNavigationLoading(false));
      }
    },
    [
      currentAggregateIndex,
      allAggregates,
      isNavigationLoading,
      dispatch,
      clearNavigationState,
      onAggregateChange,
    ]
  );

  const handlePreviousAggregate = useCallback(
    () => handleAggregateNavigation("previous"),
    [handleAggregateNavigation]
  );

  const handleNextAggregate = useCallback(
    () => handleAggregateNavigation("next"),
    [handleAggregateNavigation]
  );

  const navigationStates = {
    isPreviousDisabled: currentAggregateIndex <= 0 || isNavigationLoading,
    isNextDisabled:
      currentAggregateIndex >= allAggregates.length - 1 || isNavigationLoading,
  };

  return (
    <>
      {/* Previous Aggregate */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            className="bg-primary !px-2 py-3 rounded-sm"
            onClick={handlePreviousAggregate}
            disabled={navigationStates.isPreviousDisabled}
          >
            {isNavigationLoading ? (
              <ApiLoader size={16} color="white" />
            ) : (
              <ChevronsLeft className="text-white" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>
            Previous Aggregate ({currentAggregateIndex + 1}/
            {allAggregates.length})
          </p>
        </TooltipContent>
      </Tooltip>

      {/* Next Aggregate */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            className="bg-primary !px-2 py-3 rounded-sm"
            onClick={handleNextAggregate}
            disabled={navigationStates.isNextDisabled}
          >
            {isNavigationLoading ? (
              <ApiLoader size={16} color="white" />
            ) : (
              <ChevronsRight className="text-white" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>
            Next Aggregate ({currentAggregateIndex + 1}/{allAggregates.length})
          </p>
        </TooltipContent>
      </Tooltip>
    </>
  );
};

export default AggregateNavigation;
