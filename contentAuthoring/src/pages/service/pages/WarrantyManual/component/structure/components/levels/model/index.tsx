import { useEffect, useState } from "react";

// Icons
import { CircleMinus, CirclePlus } from "lucide-react";

//Notifications
import toast from "react-hot-toast";

// UI Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

// Components
import Menu from "../../menu";
import BulkUpload from "../../menu/components/bulkUpload";
import CreateStructure from "../../menu/components/createStructure";
import Cut from "../../menu/components/cut";
import Edit from "../../menu/components/edit";
import Sort from "../../menu/components/sort";

// Redux
import {
  setOperationByLevel,
  setSelectedItem,
  setSelectedLevel,
  setStructure,
} from "@/redux/slice/state/service/serviceSlice";
import { OperationFlags } from "@/redux/slice/state/parts/types";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import Aggregate from "../aggregate";
import {
  useEditModelMutation,
  useGetAggregatesMutation,
  useSortModelMutation,
} from "@/redux/slice/api/service/serviceApiSlice";

// Constants
const allowedModelOperations: (keyof OperationFlags)[] = [
  "isEditable",
  "isSortable",
  "isBulkUpload",
  "isBulkDownload",
  "isCreateStructure",
  "isEditStructure",
  "isCut",
  "isMove",
  "isPaste",
  "isCopy",
];

const defaultEnabledOps: (keyof OperationFlags)[] = [
  "isEditable",
  "isSortable",
  "isBulkUpload",
  "isBulkDownload",
  "isCreateStructure",
  "isEditStructure",
  "isCut",
  "isCopy",
];

// Data
// const initialModelData = [
//   { model_id: 1, model_name: "Pro 6048" },
//   { model_id: 2, model_name: "Pro 6048" },
//   { model_id: 3, model_name: "Pro 6048XP" },
//   { model_id: 4, model_name: "Pro 6048T" },
//   { model_id: 5, model_name: "Pro 6055XP" },
// ];

interface ModelType {
  model_id: number;
  model_name: string;
}

interface ModelProps {
  modelsData: ModelType[];
  div_id: number;
  emission_id: number;
  app_id: number;
  isLoading: boolean;
}

const Model = ({
  modelsData,
  div_id,
  emission_id,
  app_id,
  isLoading,
}: ModelProps) => {
  const dispatch = useDispatch();
  const {
    operationsByLevel,
    selectedItem,
    structure,
    enabledOperationsByLevel,
  } = useSelector((state: RootState) => state.service);

  const modelOps = operationsByLevel.model;
  const isEditable = modelOps.isEditable;
  const isSortable = modelOps.isSortable ?? false;
  const isCut = modelOps.isCut;

  const enabledModelOperations =
    enabledOperationsByLevel.model?.length > 0
      ? enabledOperationsByLevel.model
      : defaultEnabledOps;

  // Accordion toggle lockout
  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true &&
          !["isCut", "isCopy", "isMove", "isPaste"].includes(opKey)
      )
  );

  const [
    getAggregate,
    { data: aggregates = [], isLoading: isAggregatesLoading },
  ] = useGetAggregatesMutation();
  const [editModel] = useEditModelMutation();
  const [sortModel] = useSortModelMutation();

  const [openModel, setOpenModel] = useState<string>("");
  const [modelData, setModelData] = useState<ModelType[]>([]);
  const [editedName, setEditedName] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [sortedArray, setSortedArray] = useState<number[]>([]);

  useEffect(() => {
    if (modelsData && modelsData.length > 0) setModelData(modelsData);
  }, [modelsData]);

  // Accordion toggle
  const handleAccordionToggle = async (val?: string) => {
    if (isAnyOperationActive) return;

    if (!isEditable) setOpenModel(val || "");

    if (val) {
      const id = Number(val.replace("model-", ""));
      if (id) {
        await getAggregate({
          div_id: div_id,
          emission_id: emission_id,
          app_id: app_id,
          model_id: id,
        }); // Fetch if not cached
      }
      const selectedModel = modelData.find((m: ModelType) => m.model_id === id);
      if (selectedModel) {
        dispatch(setSelectedItem(selectedModel));
        dispatch(setSelectedLevel("model"));
        dispatch(setStructure({ ...structure, model: { ...selectedModel } }));
      }
    } else {
      dispatch(setSelectedLevel("application"));
      dispatch(
        setStructure({
          ...structure,
          model: {},
          aggregate: {},
          child: {},
          subChild: {},
        })
      );
    }
  };

  // Loading
  if (isLoading)
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">Loading...</p>{" "}
      </div>
    );
  // No data
  if (!modelData.length)
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">No Model Found!</p>{" "}
      </div>
    );

  const handleEditSubmit = async () => {
    const updated = modelData.map((model: ModelType) =>
      model.model_id === selectedItem.model_id
        ? { ...model, model_name: editedName }
        : model
    );
    const payload = {
      div_id: div_id,
      emission_id: emission_id,
      app_id: app_id,
      model_id: null,
      source_id: selectedItem.model_id,
      target_id: null,
      new_name: editedName,
      sort_order: [],
      data: {
        level: "model",
      },
    };

    try {
      const response = await editModel(payload).unwrap();
      toast.success(response.message);
    } catch (err) {
      console.error("Rename failed:", err);
    }

    setModelData(updated);
    dispatch(setSelectedItem(null));
    dispatch(
      setStructure({
        ...structure,
        model: {},
        aggregate: {},
        child: {},
        subChild: {},
      })
    );
    dispatch(
      setOperationByLevel({
        level: "model",
        operation: "isEditable",
        value: false,
      })
    );
  };

  const handleSortDragStart = (e: React.DragEvent, index: number) => {
    console.log(e, "start");
    setDraggedIndex(index);
  };
  const handleSortDragOver = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;
    const updated = [...modelData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    const modelIds = updated.map((model) => model.model_id);
    setSortedArray(modelIds);
    setModelData(updated);
    setDraggedIndex(targetIndex);
  };
  const handleSortDrop = () => {
    setDraggedIndex(null);
  };

  const handleSortSave = async () => {
    dispatch(
      setOperationByLevel({
        level: "model",
        operation: "isSortable",
        value: false,
      })
    );

    try {
      const res = await sortModel({
        div_id: div_id, // Division ID
        emission_id: emission_id, // Emission ID
        app_id: app_id, // App ID whose models will be sorted
        model_id: null, // Not required for model-level sort
        target_id: null, // Not required
        new_name: null, // Not required
        sort_order: sortedArray, // Model IDs to sort in desired order
        data: {
          level: "model", // level
        },
      }).unwrap();
      toast.success(res.message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="relative">
      <Accordion
        type="single"
        collapsible
        onValueChange={handleAccordionToggle}
        value={openModel}
      >
        {modelData?.map((model: ModelType, idx: number) => {
          const val = `model-${model.model_id}`;
          const isOpen = openModel === val;
          const isSel = selectedItem?.model_id === model.model_id;

          return (
            <AccordionItem
              key={model.model_id}
              value={val}
              className="border-none"
            >
              <Menu
                selectedItem={model}
                allowedOperations={allowedModelOperations}
                enabledOperations={enabledModelOperations}
                level="model"
              >
                <Sort
                  index={idx}
                  isSortable={isSortable}
                  onDragStart={handleSortDragStart}
                  onDragOver={handleSortDragOver}
                  onDrop={handleSortDrop}
                  className={`px-2.5 rounded-sm hover:bg-accent ${
                    isSortable ? "cursor-move" : "cursor-pointer"
                  } ${isCut && isSel ? "text-border" : ""}`}
                  onContextMenu={() => {
                    dispatch(setSelectedItem(model));
                    dispatch(setSelectedLevel("model"));
                    dispatch(setStructure({ ...structure, model }));
                  }}
                >
                  {isEditable && isSel ? (
                    <div className="flex items-center gap-2 py-1.5">
                      <Edit
                        isSelected={isSel}
                        item={model}
                        labelKey="model_name"
                        editedName={editedName}
                        setEditedName={setEditedName}
                        onSave={handleEditSubmit}
                        iconBefore=""
                      />
                    </div>
                  ) : (
                    <AccordionTrigger
                      className={`justify-start items-center gap-2 text-md no-underline hover:no-underline [&>svg:last-child]:hidden m-0 py-1.5 ${
                        isAnyOperationActive
                          ? "opacity-85 cursor-not-allowed"
                          : "cursor-pointer"
                      }`}
                      onClick={() => handleAccordionToggle(val)}
                    >
                      {isOpen ? (
                        <CircleMinus className="w-[19px] text-secondary" />
                      ) : (
                        <CirclePlus className="w-[19px] text-gray-800" />
                      )}
                      <p
                        className={`text-md ${
                          isOpen ? "font-bold" : "font-normal"
                        }`}
                      >
                        {model.model_name}
                      </p>
                    </AccordionTrigger>
                  )}
                </Sort>
              </Menu>

              <AccordionContent
                className={`p-0 m-0 ml-3 ${
                  isCut && isSel ? "text-border" : ""
                }`}
              >
                <Aggregate
                  aggregateApiData={aggregates}
                  div_id={div_id}
                  emission_id={emission_id}
                  app_id={app_id}
                  model_id={model.model_id}
                  isLoading={isAggregatesLoading}
                />
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      {isSortable && (
        <div className="pl-7">
          <Button
            variant="link"
            size="sm"
            className="text-xs"
            onClick={handleSortSave}
          >
            Save
          </Button>
        </div>
      )}

      {/* Operation Components */}
      <Cut defaultEnabledOps={defaultEnabledOps} level="model" />
      <CreateStructure />
      <BulkUpload
        level="model"
        title="Upload Parts Data"
        onSubmit={(file) => {
          console.log("Uploaded file:", file);
        }}
      />
    </div>
  );
};

export default Model;
