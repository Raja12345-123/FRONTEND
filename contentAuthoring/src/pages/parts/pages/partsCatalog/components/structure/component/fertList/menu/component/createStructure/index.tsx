import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { setOperationByLevel } from "@/redux/slice/state/parts/partsSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import { usePostPartsCreateStructureMutation } from "@/redux/slice/api/parts/partsApiSlice";
import {
  useGetDivisionQuery,
  usePostEmissionMutation,
  usePostApplicationMutation,
  usePostModelMutation,
  usePostFertMutation,
} from "@/redux/slice/api/global/globalApiSlice";
import { usePostPartsAggregateListMutation } from "@/redux/slice/api/parts/partsApiSlice";

// Levels and types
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

// Hierarchy mapping
const HIERARCHY_LEVELS: Record<StructureLevel, StructureLevel | null> = {
  division: "emission",
  emission: "application",
  application: "model",
  model: "fert",
  fert: "aggregate",
  aggregate: "assembly",
  assembly: null,
};

const idKeyMap: Record<StructureLevel, string> = {
  division: "div_id",
  emission: "emission_id",
  application: "app_id",
  model: "model_id",
  fert: "fert_id",
  aggregate: "agg_id",
  assembly: "assembly_id",
};

const nameKeyMap: Record<StructureLevel, string> = {
  division: "div_name",
  emission: "emission_type",
  application: "application_type",
  model: "model_name",
  fert: "fert_no",
  aggregate: "aggregate_name",
  assembly: "assembly_name",
};

// Field mappings
const fieldMappings: Record<
  Exclude<StructureLevel, "aggregate">,
  { key: string; label: string }
> = {
  division: { key: "div_name", label: "Division" },
  emission: { key: "emission_type", label: "Emission" },
  application: { key: "application_type", label: "Application" },
  model: { key: "model_name", label: "Model" },
  fert: { key: "fert_no", label: "Fert" },
  assembly: { key: "assembly_name", label: "Assembly" },
};

// Helper to capitalize strings
const capitalize = (s: string) =>
  s ? s.charAt(0).toUpperCase() + s.slice(1) : "";

// Schemas
const singleFieldSchema = (maxLength = 50) =>
  z.object({
    itemName: z.string().max(maxLength, {
      message: `Name cannot exceed ${maxLength} characters`,
    }),
  });

const aggregateSchema = () =>
  z.object({
    aggregate_name: z
      .string()
      .min(1, { message: "Aggregate Name is required" }),
    agg_code: z.string().min(1, { message: "Aggregate Code is required" }),
  });

type SingleFieldForm = z.infer<ReturnType<typeof singleFieldSchema>>;
type AggregateForm = z.infer<ReturnType<typeof aggregateSchema>>;

const useAutoRefetchOnCreate = () => {
  const { structure } = useSelector((state: RootState) => state.parts);
  const { refetch: refetchDivisions } = useGetDivisionQuery();
  const [postEmission] = usePostEmissionMutation();
  const [postApplication] = usePostApplicationMutation();
  const [postModel] = usePostModelMutation();
  const [postFert] = usePostFertMutation();
  const [postPartsAggregateList] = usePostPartsAggregateListMutation();

  return async (level: StructureLevel) => {
    const div_id = structure.division?.div_id;
    const emission_id = structure.emission?.emission_id;
    const app_id = structure.application?.app_id;
    const model_id = structure.model?.model_id;
    const fert_no = structure.fert?.fert_no;

    switch (level) {
      case "division":
        await refetchDivisions();
        break;
      case "emission":
        if (div_id) await postEmission({ div_id }).unwrap();
        break;
      case "application":
        if (div_id && emission_id) {
          await postApplication({ div_id, emission_id }).unwrap();
        }
        break;
      case "model":
        if (div_id && emission_id && app_id) {
          await postModel({ div_id, emission_id, app_id }).unwrap();
        }
        break;
      case "fert":
        if (div_id && emission_id && app_id && model_id) {
          await postFert({ div_id, emission_id, app_id, model_id }).unwrap();
        }
        break;
      case "aggregate":
        if (div_id && emission_id && app_id && model_id && fert_no) {
          // Change fert_id to fert_no
          await postPartsAggregateList({
            fert_no: String(fert_no), // Pass fert_no instead of fert_id and convert to string
          }).unwrap();
        }
        break;
    }
  };
};

// Props interface
interface CreateStructureProps {
  onSuccess?: () => void;
}

const CreateStructure = ({ onSuccess }: CreateStructureProps) => {
  const [postPartsCreateStructure] = usePostPartsCreateStructureMutation();
  const autoRefetch = useAutoRefetchOnCreate();

  const dispatch = useDispatch();
  const { selectedLevel, operationsByLevel, structure, selectedItem } =
    useSelector((state: RootState) => state.parts);

  const currentOps = (operationsByLevel as any)[selectedLevel] || {};
  const isCreateStructure = currentOps.isCreateStructure ?? false;
  const isEditStructure = currentOps.isEditStructure ?? false;
  const isOpen = isCreateStructure || isEditStructure;

  const nextLevel = selectedLevel
    ? HIERARCHY_LEVELS[selectedLevel as StructureLevel]
    : null;

  const parentLevel = selectedLevel as StructureLevel | undefined;
  const isAggregate = nextLevel === "aggregate";

  const currentFieldMapping =
    !isAggregate && nextLevel
      ? fieldMappings[nextLevel as Exclude<StructureLevel, "aggregate">]
      : undefined;

  // Aggregate form setup
  const {
    register: registerAgg,
    handleSubmit: handleSubmitAgg,
    reset: resetAgg,
    formState: { errors: errorsAgg },
    watch: watchAgg,
  } = useForm<AggregateForm>({
    resolver: zodResolver(aggregateSchema()),
    defaultValues: { aggregate_name: "", agg_code: "" },
  });

  const watchedAggName = watchAgg("aggregate_name");
  const watchedAggCode = watchAgg("agg_code");
  const isAggInputValid = Boolean(
    watchedAggName &&
      watchedAggName.trim() !== "" &&
      watchedAggCode &&
      watchedAggCode.trim() !== ""
  );

  // Single field setup
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    watch,
  } = useForm<SingleFieldForm>({
    resolver: zodResolver(singleFieldSchema()),
    defaultValues: { itemName: "" },
  });

  const watchedItemName = watch("itemName");

  // Items state
  const [items, setItems] = useState<any[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  // Delete item
  const handleDelete = (idx: number) => {
    setItems((prev) => prev.filter((_, ii) => ii !== idx));
    if (editingIndex === idx) {
      reset();
      resetAgg();
      setEditingIndex(null);
    }
  };

  // Add/Edit aggregate
  const onSubmitAggregate = (data: AggregateForm) => {
    if (editingIndex !== null) {
      setItems((prev) =>
        prev.map((item, idx) => (idx === editingIndex ? { ...data } : item))
      );
      setEditingIndex(null);
    } else {
      setItems((prev) => [...prev, { ...data }]);
    }
    resetAgg();
  };

  // Add/Edit other level
  const onSubmit = (data: SingleFieldForm) => {
    if (editingIndex !== null) {
      setItems((prev) =>
        prev.map((item, idx) => (idx === editingIndex ? data.itemName : item))
      );
      setEditingIndex(null);
    } else {
      setItems((prev) => [...prev, data.itemName]);
    }
    reset();
  };

  // Close dialog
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
    setItems([]);
    setEditingIndex(null);
    reset();
    resetAgg();
  };

  // Submit all items to API and refetch the list
  const handleMainSubmit = async () => {
    if (!nextLevel) return;
    if (items.length === 0) {
      toast.error(
        `No ${
          isAggregate
            ? "Aggregate"
            : currentFieldMapping?.label
            ? capitalize(currentFieldMapping?.label)
            : ""
        } added.`
      );
      return;
    }

    // Get target_id (parent ID)
    let target_id = 0;
    if (parentLevel) {
      target_id = structure[parentLevel]?.[idKeyMap[parentLevel]] ?? 0;
    }

    // Format items for API
    let formattedItems;
    if (isAggregate) {
      formattedItems = items.map((item) => ({
        agg_code: item.agg_code,
        aggregate_name: item.aggregate_name,
      }));
    } else if (currentFieldMapping) {
      formattedItems = items.map((itemName) => ({
        [currentFieldMapping.key]: itemName,
      }));
    } else {
      formattedItems = items.map((itemName) => ({ name: itemName }));
    }

    // Build payload
    const payload = {
      target_id,
      data: {
        level: nextLevel,
        items: formattedItems,
      },
    };

    try {
      await postPartsCreateStructure(payload).unwrap();
      toast.success(`${capitalize(nextLevel)} created successfully!`);
      if (nextLevel) await autoRefetch(nextLevel);

      // Call the success callback to refresh parent component data
      if (onSuccess) {
        onSuccess();
      }

      handleClose();
    } catch (error) {
      toast.error(`Failed to create ${nextLevel}`);
    }
  };

  // Selected name for dialog header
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
              ? `Create ${capitalize(nextLevel as string)}`
              : isEditStructure
              ? `Edit ${capitalize(nextLevel as string)}`
              : ""}
          </DialogTitle>
        </DialogHeader>

        {/* Structure breadcrumb grid */}
        <div className="grid grid-cols-2 gap-5 border py-2 px-5 rounded-xl">
          {STRUCTURE_LEVELS.map((level) => {
            const item: any = structure[level];
            const idKey = idKeyMap[level];
            const nameKey = nameKeyMap[level];
            if (!item?.[idKey] && !item?.[nameKey]) return null;
            if (level === selectedLevel) return null;
            return (
              <div className="flex items-center gap-2" key={level}>
                <h1 className="text-sm font-medium text-muted-foreground">
                  {capitalize(level)}:{" "}
                  <span className="text-secondary font-semibold">
                    {item?.[nameKey] || item?.[idKey] || ""}
                  </span>
                </h1>
              </div>
            );
          })}
        </div>

        {selectedName && (
          <div className="text-sm font-medium text-muted-foreground py-2 px-5">
            {capitalize(selectedLevel)}:{" "}
            <span className="text-secondary">{selectedName}</span>
          </div>
        )}

        {/* Dynamic form */}
        {isAggregate ? (
          // Aggregate form
          <form onSubmit={handleSubmitAgg(onSubmitAggregate)}>
            <div className="w-full flex gap-4">
              <div className="space-y-1 w-full">
                <p className="text-muted-foreground text-xs px-2">
                  {editingIndex === null
                    ? "Enter Aggregate name"
                    : "Edit Aggregate"}
                </p>
                <Input
                  {...registerAgg("aggregate_name")}
                  className="w-full text-sm"
                />
                {errorsAgg.aggregate_name && (
                  <p className="text-primary text-xs">
                    {errorsAgg.aggregate_name.message}
                  </p>
                )}
              </div>
              <div className="space-y-1 w-full">
                <p className="text-muted-foreground text-xs px-2">
                  {editingIndex === null
                    ? "Enter Aggregate Code"
                    : "Edit Aggregate Code"}
                </p>
                <Input
                  {...registerAgg("agg_code")}
                  className="w-full text-sm"
                />
                {errorsAgg.agg_code && (
                  <p className="text-primary text-xs">
                    {errorsAgg.agg_code.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col justify-end gap-2">
                <Button
                  type="submit"
                  variant={"outline"}
                  size={"sm"}
                  className="py-4.5"
                  disabled={!isAggInputValid}
                >
                  {editingIndex === null ? "Add" : "Edit"}
                </Button>
                {editingIndex !== null && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="py-4.5"
                    onClick={() => {
                      resetAgg();
                      setEditingIndex(null);
                    }}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </div>
          </form>
        ) : (
          // Single field form
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="w-full flex gap-4">
              <div className="space-y-1 w-full">
                <p className="text-muted-foreground text-xs px-2">
                  {editingIndex === null
                    ? `Enter ${currentFieldMapping?.label ?? ""} name`
                    : `Edit ${currentFieldMapping?.label ?? ""}`}
                </p>
                <Input {...register("itemName")} className="w-full text-sm" />
                {errors.itemName && (
                  <p className="text-primary text-xs">
                    {errors.itemName.message}
                  </p>
                )}
              </div>
              <div className="flex flex-col justify-end gap-2">
                <Button
                  type="submit"
                  variant={"outline"}
                  size="sm"
                  className="py-4.5"
                  disabled={!watchedItemName || watchedItemName.trim() === ""}
                >
                  {editingIndex === null ? "Add" : "Edit"}
                </Button>
                {editingIndex !== null && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="py-4.5"
                    onClick={() => {
                      reset();
                      setEditingIndex(null);
                    }}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </div>
          </form>
        )}

        {/* Items badges */}
        {items.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {items.map((item, idx) =>
              isAggregate ? (
                <span
                  className="relative inline-flex items-center px-3 py-2 bg-primary/10 rounded-sm text-primary text-xs font-medium group cursor-pointer"
                  key={idx}
                >
                  {item.aggregate_name} | {item.agg_code}
                  <Trash
                    onClick={() => handleDelete(idx)}
                    className="cursor-pointer absolute w-4 h-4 text-black top-[-6px] right-[-5px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                </span>
              ) : (
                <span
                  className="relative inline-flex items-center px-3 py-2 bg-primary/10 rounded-sm text-primary text-xs font-medium group cursor-pointer"
                  key={idx}
                >
                  {item}
                  <Trash
                    onClick={() => handleDelete(idx)}
                    className="cursor-pointer absolute w-4 h-4 text-black top-[-6px] right-[-5px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  />
                </span>
              )
            )}
          </div>
        )}

        <Button
          type="button"
          className="w-full"
          onClick={handleMainSubmit}
          disabled={items.length === 0}
        >
          Submit {nextLevel ? capitalize(nextLevel) : "Items"}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default CreateStructure;
