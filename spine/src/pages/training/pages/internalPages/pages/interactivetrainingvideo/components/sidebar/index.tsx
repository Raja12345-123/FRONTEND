// //UI Components
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Card } from "@/components/ui/card";

// //Icons
// import { Play } from "lucide-react";

// //Assets
// import bus_body_building from "@/assets/images/bus_body_building.png";

// //Libs
// import { cn } from "@/lib/utils";

// //Types
// interface TrainingVideo {
//   id: string;
//   title: string;
//   thumbnail: string;
//   duration: string;
//   author: {
//     name: string;
//     id: string;
//   };
//   views: number;
//   uploadedAt: string;
//   videoUrl: string;
// }
// interface SidebarProps {
//   videos: TrainingVideo[];
//   selectedVideo: string;
//   handleVideoSelect: (Id: string) => void;
//   isLoading: boolean;
// }

// const Sidebar = ({
//   videos,
//   selectedVideo,
//   handleVideoSelect,
//   isLoading,
// }: SidebarProps) => {
//   if (isLoading) {
//     // Loading skeleton UI
//     return (
//       <div className="w-[25%] border-r bg-background p-4 sm:w-full">
//         <div className="space-y-4">
//           {Array(5)
//             .fill(0)
//             .map((_, i) => (
//               <div key={i} className="flex items-center gap-3">
//                 <div className="h-10 w-10 rounded-md bg-muted animate-pulse" />
//                 <div className="space-y-2">
//                   <div className="h-4 w-32 bg-muted animate-pulse rounded" />
//                   <div className="h-3 w-24 bg-muted animate-pulse rounded" />
//                 </div>
//               </div>
//             ))}
//         </div>
//       </div>
//     );
//   }
//   return (
//     <Card className="w-[25%]  p-4 rounded-2xl md:w-full md:p-3">
//       <ScrollArea className="h-full">
//         <div className="space-y-2">
//           {videos.map((video) => (
//             <div
//               key={video.id}
//               className={cn(
//                 "h-20 flex items-center cursor-pointer gap-2 py-[6px] px-2 rounded-sm sm:h-12 sm:py-[4px] ",
//                 selectedVideo === video.id && "bg-gray-100"
//               )}
//               onClick={() => handleVideoSelect(video.id)} // Select video handler
//             >
//               <div className=" relative h-8 w-8 sm:h-6 sm:w-6 ">
//                 {/* Video thumbnail */}
//                 <img
//                   src={bus_body_building}
//                   className="h-full w-full object-cover rounded-sm "
//                 />
//                 {/* Play icon overlay */}
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   <Play className="h-3 w-3 text-white" />
//                 </div>
//               </div>
//               <div className="w-[85%]">
//                 <div className="font-normal md:text-sm">{video.title}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </ScrollArea>
//     </Card>
//   );
// };

// export default Sidebar;

//UI Components
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";

//Icons
import { Play } from "lucide-react";

//Assets
import bus_body_building from "@/assets/images/bus_body_building.png";

//Libs
import { cn } from "@/lib/utils";
import { TrainingVideo } from "@/redux/slice/api/training/types";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedVideo } from "@/redux/slice/state/training/trainingSlice";
import { RootState } from "@/redux/store/store";

interface SidebarProps {
  videos: TrainingVideo[];
  isLoading: boolean;
}

const Sidebar = ({ videos, isLoading }: SidebarProps) => {
  const dispatch = useDispatch();
  const { selectedVideo } = useSelector((state: RootState) => state.training);
  // Handler to set selected video
  const handleVideoSelect = (video: TrainingVideo) => {
    dispatch(setSelectedVideo(video));
  };
  if (isLoading) {
    // Loading skeleton UI
    return (
      <div className="w-[20%] h-full border rounded-md overflow-y-auto p-3 lg:w-[40%] md:w-full">
        <div className="space-y-4">
          {Array(10)
            .fill(0)
            .map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-md bg-muted animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 w-32 bg-muted animate-pulse rounded" />
                  <div className="h-3 w-24 bg-muted animate-pulse rounded" />
                </div>
              </div>
            ))}
        </div>
      </div>
    );
  }
  return (
    <Card className="w-[25%] h-full p-3 rounded-2xl md:w-full md:p-2">
      <ScrollArea className="h-full">
        <div className="space-y-2">
          {videos.map((video: TrainingVideo) => (
            <div
              key={video.tid}
              className={cn(
                "flex items-center gap-2 cursor-pointer h-20 px-2 py-[6px] rounded-sm sm:h-14 sm:py-[4px]",
                selectedVideo?.file_name === video.file_name && "bg-gray-100"
              )}
              onClick={() => handleVideoSelect(video)}
            >
              {/* Thumbnail with play icon overlay */}
              <div className="relative h-8 w-8 sm:h-6 sm:w-6">
                <img
                  src={bus_body_building}
                  className="h-full w-full object-cover rounded-sm"
                  alt="Video Thumbnail"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="h-3 w-3 text-white" />
                </div>
              </div>

              {/* Title text */}
              <div className="w-[85%]">
                <div className="font-normal text-sm lg:text-xs sm:text-xs">
                  {video.content_title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
};

export default Sidebar;
