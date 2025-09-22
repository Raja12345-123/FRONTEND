import { useState } from "react";

//Icons
import { CircleMinus, CirclePlus } from "lucide-react";

//Ui Components
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

//Global Components
import Menu from "@/components/core/structure/component/menu";

//Components
import BulkUpload from "../../menuOptions/bulkUpload";
import CreateStructure from "../../menuOptions/createStructure";
import Edit from "../../menuOptions/edit";
import Sort from "../../menuOptions/sort";
import Dtc from "../dtc";

//Redux
import {
  setIsEditable,
  setIsSortable,
  setSelectedLevel,
} from "@/redux/slice/state/diagnostic/diagnosticSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

const initialDataSetData = [
  { id: 1, data_set_name: "Data Set 1" },
  { id: 2, data_set_name: "Data Set 2" },
  { id: 3, data_set_name: "Data Set 3" },
];

const DataSet = () => {
  const dispatch = useDispatch();
  const { isEditable, isSortable, isCut } = useSelector(
    (state: RootState) => state.diagnostic
  );

  const [openDataSet, setOpenDataSet] = useState<string>("");
  const [dataSetData, setDataSetData] = useState(initialDataSetData);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [editedName, setEditedName] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleToggle = (val?: string) => {
    if (!isEditable) {
      setOpenDataSet(val || "");
    }
  };

  const onSave = () => {
    const updated = dataSetData.map((d) =>
      d.id === selectedItem.id ? { ...d, data_set_name: editedName } : d
    );
    setDataSetData(updated);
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

    const updated = [...dataSetData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setDataSetData(updated);
    setDraggedIndex(targetIndex);
  };

  const onDrop = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="relative">
      <Accordion
        type="single"
        collapsible
        onValueChange={handleToggle}
        value={openDataSet}
      >
        {dataSetData.map((ds, idx) => {
          const val = `data-set-${ds.id}`;
          const isOpen = openDataSet === val;
          const isSel = selectedItem?.id === ds.id;

          return (
            <AccordionItem key={ds.id} value={val} className="border-none">
              <Menu selectedItem={ds}>
                <Sort
                  index={idx}
                  isSortable={isSortable}
                  onDragStart={onDragStart}
                  onDragOver={onDragOver}
                  onDrop={onDrop}
                  className={`px-2 ${
                    isSortable ? "cursor-move" : "cursor-pointer"
                  } ${isCut && isSel ? "text-border" : ""}`}
                  onContextMenu={() => {
                    dispatch(setSelectedLevel("dataSet"));
                    setSelectedItem(ds); // ✅ Mark this row as selected
                  }}
                >
                  {isEditable && isSel ? (
                    // ✅ render Edit OUTSIDE AccordionTrigger
                    <div className="flex items-center gap-2 py-1.5">
                      <Edit
                        isSelected={isSel}
                        item={ds}
                        labelKey="data_set_name"
                        editedName={editedName}
                        setEditedName={setEditedName}
                        onSave={onSave}
                        iconBefore={
                          isOpen ? (
                            <CircleMinus className="w-4 text-secondary" />
                          ) : (
                            <CirclePlus className="w-4 text-secondary" />
                          )
                        }
                      />
                    </div>
                  ) : (
                    <AccordionTrigger
                      className="justify-start items-center gap-2 text-md no-underline hover:no-underline cursor-pointer [&>svg:last-child]:hidden m-0 py-1.5"
                      onClick={() => handleToggle(val)}
                    >
                      {isOpen ? (
                        <CircleMinus className="w-4 text-secondary" />
                      ) : (
                        <CirclePlus className="w-4 text-secondary" />
                      )}
                      <span>{ds.data_set_name}</span>
                    </AccordionTrigger>
                  )}
                </Sort>
              </Menu>

              <AccordionContent
                className={`p-0 m-0 ml-3 ${
                  isCut && isSel ? "text-border" : ""
                }`}
              >
                <Dtc />
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
      {isSortable && (
        <div className="pl-7 mt-2">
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
      <CreateStructure />
      <BulkUpload
        title="Upload Diagnostic Data"
        onSubmit={(file) => {
          console.log("Uploaded file:", file);
        }}
      />
    </div>
  );
};

export default DataSet;
