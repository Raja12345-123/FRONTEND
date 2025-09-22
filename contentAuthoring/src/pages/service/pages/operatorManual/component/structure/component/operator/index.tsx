import { useState } from "react";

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
import Cut from "../../../menu/component/cut";
import Edit from "../../../menu/component/edit";
import Sort from "../../../menu/component/sort";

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
import OperatorDescription from "../operatorDescription";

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
const initialModelData = [
  { operator_id: 1, operator_name: "operator 1" },
  { operator_id: 2, operator_name: "operator 2" },
  { operator_id: 3, operator_name: "operator 3" },
];

const Operator = () => {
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

  const [openModel, setOpenModel] = useState<string>("");
  const [modelData, setModelData] = useState(initialModelData);
  const [editedName, setEditedName] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // Accordion toggle
  const handleAccordionToggle = (val?: string) => {
    if (isAnyOperationActive) return;

    if (!isEditable) setOpenModel(val || "");

    if (val) {
      const id = Number(val.replace("model-", ""));
      const selectedModel = modelData.find((m) => m.operator_id === id);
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

  const handleEditSubmit = () => {
    const updated = modelData.map((model) =>
      model.operator_id === selectedItem.model_id
        ? { ...model, model_name: editedName }
        : model
    );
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
  const handleSortDrop = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="relative">
      <Accordion
        type="single"
        collapsible
        onValueChange={handleAccordionToggle}
        value={openModel}
      >
        {modelData.map((model, idx) => {
          const val = `model-${model.operator_id}`;
          const isOpen = openModel === val;
          const isSel = selectedItem?.model_id === model.operator_id;

          return (
            <AccordionItem
              key={model.operator_id}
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
                        labelKey="operator_name"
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
                        {model.operator_name}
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
                <OperatorDescription />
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

export default Operator;
