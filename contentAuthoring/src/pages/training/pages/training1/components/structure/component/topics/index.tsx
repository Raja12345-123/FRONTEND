import { useEffect, useState } from "react";

// UI Components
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
  setVideos,
} from "@/redux/slice/state/training/trainingSlice";
import { OperationFlags } from "@/redux/slice/state/parts/types";
import { RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from "react-redux";
import { useGetTrainingVideosMutation } from "@/redux/slice/api/training/trainingApiSlice";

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

const Topics = ({ topicsApiData, app_id, model_id, isLoading }: any) => {
  const dispatch = useDispatch();

  const {
    operationsByLevel,
    selectedItem,
    structure,
    enabledOperationsByLevel,
  } = useSelector((state: RootState) => state.training);

  const topicOps = operationsByLevel.topic;
  const isEditable = topicOps.isEditable;
  const isSortable = topicOps.isSortable ?? false;
  const isCut = topicOps.isCut;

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

  const [topicData, setTopicData] = useState<any[]>([]);
  const [editedName, setEditedName] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const [getVideos] = useGetTrainingVideosMutation();

  useEffect(() => {
    if (topicsApiData && topicsApiData.length > 0) setTopicData(topicsApiData);
  }, [topicsApiData]);

  // handleTopics
  const handleTopics = async (val?: string) => {
    if (isAnyOperationActive) return;

    if (val) {
      const id = Number(val.replace("topic-", ""));
      if (id) {
        const res = await getVideos({
          app_id: app_id,
          mode_id: model_id,
          topic_id: id,
          page: 1,
          limit: 10,
        }).unwrap();

        if (res?.data) {
          dispatch(setVideos(res.data));
        }
      }
      const selectedTopic = topicData.find((m: any) => m.tid === id);
      if (selectedTopic) {
        dispatch(setSelectedItem(selectedTopic));
        dispatch(setSelectedLevel("topic"));
        dispatch(setStructure({ ...structure, topic: { ...selectedTopic } }));
      }
    } else {
      dispatch(setSelectedLevel("model"));
      dispatch(
        setStructure({
          ...structure,
          model: {},
          topic: {},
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
  if (!topicsApiData.length)
    return (
      <div className="px-2">
        <p className="text-xs text-gray-600 italics">No Topics Found!</p>{" "}
      </div>
    );

  const handleEditSubmit = () => {
    const updated = topicData.map((topic: any) =>
      topic.tid === selectedItem.tid
        ? { ...topic, topic_name: editedName }
        : topic
    );
    setTopicData(updated);
    dispatch(setSelectedItem(null));
    dispatch(
      setStructure({
        ...structure,
        model: {},
        topic: {},
      })
    );
    dispatch(
      setOperationByLevel({
        level: "topic",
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
    const updated = [...topicData];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    setTopicData(updated);
    setDraggedIndex(targetIndex);
  };
  const handleSortDrop = () => {
    setDraggedIndex(null);
  };

  return (
    <div className="relative">
      <div>
        {topicData?.map((topic: any, idx: number) => {
          const val = `topic-${topic.tid}`;
          const isSel = selectedItem?.tid === topic.tid;

          return (
            <div key={topic.tid} className="border-none">
              <Menu
                selectedItem={topic}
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
                    dispatch(setSelectedItem(topic));
                    dispatch(setSelectedLevel("model"));
                    dispatch(setStructure({ ...structure }));
                  }}
                >
                  {isEditable && isSel ? (
                    <div className="flex items-center gap-2 py-1.5">
                      <Edit
                        isSelected={isSel}
                        item={topic}
                        labelKey="topic_name"
                        editedName={editedName}
                        setEditedName={setEditedName}
                        onSave={handleEditSubmit}
                        iconBefore=""
                      />
                    </div>
                  ) : (
                    <div
                      className={`justify-start items-center gap-2 text-md no-underline hover:no-underline [&>svg:last-child]:hidden m-0 py-1.5 ${
                        isAnyOperationActive
                          ? "opacity-85 cursor-not-allowed"
                          : "cursor-pointer"
                      }`}
                      onClick={() => handleTopics(val)}
                    >
                      {topic.topic_name}
                    </div>
                  )}
                </Sort>
              </Menu>
            </div>
          );
        })}
      </div>

      {isSortable && (
        <div className="pl-7">
          <Button
            variant="link"
            size="sm"
            className="text-xs"
            onClick={() =>
              dispatch(
                setOperationByLevel({
                  level: "topic",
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
      <BulkUpload level="model" title="Upload Parts Data" />
    </div>
  );
};

export default Topics;
