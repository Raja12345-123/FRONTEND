import { useState } from "react";

// Global Components
import Menu from "@/components/core/structure/component/menu";

//Components
import Sort from "../../menuOptions/sort";
import Edit from "../../menuOptions/edit";

//UI Components
import { Button } from "@/components/ui/button";

//Redux
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store/store";
import {
  setSelectedLevel,
  setIsEditable,
  setIsSortable,
} from "@/redux/slice/state/diagnostic/diagnosticSlice";

const initialDtcData = [
  { id: 1, dtc_name: "DTC 1" },
  { id: 2, dtc_name: "DTC 2" },
  { id: 3, dtc_name: "DTC 3" },
];

const Dtc = () => {
  const dispatch = useDispatch();
  const { isEditable, isSortable, isCut } = useSelector(
    (state: RootState) => state.diagnostic
  );

  const [dtcData, setDtcData] = useState(initialDtcData);
  const [editedName, setEditedName] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const onSave = () => {
    const updated = dtcData.map((dtc) =>
      dtc.id === selectedItem?.id ? { ...dtc, dtc_name: editedName } : dtc
    );
    setDtcData(updated);
    setSelectedItem(null);
    dispatch(setIsEditable(false));
  };

  const onDragStart = (e: React.DragEvent, index: number) => {
    console.log(e);
    setDraggedIndex(index);
  };

  const onDragOver = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const updated = [...dtcData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setDtcData(updated);
    setDraggedIndex(targetIndex);
  };

  const onDrop = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="relative flex flex-col">
      <ul className="pl-7 m-0 list-none">
        {dtcData.map((dtc, idx) => {
          const isSel = selectedItem?.id === dtc.id;

          return (
            <Menu selectedItem={dtc} key={dtc.id}>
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
                  dispatch(setSelectedLevel("dtc"));
                  setSelectedItem(dtc);
                }}
              >
                {isSortable && (
                  <span className="text-gray-400 text-lg leading-none select-none">
                    ⋮⋮
                  </span>
                )}

                {isEditable && isSel ? (
                  <div className="flex items-center gap-2 py-1">
                    <Edit
                      isSelected={isSel}
                      item={dtc}
                      labelKey="dtc_name"
                      editedName={editedName}
                      setEditedName={setEditedName}
                      onSave={onSave}
                      iconBefore={null}
                    />
                  </div>
                ) : (
                  <div className={`flex-1 ${isSel ? "font-bold" : ""}`}>
                    {dtc.dtc_name}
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
            onClick={() => dispatch(setIsSortable(false))}
          >
            Save
          </Button>
        </div>
      )}
    </div>
  );
};

export default Dtc;
