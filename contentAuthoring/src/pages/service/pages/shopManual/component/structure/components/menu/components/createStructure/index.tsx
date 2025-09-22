// UI Components
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Redux
import { setOperationByLevel } from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

const STRUCTURE_LEVELS = [
  "division",
  "emission",
  "application",
  "model",
  "fert",
  "aggregate",
  "assembly",
] as const;

type StructureLevel = (typeof STRUCTURE_LEVELS)[number];

const idKeyMap: Record<StructureLevel, string> = {
  division: "div_id",
  emission: "emission_id",
  application: "app_id",
  model: "model_id",
  fert: "fert_id",
  aggregate: "aggregate_id",
  assembly: "assembly_id",
};

const nameKeyMap: Record<StructureLevel, string> = {
  division: "div_name",
  emission: "emission_type",
  application: "application_type",
  model: "model_name",
  fert: "fert_name",
  aggregate: "aggregate_name",
  assembly: "assembly_name",
};

const CreateStructure = () => {
  const dispatch = useDispatch();

  const { selectedLevel, operationsByLevel, structure, selectedItem } =
    useSelector((state: RootState) => state.parts);

  const currentOps = (operationsByLevel as any)[selectedLevel] || {};

  const isCreateStructure = currentOps.isCreateStructure ?? false;
  const isEditStructure = currentOps.isEditStructure ?? false;
  const isOpen = isCreateStructure || isEditStructure;

  const handleClose = () => {
    dispatch(
      setOperationByLevel({
        level: selectedLevel as any,
        operation: "isCreateStructure",
        value: false,
      })
    );
    dispatch(
      setOperationByLevel({
        level: selectedLevel as any,
        operation: "isEditStructure",
        value: false,
      })
    );
  };

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  const selectedName =
    selectedLevel && selectedItem
      ? selectedItem[nameKeyMap[selectedLevel as StructureLevel]] ??
        selectedItem.name
      : "";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="!w-[50vw] md:!w-[80vw] sm:!w-[90vw] flex flex-col gap-5">
        <DialogHeader>
          <DialogTitle>
            {isCreateStructure
              ? "Create Structure"
              : isEditStructure
              ? "Edit Structure"
              : ""}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-5 border py-2 px-5 rounded-xl">
          {STRUCTURE_LEVELS.map((level) => {
            const item: any = structure[level];
            const idKey = idKeyMap[level];
            const nameKey = nameKeyMap[level];

            if (!item?.[idKey]) return null;
            if (level === selectedLevel) return null;

            return (
              <h1
                key={level}
                className="text-sm font-medium text-muted-foreground"
              >
                {capitalize(level)}:{" "}
                <span className="text-secondary font-semibold">
                  {item?.[nameKey]}
                </span>
              </h1>
            );
          })}
        </div>

        {selectedName && (
          <div className="text-sm font-medium text-muted-foreground py-2 px-5">
            {capitalize(selectedLevel)}:{" "}
            <span className="text-secondary">{selectedName}</span>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CreateStructure;
