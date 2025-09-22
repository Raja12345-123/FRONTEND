import { useEffect, useState, useCallback } from "react";

// Icons
import { CircleMinus, CirclePlus } from "lucide-react";

// UI Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

// Components
import Menu from "../../../menu";
import BulkUpload from "../../../menu/component/bulkUpload";
import CreateStructure from "../../../menu/component/createStructure";
import Edit from "../../../menu/component/edit";
import Sort from "../../../menu/component/sort";

// Redux
import {
  setOperationByLevel,
  setSelectedItem,
  setSelectedLevel,
  setStructure,
} from "@/redux/slice/state/training/trainingSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";

// API
import { useGetTopicsMutation } from "@/redux/slice/api/training/trainingApiSlice";

// Types
import { OperationFlags } from "@/redux/slice/state/parts/types";
import Topics from "../topics";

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

// Types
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

const Model = ({ modelsData, app_id, isLoading }: ModelProps) => {
  const dispatch = useDispatch();
  const {
    operationsByLevel,
    selectedItem,
    structure,
    enabledOperationsByLevel,
  } = useSelector((state: RootState) => state.training);

  const modelOps = operationsByLevel.model;
  const isEditable = modelOps.isEditable;
  const isSortable = modelOps.isSortable ?? false;
  const isCut = modelOps.isCut;
  const enabledModelOperations = enabledOperationsByLevel.model?.length
    ? enabledOperationsByLevel.model
    : defaultEnabledOps;

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([key, value]) =>
          value === true &&
          !["isCut", "isCopy", "isMove", "isPaste"].includes(key)
      )
  );

  const [getTopics, { data: topicsResponse, isLoading: isTopicsLoading }] =
    useGetTopicsMutation();
  const topics = topicsResponse?.data ?? [];

  const [openModel, setOpenModel] = useState<string>("");
  const [modelData, setModelData] = useState<ModelType[]>([]);
  const [editedName, setEditedName] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  useEffect(() => {
    setModelData(modelsData);
  }, [modelsData]);

  const resetStructure = () => {
    dispatch(
      setStructure({
        ...structure,
        model: {},
        topic: {},
      })
    );
  };

  const handleAccordionToggle = useCallback(
    async (val?: string) => {
      if (isAnyOperationActive) return;

      if (!isEditable) setOpenModel(val || "");

      if (val) {
        const model_id = Number(val.replace("model-", ""));
        const model = modelData.find((m) => m.model_id === model_id);

        if (model) {
          await getTopics({ app_id, model_id }).unwrap();
          dispatch(setSelectedItem(model));
          dispatch(setSelectedLevel("model"));
          dispatch(
            setStructure({
              ...structure,
              model,
              topic: undefined,
            })
          );
        }
      } else {
        dispatch(setSelectedLevel("application"));
        resetStructure();
      }
    },
    [isAnyOperationActive, isEditable, modelData, getTopics, app_id, structure]
  );

  const handleEditSubmit = () => {
    setModelData((prev) =>
      prev.map((model) =>
        model.model_id === selectedItem.model_id
          ? { ...model, model_name: editedName }
          : model
      )
    );
    dispatch(setSelectedItem(null));
    resetStructure();
    dispatch(
      setOperationByLevel({
        level: "model",
        operation: "isEditable",
        value: false,
      })
    );
  };

  const handleSortDragStart = (e: React.DragEvent, index: number) => {
    console.log(e);
    setDraggedIndex(index);
  };

  const handleSortDragOver = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const updated = [...modelData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setModelData(updated);
    setDraggedIndex(targetIndex);
  };

  const handleSortDrop = () => setDraggedIndex(null);

  if (isLoading)
    return <p className="text-xs px-2 text-gray-600 italic">Loading...</p>;
  if (!modelData.length)
    return <p className="text-xs px-2 text-gray-600 italic">No Model Found!</p>;

  return (
    <div className="relative">
      <Accordion
        type="single"
        collapsible
        onValueChange={handleAccordionToggle}
        value={openModel}
      >
        {modelData.map((model, idx) => {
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
                    dispatch(
                      setStructure({
                        ...structure,
                        model,
                        topic: undefined,
                      })
                    );
                  }}
                >
                  {isEditable && isSel ? (
                    <Edit
                      isSelected={isSel}
                      item={model}
                      labelKey="model_name"
                      editedName={editedName}
                      setEditedName={setEditedName}
                      onSave={handleEditSubmit}
                      iconBefore=""
                    />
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
                <Topics
                  topicsApiData={topics}
                  app_id={app_id}
                  model_id={model.model_id}
                  isLoading={isTopicsLoading}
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
            onClick={() =>
              dispatch(
                setOperationByLevel({
                  level: "model",
                  operation: "isSortable",
                  value: false,
                })
              )
            }
          >
            Save
          </Button>
        </div>
      )}

      {/* Operation Components */}

      <CreateStructure />
      <BulkUpload
        level="model"
        title="Upload Parts Data"
        
      />
    </div>
  );
};

export default Model;
