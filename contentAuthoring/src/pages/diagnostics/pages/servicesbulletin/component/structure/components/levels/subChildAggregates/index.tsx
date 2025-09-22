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

// Global Components
import Menu from "../../menu";

// Components
import BulkUpload from "../../menu/components/bulkUpload";
import CreateStructure from "../../menu/components/createStructure";
import Edit from "../../menu/components/edit";
import Sort from "../../menu/components/sort";

// Redux
import {
  setOperationByLevel,
  setStructure,
  setSelectedItem,
  setSelectedLevel,
  setPdf,
} from "@/redux/slice/state/service/serviceSlice";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";

// Types
import { OperationFlags } from "@/redux/slice/state/service/types";

import {
  useEditModelMutation,
  usePostShopManualsMutation,
} from "@/redux/slice/api/service/serviceApiSlice";
import toast from "react-hot-toast";
import { Manual } from "@/redux/slice/api/service/types";

// ✅ Level-specific operations
const allowedAggregateOperations: (keyof OperationFlags)[] = [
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
  "isCreateContent",
];

// const initialAggregateData = [
//   {
//     aggregate_id: 1,
//     aggregate_name: "00-GENERAL INFORMATION",
//   },
//   {
//     aggregate_id: 3,
//     aggregate_name: "02-ENGINE",
//   },
//   {
//     aggregate_id: 27,
//     aggregate_name: "02-ENGINE VIDEOS",
//   },
// ];

const SubChildAggregate = ({
  subChildAggregateApiData,
  div_id,
  emission_id,
  app_id,
  model_id,
}: any) => {
  const dispatch = useDispatch();
  const {
    operationsByLevel,
    selectedItem,
    structure,
    enabledOperationsByLevel,
  } = useSelector((state: RootState) => state.service);

  const aggregateOps = operationsByLevel.subChild;
  const isEditable = aggregateOps.isEditable;
  const isSortable = aggregateOps.isSortable ?? false;
  const isCut = aggregateOps.isCut;

  const enabledAggregateOperations =
    enabledOperationsByLevel.aggregate?.length > 0
      ? enabledOperationsByLevel.aggregate
      : defaultEnabledOps;

  const isAnyOperationActive = Object.values(operationsByLevel).some(
    (levelOps) =>
      Object.entries(levelOps).some(
        ([opKey, opValue]) =>
          opValue === true && opKey !== "isCopy" && opKey !== "isCut"
      )
  );

  const [openSubChildAggregate, setOpenSubChildAggregate] =
    useState<string>("");
  const [subChildAggregate, setSubChildAggregate] = useState(
    subChildAggregateApiData
  );
  const [editedName, setEditedName] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [subSubChildAggregatesData, setSubSubChildAggregatesData] = useState<
    Manual[]
  >([]);
  const [pdfFile, setPdfFile] = useState<any>(null);

  const [editModel] = useEditModelMutation();
  const [getShopManuals, { isLoading: isLoadingSubSubChild }] =
    usePostShopManualsMutation();

  console.log(subSubChildAggregatesData);
  const handleAccordionToggle = async (val?: string) => {
    if (isAnyOperationActive) return;
    if (!isEditable) {
      setOpenSubChildAggregate(val || "");
    }
    if (val) {
      const id = Number(val.replace("subChild-", ""));

      try {
        const res = await getShopManuals({
          div_id: div_id,
          emission_id: emission_id,
          app_id: app_id,
          model_id: model_id,
          parent_shop_id: id,
        }); // Fetch if not cached

        const manuals = res.data?.manuals;

        if (!manuals || manuals.length === 0) return;

        const hasLeaf = manuals.some((item: any) => item.is_leaf);
        const hasChildren = manuals.some((item: any) => !item.is_leaf);

        if (hasLeaf && !hasChildren) {
          // Only PDFs, render first one or allow multiple
          const pdf = manuals.find((m: any) => m.signed_pdf_url);
          setPdfFile(pdf);
          setSubSubChildAggregatesData([]);
        } else {
          // Show child aggregates
          setSubSubChildAggregatesData(manuals);
          setPdfFile(null);
        }
      } catch {
        setSubSubChildAggregatesData([]);
      }
      const selectedAggregate = subChildAggregate.find(
        (a: any) => a.shop_id === id
      );

      if (selectedAggregate) {
        dispatch(setSelectedItem(selectedAggregate));
        dispatch(setSelectedLevel("subChild"));
        dispatch(
          setStructure({ ...structure, aggregate: { ...selectedAggregate } })
        );
      }
    } else {
      dispatch(setSelectedItem(null));
      dispatch(setSelectedLevel("child"));
      dispatch(
        setStructure({
          ...structure,
          aggregate: {},
          child: {},
          subChild: {},
        })
      );
    }
  };

  const handleEditSubmit = async () => {
    const updated = subChildAggregate.map((aggregate: any) =>
      aggregate.shop_id === selectedItem.shop_id
        ? { ...aggregate, agg_name: editedName }
        : aggregate
    );
    const payload = {
      div_id: div_id,
      emission_id: emission_id,
      app_id: app_id,
      model_id: model_id,
      source_id: selectedItem.aggregate_id, // shop_id of the sub-child to rename
      target_id: null,
      new_name: editedName, // New sub-child name
      sort_order: [],
      data: {
        level: "sub_child",
      },
    };
    try {
      const response = await editModel(payload).unwrap();
      toast.success(response.message);
    } catch (err) {
      console.error("Rename failed:", err);
    }
    setSubChildAggregate(updated);
    dispatch(
      setStructure({
        ...structure,
        aggregate: {},
        child: {},
        subChild: {},
      })
    );
    dispatch(
      setOperationByLevel({
        level: "subChild",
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

    const updated = [...subChildAggregate];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setSubChildAggregate(updated);
    setDraggedIndex(targetIndex);
  };

  const handleSortDrop = () => {
    setDraggedIndex(null);
  };
  const handlePdf = () => {
    if (pdfFile) {
      dispatch(setPdf(pdfFile));
    } else {
      console.warn("PDF file is missing or invalid.");
    }
  };

  return (
    <div className="relative">
      <Accordion
        type="single"
        collapsible
        onValueChange={handleAccordionToggle}
        value={openSubChildAggregate}
      >
        {subChildAggregate.map((aggregate: any, idx: number) => {
          const val = `subChild-${aggregate.shop_id}`;
          const isOpen = openSubChildAggregate === val;
          const isSel = selectedItem?.shop_id === aggregate.shop_id;

          return (
            <AccordionItem
              key={aggregate.shop_id}
              value={val}
              className="border-none"
            >
              <Menu
                selectedItem={aggregate}
                allowedOperations={allowedAggregateOperations}
                enabledOperations={enabledAggregateOperations}
                level="subChild"
              >
                <Sort
                  index={idx}
                  isSortable={isSortable}
                  onDragStart={handleSortDragStart}
                  onDragOver={handleSortDragOver}
                  onDrop={handleSortDrop}
                  className={`px-3 rounded-sm hover:bg-accent ${
                    isSortable ? "cursor-move" : "cursor-pointer"
                  } ${isCut && isSel ? "text-border" : ""}`}
                  onContextMenu={() => {
                    dispatch(setSelectedItem(aggregate));
                    dispatch(setSelectedLevel("aggregate"));
                    dispatch(
                      setStructure({
                        ...structure,
                        aggregate: { ...aggregate },
                      })
                    );
                  }}
                >
                  {isEditable && isSel ? (
                    <div className="flex items-center gap-2 py-1.5">
                      <Edit
                        isSelected={isSel}
                        item={aggregate}
                        labelKey="agg_name"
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
                        <CircleMinus className="w-[18px] text-secondary" />
                      ) : (
                        <CirclePlus className="w-[18px] text-gray-800" />
                      )}
                      <p
                        className={`text-md ${
                          isOpen ? "font-bold" : "font-normal"
                        }`}
                      >
                        {aggregate.agg_name}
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
                {isLoadingSubSubChild ? (
                  <div className="px-2">
                    <p className="text-xs text-gray-600 italics">Loading...</p>{" "}
                  </div>
                ) : subSubChildAggregatesData &&
                  subSubChildAggregatesData.length > 0 ? (
                  // <SubChildAggregate
                  //   subChildAggregateApiData={subSubChildAggregatesData}
                  //   div_id={div_id}
                  //   emission_id={emission_id}
                  //   app_id={app_id}
                  //   model_id={model_id}
                  // />
                  <h1>Sub sub child</h1>
                ) : pdfFile ? (
                  <div
                    key={pdfFile.pdf_file_unique_number}
                    onClick={handlePdf}
                    className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-200 sm:text-xs"
                  >
                    {pdfFile.pdf_file_name}
                  </div>
                ) : (
                  <div className="px-2">
                    <p className="text-xs text-gray-600 italics">
                      No sub sub child Aggregate Found!
                    </p>{" "}
                  </div>
                )}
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
            onClick={() =>
              dispatch(
                setOperationByLevel({
                  level: "aggregate",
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

      <CreateStructure />
      <BulkUpload
        level="aggregate"
        title="Upload Aggregate Data"
        onSubmit={(file) => {
          console.log("Uploaded file:", file);
        }}
      />
    </div>
  );
};

export default SubChildAggregate;
