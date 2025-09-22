import { useState, useCallback } from "react";
import { useSelector } from "react-redux";

import Header from "./component/header";
import Content from "./component/content";
import VideoModal from "./component/videoModal";

import { RootState } from "@/redux/store/store";
import { TrainingVideo } from "@/redux/slice/api/training/types";

const StructureAttribute = () => {
  const [selectedVideo, setSelectedVideo] = useState<TrainingVideo | null>(
    null
  );

  const trainingVideos = useSelector(
    (state: RootState) => state.training.selectedTopicVideos
  );

  const handleVideoSelect = useCallback((video: TrainingVideo) => {
    setSelectedVideo(video);
  }, []);

  return (
    <div className="h-full w-full flex flex-col border">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 h-12 border-b flex items-center bg-white">
        <Header />
      </div>

      {/* Video list content */}
      <div className="flex-1 overflow-y-auto">
        <Content videos={trainingVideos} onVideoSelect={handleVideoSelect} />
      </div>

      {/* Video modal */}
      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          isOpen={!!selectedVideo}
          setSelectedVideo={setSelectedVideo}
        />
      )}
    </div>
  );
};

export default StructureAttribute;
