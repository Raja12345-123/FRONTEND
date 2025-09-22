import { useState } from "react";

// Global Components
import Menu from "../../../menu";

// Components
import BulkUpload from "../../../menu/component/bulkUpload";
import CreateStructure from "../../../menu/component/createStructure";
import Edit from "../../../menu/component/edit";
import Sort from "../../../menu/component/sort";
import HotSpotAudit from "@/pages/parts/components/hotSpotAudit";

// UI Components
import { Button } from "@/components/ui/button";

// Redux
import {
  setOperationByLevel,
  setStructure,
  setSelectedItem,
  setIsAssembly,
  setSelectedLevel,
} from "@/redux/slice/state/service/serviceSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

// Types
import { OperationFlags } from "@/redux/slice/state/service/types";

// ✅ Level-specific operations
const allowedAssemblyOperations: (keyof OperationFlags)[] = [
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
  "isHotSpotAudit",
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
  "isHotSpotAudit",
];

const initialAssemblyData = [
  {
    OperatorDescription_id: 1,
    OperatorDescription_name: "OperatorDescription 1",
  },
  {
    OperatorDescription_id: 2,
    OperatorDescription_name: "OperatorDescription 2",
  },
  {
    OperatorDescription_id: 3,
    OperatorDescription_name: "OperatorDescription 3",
  },
];

const OperatorDescription = () => {
  const dispatch = useDispatch();
  const {
    operationsByLevel,
    selectedItem,
    structure,
    enabledOperationsByLevel,
  } = useSelector((state: RootState) => state.service);

  const assemblyOps = operationsByLevel.subChild;
  const isEditable = assemblyOps.isEditable;
  const isSortable = assemblyOps.isSortable ?? false;
  const isCut = assemblyOps.isCut;

  const enabledAssemblyOperations =
    enabledOperationsByLevel.assembly?.length > 0
      ? enabledOperationsByLevel.assembly
      : defaultEnabledOps;

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true && opKey !== "isCopy" && opKey !== "isCut"
      )
  );

  const [assemblyData, setAssemblyData] = useState(initialAssemblyData);
  const [editedName, setEditedName] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleClick = (assembly: any) => {
    if (isAnyOperationActive) return;

    dispatch(setSelectedItem(assembly));
    dispatch(
      setStructure({
        ...structure,
      })
    );
    dispatch(setSelectedLevel("subChild"));
    dispatch(setIsAssembly(true));
  };

  const onSave = () => {
    const updated = assemblyData.map((assembly) =>
      assembly.OperatorDescription_id === selectedItem?.assembly_id
        ? { ...assembly, assembly_name: editedName }
        : assembly
    );
    setAssemblyData(updated);
    dispatch(
      setOperationByLevel({
        level: "subChild",
        operation: "isEditable",
        value: false,
      })
    );
  };

  const onDragStart = (e: React.DragEvent, index: number) => {
    console.log(e);
    setDraggedIndex(index);
  };

  const onDragOver = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const updated = [...assemblyData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setAssemblyData(updated);
    setDraggedIndex(targetIndex);
  };

  const onDrop = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="relative flex flex-col">
      <ul className="pl-7 m-0 list-none">
        {assemblyData.map((assembly, idx) => {
          const isSel =
            selectedItem?.assembly_id === assembly.OperatorDescription_id;

          return (
            <Menu
              selectedItem={assembly}
              key={assembly.OperatorDescription_id}
              allowedOperations={allowedAssemblyOperations}
              enabledOperations={enabledAssemblyOperations}
              level="subChild"
            >
              <Sort
                index={idx}
                isSortable={isSortable}
                onDragStart={onDragStart}
                onDragOver={onDragOver}
                onDrop={onDrop}
                className={`text-sm/7 mb-0.5 px-2 w-full rounded-sm hover:bg-accent ${
                  isSortable ? "cursor-move" : "cursor-pointer"
                } ${isCut && isSel ? "text-border" : ""}`}
                onContextMenu={() => {
                  dispatch(setSelectedItem(assembly));
                  dispatch(setSelectedLevel("subChild"));
                  dispatch(
                    setStructure({
                      ...structure,
                      subChild: { ...assembly },
                    })
                  );
                }}
              >
                {isEditable && isSel ? (
                  <div className="flex items-center gap-2 py-1">
                    <Edit
                      isSelected={isSel}
                      item={assembly}
                      labelKey="OperatorDescription_name"
                      editedName={editedName}
                      setEditedName={setEditedName}
                      onSave={onSave}
                      iconBefore={null}
                    />
                  </div>
                ) : (
                  <div
                    className={`justify-start items-center gap-2 text-md no-underline hover:no-underline [&>svg:last-child]:hidden m-0 ${
                      isAnyOperationActive
                        ? "opacity-85 cursor-not-allowed"
                        : "cursor-pointer"
                    }`}
                    onClick={() => handleClick(assembly)}
                  >
                    <p className={`text-md ${isSel ? "font-bold" : ""}`}>
                      {assembly.OperatorDescription_name}
                    </p>
                  </div>
                )}
              </Sort>
            </Menu>
          );
        })}
      </ul>

      {isSortable && (
        <div className="pl-7 m-0">
          <Button
            variant="link"
            size="sm"
            className="text-xs"
            onClick={() =>
              dispatch(
                setOperationByLevel({
                  level: "subChild",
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

      {/* <Cut defaultEnabledOps={defaultEnabledOps} level="assembly" /> */}
      <HotSpotAudit />
      <CreateStructure />
      <BulkUpload
        level="assembly"
        title="Upload Assembly Data"
        onSubmit={(file) => {
          console.log("Uploaded file:", file);
        }}
      />
    </div>
  );
};

export default OperatorDescription;
