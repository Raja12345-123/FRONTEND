import { useEffect, useState } from "react";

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
// import BulkUpload from "../../menu/components/bulkDownload";
// import CreateStructure from "../../menu/components/createStructure";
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
import ChildAggregates from "../childAggregates";
import {
  useEditModelMutation,
  usePostShopManualsMutation,
} from "@/redux/slice/api/service/serviceApiSlice";
import toast from "react-hot-toast";
import CreateContent from "../../menu/components/createContent";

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
  "isCreateContent",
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

interface AggregateType {
  aggregate_id: number;
  aggregate_name: string;
}

interface AggregateProps {
  aggregateApiData: AggregateType[];
  div_id: number;
  emission_id: number;
  app_id: number;
  model_id: number;
  isLoading: boolean;
}

const Aggregate = ({
  aggregateApiData,
  div_id,
  emission_id,
  app_id,
  model_id,
  isLoading,
}: AggregateProps) => {
  const dispatch = useDispatch();
  const {
    operationsByLevel,
    selectedItem,
    structure,
    enabledOperationsByLevel,
  } = useSelector((state: RootState) => state.service);

  const aggregateOps = operationsByLevel.aggregate;
  const isEditable = aggregateOps.isEditable;
  const isSortable = aggregateOps.isSortable ?? false;
  const isCut = aggregateOps.isCut;
  const isCreateContent = aggregateOps.isCreateContent;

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

  const [openAggregate, setOpenAggregate] = useState<string>("");
  const [aggregateData, setAggregateData] = useState<AggregateType[]>([]);
  const [childAggregates, setChildAggregates] = useState<any[]>([]);
  const [pdfFile, setPdfFile] = useState<any>(null);
  const [editedName, setEditedName] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const [getShopManuals, { isLoading: isLoadingManuals }] =
    usePostShopManualsMutation();
  const [editModel] = useEditModelMutation();

  useEffect(() => {
    setAggregateData(aggregateApiData);
  }, [aggregateApiData]);

  const handleAccordionToggle = async (val?: string) => {
    if (isAnyOperationActive) return;
    if (!isEditable) {
      setOpenAggregate(val || "");
    }
    if (val) {
      const id = Number(val.replace("aggregate-", ""));
      if (id) {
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
            setChildAggregates([]);
          } else {
            // Show child aggregates
            setChildAggregates(manuals);
            setPdfFile(null);
          }
        } catch {
          setChildAggregates([]);
        }
      }
      const selectedAggregate = aggregateData.find(
        (a: AggregateType) => a.aggregate_id === id
      );

      if (selectedAggregate) {
        dispatch(setSelectedItem(selectedAggregate));
        dispatch(setSelectedLevel("aggregate"));
        dispatch(
          setStructure({ ...structure, aggregate: { ...selectedAggregate } })
        );
      }
    } else {
      dispatch(setSelectedItem(null));
      dispatch(setSelectedLevel("model"));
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

  // Loading
  if (isLoading)
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">Loading...</p>{" "}
      </div>
    );
  // No data
  if (!aggregateApiData.length)
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">No Aggregate Found!</p>{" "}
      </div>
    );

  const handleEditSubmit = async () => {
    const updated = aggregateData.map((aggregate: AggregateType) =>
      aggregate.aggregate_id === selectedItem.aggregate_id
        ? { ...aggregate, aggregate_name: editedName }
        : aggregate
    );

    const payload = {
      div_id: div_id,
      emission_id: emission_id,
      app_id: app_id,
      model_id: model_id, // Required at non-model levels
      source_id: selectedItem.aggregate_id, // Aggregate shop_id to rename
      target_id: null,
      new_name: editedName, // New aggregate name
      sort_order: [],
      data: {
        level: "aggregates",
      },
    };

    try {
      const response = await editModel(payload).unwrap();
      toast.success(response.message);
    } catch (err) {
      console.error("Rename failed:", err);
    }

    setAggregateData(updated);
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
        level: "aggregate",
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

    const updated = [...aggregateData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setAggregateData(updated);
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
        value={openAggregate}
      >
        {aggregateData?.map((aggregate: AggregateType, idx: number) => {
          const val = `aggregate-${aggregate.aggregate_id}`;
          const isOpen = openAggregate === val;
          const isSel = selectedItem?.aggregate_id === aggregate.aggregate_id;

          return (
            <AccordionItem
              key={aggregate.aggregate_id}
              value={val}
              className="border-none"
            >
              <Menu
                selectedItem={aggregate}
                allowedOperations={allowedAggregateOperations}
                enabledOperations={enabledAggregateOperations}
                level="aggregate"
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
                        labelKey="aggregate_name"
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
                        {aggregate.aggregate_name}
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
                {isLoadingManuals ? (
                  <div className="px-2">
                    <p className="text-xs text-gray-600 italics">Loading...</p>{" "}
                  </div>
                ) : childAggregates && childAggregates.length > 0 ? (
                  <ChildAggregates
                    childAggregateApiData={childAggregates}
                    div_id={div_id}
                    emission_id={emission_id}
                    app_id={app_id}
                    model_id={model_id}
                  />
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
                      No child Aggregate Found!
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
      {isCreateContent && <CreateContent isCreateContent={isCreateContent} />}
      {/* <CreateStructure />
      <BulkUpload /> */}
    </div>
  );
};

export default Aggregate;
