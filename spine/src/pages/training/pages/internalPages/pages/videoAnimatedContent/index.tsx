// Components
import VideoLibrary from "./component/videoLibrary";
import TrainingSearchComponent from "./component/search";
import BreadcrumbComponent from "@/components/core/breadcrumb";

const VideoAnimatedContent = () => {
  return (
    <div className="px-18 xl:px-14 lg:px-10 md:px-7 sm:px-4 py-7 lg:py-6 md:py-5 sm:py-4 flex flex-col gap-7 md:gap-4">
      {/* Top bar with Breadcrumb and Search */}
      <div className="flex justify-between gap-4 sm:flex-col">
        <BreadcrumbComponent />
        <TrainingSearchComponent />
      </div>

      {/* Main Content */}
      <div className="w-full flex gap-6">
        <VideoLibrary />
      </div>
    </div>
  );
};

export default VideoAnimatedContent;
